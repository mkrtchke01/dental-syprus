# Dental Care North Cyprus — лендинг

Одностраничный сайт стоматологической клиники на Северном Кипре.
Next.js 15 (App Router) + TypeScript + Tailwind CSS v4. Готов к деплою на Vercel «из коробки».

## Запуск

```bash
npm install
npm run dev
```

Сайт: http://localhost:3000 (RU) и http://localhost:3000/en (EN).

```bash
npm run build   # продакшн-сборка
npm run start   # запуск собранной версии
```

## Деплой на Vercel

1. Запушить репозиторий на GitHub.
2. Vercel → **Add New… → Project** → выбрать репозиторий.
3. Framework автоматически определится как Next.js, никаких настроек менять не нужно.
4. При необходимости добавить переменные окружения из `.env.example`.

## Структура

```
src/
  app/
    (ru)/layout.tsx      — корневой layout RU (<html lang="ru">), маршрут /
    (ru)/page.tsx
    (en)/layout.tsx      — корневой layout EN (<html lang="en">), маршрут /en
    (en)/en/page.tsx
    api/lead/route.ts    — приём заявок с формы
    globals.css          — дизайн-система (цвета, типографика, кнопки)
    sitemap.ts, robots.ts
  components/            — секции лендинга
  content/
    config.ts            — телефон, WhatsApp, Telegram, почта, адрес
    ru.ts / en.ts        — весь текст сайта
public/images/           — иллюстрации
```

## Как править контент

**Весь текст** лежит в `src/content/ru.ts` и `src/content/en.ts`.
Структура файлов одинаковая, типы синхронизированы: если добавить поле в `ru.ts`,
TypeScript потребует добавить его и в `en.ts`.

**Контакты** — `src/content/config.ts` или переменные окружения (`.env.local`, см. `.env.example`).

## Заявки с формы

`POST /api/lead` принимает заявку и:

- отправляет её в Telegram, если заданы `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID`;
- иначе пишет в логи сервера (Vercel → Project → Logs).

Как получить значения: создать бота у [@BotFather](https://t.me/BotFather), написать боту любое
сообщение, затем открыть `https://api.telegram.org/bot<TOKEN>/getUpdates` и взять оттуда `chat.id`.

Подключение CRM/AmoCRM/почты добавляется в том же файле `src/app/api/lead/route.ts`.

## Изображения

В `public/images/` лежат **собственные SVG-иллюстрации-заглушки**
(`hero.svg`, `clinic.svg`, `doctor.svg`, `sea.svg`, `og.svg`).

Чтобы поставить реальные фотографии, достаточно положить файлы с теми же именами
(например `hero.jpg`) и поправить путь в компоненте:

| Файл | Где используется |
| --- | --- |
| `hero.svg` | `src/components/Hero.tsx` |
| `clinic.svg`, `doctor.svg`, `sea.svg` | `src/components/Advantages.tsx` (галерея), `About.tsx`, `Trip.tsx` |
| `og.svg` | превью для соцсетей, `src/components/RootShell.tsx` |

Рекомендуемые размеры: hero — 1200×1500, галерея — 900×1100, og — 1200×630.

Фотографии врачей: сейчас в карточках используются монограммы (инициалы) —
`src/components/Doctors.tsx`. Заменяются на `next/image` в один блок.

## Карта в блоке «Контакты»

Сейчас отрисована стилизованная SVG-карта с кнопкой «Открыть на карте».
Чтобы вставить реальную карту, заменить компонент `MapArt` в
`src/components/Contacts.tsx` на iframe Google Maps или Yandex Maps.

## Что уже настроено

- SEO: метатеги, Open Graph, `hreflang` RU/EN, `sitemap.xml`, `robots.txt`
- Микроразметка Schema.org: `Dentist` + `FAQPage`
- Адаптив: мобильная версия, планшет, десктоп
- Анимации появления секций + `prefers-reduced-motion`
- Плавающая кнопка WhatsApp (десктоп) и нижняя панель WhatsApp/Telegram (мобильные)
