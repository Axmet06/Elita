# Elita Shop - Интернет-магазин мыломоющих средств

Добро пожаловать в Elita Shop - полноценный интернет-магазин для продажи мыломоющих и чистящих средств с поддержкой русского и кыргызского языков.

## Основные функции

- Поддержка двух языков: русский и кыргызский
- Отображение цен в сомах (KGS)
- Корзина товаров с сохранением в localStorage
- Оформление заказов с интеграцией Supabase
- Уведомления о заказах через Telegram-бот
- Уведомления о заказах через SMS (Twilio)
- Админ-панель для управления заказами
- Страницы "О нас" и "Контакты"
- Авторизация и регистрация (email + пароль, телефон + SMS)
- Личный кабинет пользователя
- Тост-уведомления
- Адаптивный дизайн

## Технологии

- React + Vite
- Tailwind CSS
- React Router
- i18next для локализации
- Supabase для базы данных и аутентификации
- Telegram API для уведомлений
- Twilio API для SMS-уведомлений
- React Toastify для уведомлений

## Установка и запуск

1. Установите зависимости:
   ```bash
   npm install
   ```

2. Создайте файл `.env` на основе `.env.example` и заполните своими данными:
   ```
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   TELEGRAM_BOT_TOKEN=123456:ABC-DEF
   TELEGRAM_CHAT_ID=-1001234567890
   VITE_TWILIO_ACCOUNT_SID=AC955f264a026242573a29207184e97ea1
   VITE_TWILIO_AUTH_TOKEN=a83c7d3f1aef70515adc15350b5c046f
   VITE_TWILIO_MESSAGING_SID=MG8815ff478c82ac3b70a62fff4ca964ba
   ```

3. Запустите сервер разработки:
   ```bash
   npm run dev
   ```

4. Откройте [http://localhost:5173](http://localhost:5173) в браузере

## Структура проекта

```
src/
├── api/              # API функции для работы с данными
├── components/       # Компоненты React
├── context/          # Контексты приложения (корзина, пользователь)
├── locales/          # Файлы локализации (ru, ky)
├── pages/            # Страницы приложения
├── styles/           # Глобальные стили
├── utils/            # Вспомогательные функции
├── App.jsx           # Основной компонент приложения
├── main.jsx          # Точка входа
└── i18n.js           # Конфигурация i18next
```

## Примеры товаров

- "Средство для мытья посуды Elita — 180 сом"
- "Жидкое мыло Elita — 120 сом"
- "Порошок для стирки Elita — 250 сом"
- "Универсальное чистящее средство — 300 сом"
- "Освежитель воздуха с мятой — 200 сом"

## База данных Supabase

Проект использует Supabase в качестве бэкенда. Необходимо создать следующие таблицы:

### Таблица `products`
```sql
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name_ru TEXT,
  name_ky TEXT,
  description_ru TEXT,
  description_ky TEXT,
  price DECIMAL,
  image TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Таблица `orders`
```sql
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  name TEXT,
  phone TEXT,
  address TEXT,
  comment TEXT,
  total_amount DECIMAL,
  status TEXT DEFAULT 'new',
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Таблица `order_items`
```sql
CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id),
  product_id INTEGER REFERENCES products(id),
  quantity INTEGER,
  price DECIMAL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## Аутентификация

Проект поддерживает два способа аутентификации:
1. Email и пароль
2. Телефон и SMS-код (через Supabase OTP)

## Telegram-бот

Для настройки уведомлений через Telegram:
1. Создайте бота через [@BotFather](https://t.me/BotFather)
2. Получите токен бота
3. Добавьте бота в группу или канал администраторов
4. Получите ID чата
5. Заполните соответствующие поля в .env файле

## Twilio SMS

Для настройки SMS-уведомлений через Twilio:
1. Зарегистрируйтесь на [Twilio](https://www.twilio.com)
2. Получите Account SID и Auth Token
3. Создайте Messaging Service и получите его SID
4. Заполните соответствующие поля в .env файле с префиксом `VITE_`

После оформления заказа клиенту автоматически отправляется SMS с подтверждением.

**Важно**: Переменные Twilio должны начинаться с префикса `VITE_`, чтобы быть доступными в браузерной среде.

## Работа с базой данных

Если вы не настроили Supabase, приложение будет использовать образцы товаров из файла `seed/products.json`. 
При настройке Supabase замените placeholder значения в `.env` файле на реальные данные вашего проекта:
- `VITE_SUPABASE_URL` - URL вашего Supabase проекта
- `VITE_SUPABASE_ANON_KEY` - Анонимный ключ доступа к вашему Supabase проекту

## React Router Предупреждения

Предупреждения о будущих изменениях в React Router являются нормальным явлением и не влияют на работу приложения. 
Они информируют о изменениях в будущих версиях React Router.

## Edge Functions

Проект включает Edge Function для отправки уведомлений в Telegram:
- `supabase/functions/telegram-notification.js`

## Лицензия

MIT