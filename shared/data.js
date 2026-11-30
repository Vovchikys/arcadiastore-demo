/* Каталог ArcadiaStore.
   Асортимент узято з Instagram @apple100watch і Telegram-каналу @arcadiastore.
   Ціни на техніку — орієнтовні для демо, замінити на реальні. Годинники — «ціна за запитом» (price: null). */
window.ARCADIA = window.ARCADIA || {};

ARCADIA.store = {
  name: 'ArcadiaStore',
  address: 'Генуезька 5/2, ТРЦ Gagarinn Plaza, 3 поверх',
  city: 'Одеса',
  hours: 'Щодня 10:00–22:00',
  years: '25 років на ринку',
  phone: '+380 66 509 01 01',
  phoneHref: 'tel:+380665090101',
  viber: 'viber://chat?number=%2B380665090101',
  whatsapp: 'https://wa.me/380665090101',
  telegramChat: 'https://t.me/+380665090101',
  telegram: 'https://t.me/arcadiastore',
  instagram: 'https://www.instagram.com/apple100watch/',
  mapEmbed: 'https://www.google.com/maps?q=Gagarinn+Plaza,+Odesa&z=16&hl=uk&output=embed',
  mapLink: 'https://maps.google.com/?q=Gagarinn+Plaza+Odesa'
};

ARCADIA.categories = [
  { id: 'iphone', name: 'iPhone' },
  { id: 'mac',    name: 'Mac та iPad' },
  { id: 'wear',   name: 'Apple Watch і AirPods' },
  { id: 'lux',    name: 'Швейцарські годинники' },
  { id: 'other',  name: 'Samsung і Sony' },
  { id: 'acc',    name: 'Аксесуари' }
];

var ASK = 'уточнюйте в менеджера';

/* art — тип ілюстрації з art.js, colors — [назва, hex] */
ARCADIA.products = [
  { id: 'iphone-18-pro-max', cat: 'iphone', brand: 'Apple', name: 'iPhone 18 Pro Max', price: null, art: 'phone', badge: 'Новинка',
    colors: [['Колір — уточнюйте', '#8E8F93']],
    specs: { 'Пам’ять': '256 ГБ / 512 ГБ / 1 ТБ', 'Наявність': ASK, 'Trade‑in': 'приймаємо старий iPhone у залік' },
    note: 'Новинку розбирають швидко — напишіть у Viber або Telegram, щоб відкласти.' },
  { id: 'iphone-17-pro-max', cat: 'iphone', brand: 'Apple', name: 'iPhone 17 Pro Max 256 ГБ', price: 64999, art: 'phone', badge: 'Хіт',
    colors: [['Помаранчевий', '#D8772F'], ['Темно-синій', '#2C3A55'], ['Сріблястий', '#D9DADC']],
    specs: { 'Екран': '6,9″ OLED, 120 Гц', 'Процесор': 'A19 Pro', 'Камера': '48 + 48 + 48 Мп', 'Пам’ять': '256 ГБ', 'Гарантія': '12 місяців' } },
  { id: 'iphone-16-pro-max', cat: 'iphone', brand: 'Apple', name: 'iPhone 16 Pro Max 256 ГБ', price: 49999, art: 'phone',
    colors: [['Пустельний титан', '#BFA58A'], ['Чорний титан', '#3A3A3C'], ['Натуральний титан', '#A7A39B']],
    specs: { 'Екран': '6,9″ OLED, 120 Гц', 'Процесор': 'A18 Pro', 'Камера': '48 + 48 + 12 Мп', 'Пам’ять': '256 ГБ', 'Стан': ASK } },
  { id: 'iphone-15', cat: 'iphone', brand: 'Apple', name: 'iPhone 15 128 ГБ', price: 27999, art: 'phone',
    colors: [['Чорний', '#2F3033'], ['Блакитний', '#C9D6DE'], ['Рожевий', '#EBCFD0'], ['Зелений', '#CFDCC8']],
    specs: { 'Екран': '6,1″ OLED', 'Процесор': 'A16 Bionic', 'Камера': '48 + 12 Мп', 'Роз’єм': 'USB‑C', 'Стан': ASK } },
  { id: 'iphone-14-pro', cat: 'iphone', brand: 'Apple', name: 'iPhone 14 Pro 128 ГБ', price: 26999, art: 'phone',
    colors: [['Глибокий фіолетовий', '#4F4558'], ['Золотий', '#E8D9BC'], ['Космічний чорний', '#3A393B']],
    specs: { 'Екран': '6,1″ OLED, 120 Гц', 'Процесор': 'A16 Bionic', 'Камера': '48 + 12 + 12 Мп', 'Фішка': 'Dynamic Island', 'Стан': ASK } },
  { id: 'iphone-14', cat: 'iphone', brand: 'Apple', name: 'iPhone 14 128 ГБ', price: 19999, art: 'phone',
    colors: [['Опівніч', '#2B2E36'], ['Синій', '#A8BCD3'], ['Фіолетовий', '#CBC3DA']],
    specs: { 'Екран': '6,1″ OLED', 'Процесор': 'A15 Bionic', 'Камера': '12 + 12 Мп', 'Пам’ять': '128 ГБ', 'Стан': ASK } },

  { id: 'macbook-air-m4', cat: 'mac', brand: 'Apple', name: 'MacBook Air 13″ M4 (2025) 16/256 ГБ', price: 47999, art: 'laptop',
    colors: [['Небесно-блакитний', '#B7C7D3'], ['Сріблястий', '#D5D6D8'], ['Темна ніч', '#2E3440']],
    specs: { 'Екран': '13,6″ Liquid Retina', 'Чип': 'Apple M4, 10 ядер', 'Пам’ять': '16 ГБ / 256 ГБ', 'Вага': '1,24 кг', 'Робота': 'до 18 годин' } },
  { id: 'imac-24', cat: 'mac', brand: 'Apple', name: 'iMac 24″ M4 16/256 ГБ', price: 64999, art: 'imac',
    colors: [['Синій', '#7FA3C8'], ['Зелений', '#8DB89A'], ['Рожевий', '#E3A7A8'], ['Сріблястий', '#D6D7D9']],
    specs: { 'Екран': '24″ 4,5K Retina', 'Чип': 'Apple M4', 'Пам’ять': '16 ГБ / 256 ГБ', 'В комплекті': 'клавіатура й миша', 'Гарантія': '12 місяців' } },
  { id: 'ipad-air-m3', cat: 'mac', brand: 'Apple', name: 'iPad Air 11″ M3 Wi‑Fi 128 ГБ', price: 28999, art: 'tablet',
    colors: [['Блакитний', '#A8BCD0'], ['Фіолетовий', '#B9AACB'], ['Сяйво зірок', '#E3DCCD'], ['Сірий космос', '#55575B']],
    specs: { 'Екран': '11″ Liquid Retina', 'Чип': 'Apple M3', 'Пам’ять': '128 ГБ', 'Підтримка': 'Apple Pencil Pro', 'Вага': '460 г' } },

  { id: 'apple-watch-ultra-3', cat: 'wear', brand: 'Apple', name: 'Apple Watch Ultra 3 49 мм', price: 33999, art: 'watch',
    colors: [['Натуральний титан', '#BDB7AC'], ['Чорний титан', '#2F2F31']],
    specs: { 'Корпус': 'титан, 49 мм', 'Екран': 'Always-On Retina', 'Робота': 'до 42 годин', 'Захист': 'WR100', 'Гарантія': '12 місяців' } },
  { id: 'apple-watch-s11', cat: 'wear', brand: 'Apple', name: 'Apple Watch Series 11 42 мм', price: 17499, art: 'watch',
    colors: [['Рожеве золото', '#E3BFB0'], ['Сріблястий', '#D7D8DA'], ['Чорний', '#252527']],
    specs: { 'Екран': 'Always-On Retina', 'Датчики': 'ЕКГ, SpO2, тиск', 'Робота': 'до 24 годин', 'Захист': 'WR50', 'Корпус': 'алюміній' } },
  { id: 'airpods-pro-3', cat: 'wear', brand: 'Apple', name: 'AirPods Pro 3', price: 11999, art: 'earbuds',
    colors: [['Білий', '#F2F1EE']],
    specs: { 'Шумозаглушення': 'активне', 'Робота': 'до 8 год (до 24 з кейсом)', 'Захист': 'IP57', 'Зарядка': 'USB‑C, MagSafe', 'Фішка': 'датчик пульсу' },
    note: 'Підберемо розмір амбушур просто в магазині.' },
  { id: 'airpods-3', cat: 'wear', brand: 'Apple', name: 'AirPods 3', price: 6999, art: 'earbuds',
    colors: [['Білий', '#F2F1EE']],
    specs: { 'Тип': 'вкладиші', 'Звук': 'просторове аудіо', 'Робота': 'до 6 год (до 30 з кейсом)', 'Захист': 'IPX4', 'Стан': ASK } },

  { id: 'rolex-datejust-41', cat: 'lux', brand: 'Rolex', name: 'Datejust 41 Oyster Steel & Yellow Gold', price: null, art: 'luxwatch', badge: 'Full Set',
    colors: [['Чорний циферблат з діамантами', '#C9A55A']],
    specs: { 'Референс': '126333', 'Рік': '2021', 'Стан': 'як новий, Full Set (документи й коробка)', 'Механізм': 'автоматичний, калібр 3235, запас ходу 70 год', 'Корпус': '41 мм, сталь і жовте золото 18K', 'Водозахист': '10 атм, сапфірове скло' },
    note: 'Один із найзатребуваніших Rolex Datejust 41 мм. Фото й відео — у нашому Telegram-каналі.' },
  { id: 'cartier-ballon-bleu', cat: 'lux', brand: 'Cartier', name: 'Ballon Bleu 28 мм, діамантовий циферблат', price: null, art: 'luxwatch', badge: 'Новий',
    colors: [['Сталь', '#C9CACC']],
    specs: { 'Референс': '3009', 'Рік': '2018', 'Стан': 'новий, не носився, повний бутиковий комплект', 'Механізм': 'кварцовий', 'Корпус': 'сталь, 28 мм', 'Водозахист': '3 бар' } },
  { id: 'degrisogono-instrumentino', cat: 'lux', brand: 'de Grisogono', name: 'Instrumentino Dual Time', price: null, art: 'luxwatch',
    colors: [['Біле золото, ремінець зі ската', '#DADBDD']],
    specs: { 'Референс': 'TINOS03AT', 'Стан': 'новий, Full Set', 'Механізм': 'автоматичний, два часові пояси', 'Корпус': 'біле золото 18K, 29 × 50 мм, діаманти', 'Водозахист': '30 м', 'Роздрібна ціна': '45 800 CHF' } },
  { id: 'backes-strauss-regent', cat: 'lux', brand: 'Backes & Strauss', name: 'Regent Collection Steel', price: null, art: 'luxwatch',
    colors: [['Сталь, чорний циферблат', '#BFC1C4']],
    specs: { 'Референс': 'RE.3643.MA.D.2R', 'Стан': 'новий, Full Set', 'Механізм': 'автоматичний', 'Корпус': 'сталь, 36 × 43 мм, 133 діаманти', 'Роздрібна ціна': '38 800 CHF' } },
  { id: 'omega', cat: 'lux', brand: 'Omega', name: 'Omega — моделі в наявності', price: null, art: 'luxwatch',
    colors: [['Сталь', '#C3C5C8']],
    specs: { 'Моделі': ASK, 'Де дивитися': 'фото й відео в Telegram-каналі' } },
  { id: 'ulysse-nardin', cat: 'lux', brand: 'Ulysse Nardin', name: 'Ulysse Nardin — моделі в наявності', price: null, art: 'luxwatch',
    colors: [['Сталь', '#B9BBBE']],
    specs: { 'Моделі': ASK, 'Де дивитися': 'фото й відео в Telegram-каналі' } },

  { id: 'galaxy-z-flip6', cat: 'other', brand: 'Samsung', name: 'Galaxy Z Flip6 12/256 ГБ', price: 29999, art: 'flip',
    colors: [['Блакитний', '#A9C3DD'], ['Сріблясто-тіньовий', '#7C7F86'], ['М’ятний', '#BFE0CF']],
    specs: { 'Екран': '6,7″ гнучкий AMOLED', 'Зовнішній екран': '3,4″', 'Камера': '50 + 12 Мп', 'Пам’ять': '12 / 256 ГБ', 'Стан': ASK } },
  { id: 'tab-s7-fe', cat: 'other', brand: 'Samsung', name: 'Galaxy Tab S7 FE', price: 12999, art: 'tablet',
    colors: [['Чорний', '#2D2E31'], ['Сріблястий', '#C9CBCD'], ['Зелений', '#A9B9A3']],
    specs: { 'Екран': '12,4″', 'Перо': 'S Pen у комплекті', 'Акумулятор': '10 090 мА·год', 'Пам’ять': ASK, 'Стан': ASK } },
  { id: 'sony-zv-e1', cat: 'other', brand: 'Sony', name: 'ZV‑E1 (корпус)', price: 89999, art: 'camera',
    colors: [['Чорний', '#2A2A2C'], ['Білий', '#E9E8E4']],
    specs: { 'Матриця': 'повнокадрова, 12 Мп', 'Відео': '4K 60p / 4K 120p', 'Байонет': 'Sony E', 'Для кого': 'блогери, відеозйомка', 'Стан': ASK } },

  { id: 'magsafe-case', cat: 'acc', brand: 'Arcadia', name: 'Чохол MagSafe для iPhone 17 Pro Max', price: 899, art: 'case',
    colors: [['Пісочний', '#D9C7A7'], ['Оливковий', '#7D8460'], ['Теракотовий', '#B8603F'], ['Чорний', '#262626']],
    specs: { 'Матеріал': 'силікон, мікрофібра всередині', 'Магніти': 'MagSafe', 'Моделі': 'iPhone 15–17', 'Наявність': 'усі кольори на вітрині', 'Гарантія': '3 місяці' } },
  { id: 'glass', cat: 'acc', brand: 'Arcadia', name: 'Захисне скло + наклеювання', price: 399, art: 'glass',
    colors: [['Прозоре', '#CFE0E6'], ['Матове', '#D9D9D6']],
    specs: { 'Моделі': 'iPhone, Samsung та інші', 'Наклеювання': 'безкоштовно, 10–15 хвилин', 'Твердість': '9H', 'Якщо бульбашка': 'переклеїмо' } },
  { id: 'apple-20w', cat: 'acc', brand: 'Apple', name: 'Адаптер живлення USB‑C 20 Вт', price: 999, art: 'charger',
    colors: [['Білий', '#EEEDEA']],
    specs: { 'Потужність': '20 Вт', 'Порт': 'USB‑C', 'Підходить': 'iPhone, iPad, AirPods', 'Вилка': 'євро', 'Гарантія': '12 місяців' } }
];

ARCADIA.serviceList = [
  { id: 'tradein', name: 'Trade‑in: старий iPhone у залік нового', time: '10 хв', price: 'оцінка безкоштовно', desc: 'Приймаємо iPhone, iPad, Mac і Apple Watch. Оцінюємо при вас, суму одразу віднімаємо від ціни нового пристрою.' },
  { id: 'diag', name: 'AppleService: діагностика', time: '15–30 хв', price: 'безкоштовно', desc: 'Не заряджається, не ловить мережу, гріється, швидко сідає. Скажемо, що сталося і чи варто ремонтувати.' },
  { id: 'screen', name: 'Заміна екрана iPhone', time: 'від 1 години', price: 'від 1 500 ₴', desc: 'Ціна залежить від моделі. Назвемо точну після огляду, до початку роботи.' },
  { id: 'battery', name: 'Заміна акумулятора iPhone і Apple Watch', time: 'від 1 години', price: 'від 900 ₴', desc: 'Чесно скажемо, який акумулятор ставимо: оригінал чи якісний аналог.' },
  { id: 'transfer', name: 'Перенесення даних на новий iPhone', time: '20–40 хв', price: 'від 300 ₴', desc: 'Контакти, фото, WhatsApp, Telegram, Viber. З Android на iPhone теж переносимо.' },
  { id: 'setup', name: 'Налаштування iPhone, Mac і Apple Watch', time: '30–60 хв', price: 'від 400 ₴', desc: 'Apple ID, iCloud, Дія, банківські застосунки, резервна копія. Покажемо, де що лежить.' },
  { id: 'glass', name: 'Наклеїти скло або плівку', time: '15 хв', price: 'безкоштовно*', desc: 'Клеїмо в чистій зоні, без пилу під склом. *Безкоштовно, якщо скло куплене в нас.' },
  { id: 'watches', name: 'Швейцарські годинники під запит', time: '—', price: 'за запитом', desc: 'Rolex, Cartier, Omega, Ulysse Nardin та інші. Нові та як нові, з повним комплектом. Свіжі надходження — у Telegram-каналі.' }
];

ARCADIA.money = function (n) {
  return n.toLocaleString('uk-UA').replace(/[   ]/g, ' ') + ' ₴';
};
ARCADIA.priceText = function (p) { return p.price == null ? 'Ціна за запитом' : ARCADIA.money(p.price); };
ARCADIA.plural = function (n, f) { var a = n % 10, b = n % 100; return f[(a === 1 && b !== 11) ? 0 : (a >= 2 && a <= 4 && (b < 12 || b > 14)) ? 1 : 2]; };
ARCADIA.byId = function (id) { return ARCADIA.products.find(function (p) { return p.id === id; }); };
ARCADIA.catName = function (id) { var c = ARCADIA.categories.find(function (x) { return x.id === id; }); return c ? c.name : ''; };
