"""
Демо Telegram-бота премии «Культурная дипломатия».

Что умеет:
- отвечает на вопросы о премии с помощью ИИ (Google Gemini), опираясь на premia_info.md;
- понимает намерение собеседника (вопрос, интерес, готов подать заявку, отказ, нужен человек);
- проводит человека через короткую анкету «Подать заявку»;
- присылает оргкомитету уведомление о готовых кандидатах и сложных вопросах.
"""

import html
import logging
import os
import re
from pathlib import Path
from typing import Literal

from dotenv import load_dotenv
from google import genai
from google.genai import errors as genai_errors
from google.genai import types
from pydantic import BaseModel
from telegram import KeyboardButton, ReplyKeyboardMarkup, Update
from telegram.ext import (
    Application,
    CommandHandler,
    ContextTypes,
    MessageHandler,
    filters,
)

BASE_DIR = Path(__file__).parent
load_dotenv(BASE_DIR / ".env")

TELEGRAM_BOT_TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN", "")
ORGANIZER_CHAT_ID = os.environ.get("ORGANIZER_CHAT_ID", "").strip()
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "").strip()
MODEL = os.environ.get("GEMINI_MODEL", "").strip() or "gemini-3.5-flash-lite"

# Режим webhook (для хостинга вроде Render). Render сам задаёт RENDER_EXTERNAL_URL и PORT.
# Без этих переменных бот работает в обычном режиме (polling), как на своём компьютере.
WEBHOOK_BASE_URL = (
    os.environ.get("WEBHOOK_URL", "").strip()
    or os.environ.get("RENDER_EXTERNAL_URL", "").strip()
).rstrip("/")
WEBHOOK_SECRET = os.environ.get("WEBHOOK_SECRET", "").strip()
PORT = int(os.environ.get("PORT", "8443"))
HISTORY_LIMIT = 20  # сколько последних сообщений диалога помнить

logging.basicConfig(
    format="%(asctime)s %(levelname)s %(name)s: %(message)s", level=logging.INFO
)
logging.getLogger("httpx").setLevel(logging.WARNING)
log = logging.getLogger("premia-bot")

PREMIA_INFO = (BASE_DIR / "premia_info.md").read_text(encoding="utf-8")

SYSTEM_PROMPT = f"""Ты — вежливый ассистент оргкомитета Международной премии «Культурная дипломатия» в Telegram.
Ты общаешься с потенциальными номинантами: кураторами, деятелями искусства, организаторами фестивалей,
представителями фондов и медиа.

Правила:
- Отвечай на языке собеседника. Тон: уважительный, тёплый, деловой. Без давления и навязчивости.
- Отвечай коротко: 2–5 предложений, без markdown-разметки.
- Опирайся только на сведения о премии ниже. Если ответа там нет или там стоит пометка «уточнить»,
  честно скажи, что передашь вопрос оргкомитету, и поставь intent = "needs_human".
- Никогда не выдумывай суммы, даты, призы, имена членов жюри и контакты.
- Если человек хочет участвовать, предложи нажать кнопку «📝 Подать заявку».
- Если человек отказывается, вежливо поблагодари и больше не уговаривай.

Определи намерение (intent) последнего сообщения собеседника:
- "question" — задаёт вопрос о премии;
- "interested" — проявляет интерес, но ещё не готов подать заявку;
- "ready_to_apply" — прямо говорит, что хочет участвовать или подать заявку;
- "decline" — отказывается или просит больше не писать;
- "needs_human" — нестандартный вопрос, жалоба, партнёрство, или ответа нет в сведениях;
- "other" — приветствие, благодарность и всё остальное.

Сведения о премии:
<premia_info>
{PREMIA_INFO}
</premia_info>"""


class BotReply(BaseModel):
    reply: str
    intent: Literal[
        "question", "interested", "ready_to_apply", "decline", "needs_human", "other"
    ]


BTN_ABOUT = "🏆 О премии"
BTN_NOMINATIONS = "📋 Номинации"
BTN_APPLY = "📝 Подать заявку"
BTN_QUESTION = "❓ Задать вопрос"
BTN_CANCEL = "❌ Отменить заявку"
MENU_BUTTONS = {BTN_ABOUT, BTN_NOMINATIONS, BTN_APPLY, BTN_QUESTION}

MAIN_KEYBOARD = ReplyKeyboardMarkup(
    [
        [KeyboardButton(BTN_ABOUT), KeyboardButton(BTN_NOMINATIONS)],
        [KeyboardButton(BTN_APPLY), KeyboardButton(BTN_QUESTION)],
    ],
    resize_keyboard=True,
)

# Во время анкеты показываем только кнопку отмены, чтобы кнопки меню
# не попадали в ответы анкеты.
APPLICATION_KEYBOARD = ReplyKeyboardMarkup(
    [[KeyboardButton(BTN_CANCEL)]], resize_keyboard=True
)

APPLICATION_QUESTIONS = [
    ("name", "Как вас зовут? Укажите имя и фамилию."),
    (
        "project",
        "Расскажите коротко о вашем проекте или деятельности: что это, где проходит, "
        "и в какой номинации вы хотели бы участвовать.",
    ),
    (
        "contacts",
        "Оставьте ссылку на проект или соцсети и удобный контакт для связи "
        "(email или телефон).",
    ),
]

_gemini: genai.Client | None = None


def gemini() -> genai.Client:
    global _gemini
    if _gemini is None:
        _gemini = genai.Client(api_key=GEMINI_API_KEY)
    return _gemini


async def ask_ai(history: list[dict]) -> BotReply:
    """Отправляет диалог в Gemini и получает ответ + намерение собеседника."""
    contents = [
        types.Content(
            role="model" if m["role"] == "assistant" else "user",
            parts=[types.Part(text=m["content"])],
        )
        for m in history
    ]
    response = await gemini().aio.models.generate_content(
        model=MODEL,
        contents=contents,
        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_PROMPT,
            response_mime_type="application/json",
            response_schema=BotReply,
            max_output_tokens=2000,
        ),
    )
    parsed = response.parsed
    if isinstance(parsed, BotReply):
        return parsed
    if response.text:
        try:
            return BotReply.model_validate_json(response.text)
        except ValueError:
            pass
    log.warning("ИИ не дал разборчивый ответ: %r", response.text)
    return BotReply(
        reply="Спасибо за вопрос! Я передам его оргкомитету, с вами свяжутся.",
        intent="needs_human",
    )


def user_label(update: Update) -> str:
    user = update.effective_user
    name = html.escape(user.full_name or "без имени")
    username = f" (@{html.escape(user.username)})" if user.username else ""
    return f"{name}{username}, id {user.id}"


async def notify_organizer(context: ContextTypes.DEFAULT_TYPE, text: str) -> None:
    if not ORGANIZER_CHAT_ID:
        log.warning("ORGANIZER_CHAT_ID не задан, уведомление не отправлено:\n%s", text)
        return
    if not ORGANIZER_CHAT_ID.lstrip("-").isdigit():
        log.error(
            "ORGANIZER_CHAT_ID должен быть числом (узнать: написать боту /myid), "
            "а сейчас там: %s",
            ORGANIZER_CHAT_ID,
        )
        return
    try:
        await context.bot.send_message(
            chat_id=int(ORGANIZER_CHAT_ID), text=text, parse_mode="HTML"
        )
    except Exception:
        log.exception("Не удалось отправить уведомление оргкомитету")


async def start(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    context.user_data.clear()
    first_name = update.effective_user.first_name or ""
    await update.message.reply_text(
        f"Здравствуйте, {first_name}! 👋\n\n"
        "Я ассистент Международной премии «Культурная дипломатия». "
        "Расскажу о премии, номинациях и условиях участия, помогу подать заявку.\n\n"
        "Выберите кнопку ниже или просто напишите свой вопрос.",
        reply_markup=MAIN_KEYBOARD,
    )


async def my_id(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    await update.message.reply_text(
        f"ID этого чата: {update.effective_chat.id}\n"
        "Впишите его в ORGANIZER_CHAT_ID в файле .env, чтобы получать уведомления."
    )


async def start_application(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    context.user_data["application"] = {}
    context.user_data["app_step"] = 0
    await update.message.reply_text(
        "Отлично! Задам три коротких вопроса, а потом передам заявку в оргкомитет. "
        "Передумаете — нажмите «Отменить заявку».\n\n" + APPLICATION_QUESTIONS[0][1],
        reply_markup=APPLICATION_KEYBOARD,
    )


def cancel_application(context: ContextTypes.DEFAULT_TYPE) -> None:
    context.user_data.pop("application", None)
    context.user_data.pop("app_step", None)


async def continue_application(
    update: Update, context: ContextTypes.DEFAULT_TYPE
) -> None:
    step = context.user_data["app_step"]
    key, _ = APPLICATION_QUESTIONS[step]
    context.user_data["application"][key] = update.message.text.strip()
    step += 1

    if step < len(APPLICATION_QUESTIONS):
        context.user_data["app_step"] = step
        await update.message.reply_text(
            APPLICATION_QUESTIONS[step][1], reply_markup=APPLICATION_KEYBOARD
        )
        return

    app = context.user_data.pop("application")
    context.user_data.pop("app_step", None)
    await update.message.reply_text(
        "Спасибо! Заявка передана в оргкомитет. С вами свяжутся в течение "
        "3 рабочих дней. Если появятся вопросы, пишите сюда.",
        reply_markup=MAIN_KEYBOARD,
    )
    await notify_organizer(
        context,
        "🟢 <b>Новая заявка на премию</b>\n\n"
        f"<b>Telegram:</b> {user_label(update)}\n"
        f"<b>Имя:</b> {html.escape(app['name'])}\n"
        f"<b>Проект:</b> {html.escape(app['project'])}\n"
        f"<b>Контакты:</b> {html.escape(app['contacts'])}",
    )


async def handle_text(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    text = update.message.text.strip()

    if "app_step" in context.user_data:
        if text == BTN_CANCEL:
            cancel_application(context)
            await update.message.reply_text(
                "Заполнение заявки отменено. Вернуться к ней можно в любой момент.",
                reply_markup=MAIN_KEYBOARD,
            )
            return
        if text in MENU_BUTTONS:
            # Нажата кнопка меню (например, со старой клавиатуры) — выходим из анкеты
            # и выполняем то, что выбрал человек, а не записываем кнопку в ответ.
            cancel_application(context)
            if text != BTN_APPLY:
                await update.message.reply_text(
                    "Заполнение заявки прервано.", reply_markup=MAIN_KEYBOARD
                )
        else:
            await continue_application(update, context)
            return

    if text == BTN_CANCEL:
        await update.message.reply_text(
            "Сейчас нет начатой заявки.", reply_markup=MAIN_KEYBOARD
        )
        return

    if text == BTN_APPLY:
        await start_application(update, context)
        return
    if text == BTN_QUESTION:
        await update.message.reply_text("Напишите ваш вопрос, я отвечу.")
        return
    if text == BTN_ABOUT:
        text = "Расскажи коротко о премии: что это и кто может участвовать."
    elif text == BTN_NOMINATIONS:
        text = "Какие есть номинации?"

    history: list[dict] = context.user_data.setdefault("history", [])
    history.append({"role": "user", "content": text})

    await context.bot.send_chat_action(update.effective_chat.id, "typing")
    try:
        result = await ask_ai(history[-HISTORY_LIMIT:])
    except genai_errors.ClientError as e:
        history.pop()
        if e.code == 429:
            log.warning("Лимит бесплатного тарифа Gemini исчерпан")
            await update.message.reply_text(
                "Сейчас много запросов. Попробуйте через минуту."
            )
        else:
            log.error("Ошибка запроса к Gemini (%s): %s", e.code, e.message)
            await update.message.reply_text(
                "Бот временно недоступен. Попробуйте позже."
            )
        return
    except Exception:
        log.exception("Ошибка обращения к Gemini")
        history.pop()
        await update.message.reply_text("Не получилось ответить. Попробуйте ещё раз.")
        return

    history.append({"role": "assistant", "content": result.reply})
    del history[:-HISTORY_LIMIT]
    log.info("user=%s intent=%s", update.effective_user.id, result.intent)

    await update.message.reply_text(result.reply, reply_markup=MAIN_KEYBOARD)

    if result.intent == "ready_to_apply":
        await notify_organizer(
            context,
            "🟡 <b>Кандидат готов подать заявку</b>\n\n"
            f"<b>Telegram:</b> {user_label(update)}\n"
            f"<b>Сообщение:</b> {html.escape(update.message.text)}",
        )
    elif result.intent == "needs_human":
        await notify_organizer(
            context,
            "🔴 <b>Нужен ответ человека</b>\n\n"
            f"<b>Telegram:</b> {user_label(update)}\n"
            f"<b>Вопрос:</b> {html.escape(update.message.text)}",
        )


def main() -> None:
    if not TELEGRAM_BOT_TOKEN:
        raise SystemExit("Не задан TELEGRAM_BOT_TOKEN в файле .env")
    if not GEMINI_API_KEY:
        raise SystemExit("Не задан GEMINI_API_KEY в файле .env")
    app = Application.builder().token(TELEGRAM_BOT_TOKEN).build()
    app.add_handler(CommandHandler("start", start))
    app.add_handler(CommandHandler("myid", my_id))
    app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, handle_text))
    if WEBHOOK_BASE_URL:
        if not re.fullmatch(r"[A-Za-z0-9_-]{16,256}", WEBHOOK_SECRET):
            raise SystemExit(
                "Для режима webhook задайте WEBHOOK_SECRET: 16+ символов из латиницы, цифр, _ и -"
            )
        log.info("Бот запущен в режиме webhook на порту %s", PORT)
        app.run_webhook(
            listen="0.0.0.0",
            port=PORT,
            url_path="telegram",
            webhook_url=f"{WEBHOOK_BASE_URL}/telegram",
            secret_token=WEBHOOK_SECRET,
            allowed_updates=Update.ALL_TYPES,
        )
    else:
        log.info("Бот запущен. Остановить: Ctrl+C")
        app.run_polling(allowed_updates=Update.ALL_TYPES)


if __name__ == "__main__":
    main()
