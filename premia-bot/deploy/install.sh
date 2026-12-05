#!/usr/bin/env bash
# Устанавливает бота на сервер Ubuntu/Debian как службу, которая
# запускается сама после перезагрузки и перезапускается при сбое.
# Запуск (из распакованной папки бота на сервере):  bash deploy/install.sh
set -euo pipefail

APP_DIR=/opt/premia-bot
SRC_DIR="$(cd "$(dirname "$0")/.." && pwd)"

if [ ! -f "$SRC_DIR/.env" ]; then
  echo "Нет файла .env рядом с bot.py. Скопируйте его на сервер и запустите снова." >&2
  exit 1
fi

echo "==> Устанавливаю Python"
sudo apt-get update -y
sudo apt-get install -y python3 python3-venv

echo "==> Копирую файлы в $APP_DIR"
sudo mkdir -p "$APP_DIR"
sudo cp "$SRC_DIR/bot.py" "$SRC_DIR/premia_info.md" "$SRC_DIR/requirements.txt" "$SRC_DIR/.env" "$APP_DIR/"

echo "==> Создаю отдельного пользователя для бота"
id premiabot >/dev/null 2>&1 || sudo useradd --system --home "$APP_DIR" --shell /usr/sbin/nologin premiabot

echo "==> Ставлю зависимости"
sudo python3 -m venv "$APP_DIR/.venv"
sudo "$APP_DIR/.venv/bin/pip" install -q --upgrade pip
sudo "$APP_DIR/.venv/bin/pip" install -q -r "$APP_DIR/requirements.txt"

sudo chown -R premiabot:premiabot "$APP_DIR"
sudo chmod 600 "$APP_DIR/.env"

echo "==> Включаю службу"
sudo cp "$SRC_DIR/deploy/premia-bot.service" /etc/systemd/system/premia-bot.service
sudo systemctl daemon-reload
sudo systemctl enable premia-bot
sudo systemctl restart premia-bot
sleep 5
sudo systemctl --no-pager status premia-bot | head -n 12

echo
echo "Готово. Полезные команды:"
echo "  sudo journalctl -u premia-bot -f      # смотреть логи"
echo "  sudo systemctl restart premia-bot     # перезапустить"
echo "  sudo systemctl stop premia-bot        # остановить"
