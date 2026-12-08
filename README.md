# AutoSaiman

Сайт на Next.js (App Router) + TypeScript + Tailwind CSS.
Сейчас — лендинг; структура рассчитана на рост до многостраничного сайта с бэкендом.

## Быстрый старт

```bash
cp .env.example .env.local
pnpm install
pnpm dev            # http://localhost:3000
```

| Команда          | Что делает                                |
| ---------------- | ----------------------------------------- |
| `pnpm dev`       | dev-сервер                                |
| `pnpm build`     | продакшен-сборка                          |
| `pnpm start`     | запуск собранного приложения              |
| `pnpm lint`      | ESLint                                    |
| `pnpm typecheck` | генерация типов маршрутов + проверка TS   |
| `pnpm format`    | Prettier (с сортировкой классов Tailwind) |

## Структура

```
src/
├── app/                        # только маршрутизация: страницы, layout'ы, API
│   ├── layout.tsx              # корневой: <html>, шрифты, глобальная metadata
│   ├── (site)/                 # публичная часть сайта (шапка + подвал)
│   │   ├── layout.tsx
│   │   ├── page.tsx            # главная (лендинг) — только композиция секций
│   │   └── error.tsx
│   ├── api/                    # REST: health-check, заявки
│   ├── not-found.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── ui/                     # примитивы: Button, Container, Section, Field…
│   ├── layout/                 # Header, Footer, Logo, MobileNav
│   └── sections/               # переиспользуемые блоки страниц (Hero, FeatureGrid…)
├── features/                   # доменные модули: UI + логика + данные
│   └── leads/
│       ├── schema.ts           # zod-схема и типы (общие для клиента и сервера)
│       ├── service.ts          # бизнес-логика, server-only
│       ├── actions.ts          # Server Actions для форм сайта
│       └── components/         # LeadForm
├── content/                    # тексты страниц (позже → CMS / бэкенд)
├── config/site.ts              # название, контакты, навигация
├── lib/                        # утилиты (cn), env
└── types/                      # общие типы
```

### Принципы

- **`app/` — тонкий слой.** Страницы собирают секции и передают им данные; логики в них нет.
- **Домен живёт в `features/<домен>/`.** Схема валидации — одна на клиент, Server Action и API.
  Server Action и `app/api/*` вызывают **один и тот же сервис** — при подключении БД меняется только `service.ts`.
- **Серверный код помечен `import "server-only"`** — его случайный импорт в клиентский компонент сломает сборку, а не утечёт в браузер.
- **Тексты отделены от вёрстки** (`content/`) — их можно перенести в CMS без правки компонентов.
- **Дизайн-токены — в `src/app/globals.css`** (`@theme`): цвета, сетка 1312 px, скругления. В компонентах только
  утилиты из токенов (`bg-brand`, `text-muted`, `rounded-card`), без произвольных HEX.
  Как выглядят токены и компоненты, видно на служебной странице `/styleguide` — она закрыта
  от поисковиков, а в продакшене на Vercel отдаёт 404.
- **Ссылки типизированы** (`typedRoutes`): `<Link href="/neto">` не скомпилируется.
- **Cache Components включены** (Next.js 16): страницы по умолчанию пререндерятся;
  чтение времени/случайных значений и данные запроса требуют явного `"use cache"` или `connection()`.
  Документация по установленной версии — `node_modules/next/dist/docs/`.

## Как расширять

**Новая страница.** `src/app/(site)/about/page.tsx` → `/about`. Добавить пункт в `mainNav`
(`src/config/site.ts`) и путь в `src/app/sitemap.ts`. Якоря лендинга (`/#services`) заменяются
на страницы (`/services`) правкой `href` в `mainNav`.

**Раздел с другим оформлением** (личный кабинет, админка) — отдельная группа маршрутов
`src/app/(account)/` со своим `layout.tsx`.

**Новый домен** (каталог, заказы, статьи) — `src/features/<домен>/` по образцу `leads`.

**База данных.** Добавить ORM (Prisma / Drizzle), клиент — в `src/server/db.ts`,
серверные переменные (`DATABASE_URL`) — в `src/server/env.ts` с zod-схемой и `import "server-only"`.
Сервисы в `features/*/service.ts` начинают работать с БД; UI и роуты не меняются.

**Внешний бэкенд** (если API будет отдельным сервисом) — сервисы вызывают его HTTP-клиентом
вместо БД; остальной код не меняется.

## Что заменить перед запуском

- Тексты-заглушки: `src/content/home.ts`
- Контакты и описание: `src/config/site.ts`
- Логотип: `src/assets/brand/logo.svg` для светлого фона и `logo-on-dark.svg` для тёмного (из файла заказчика убрана чёрная подложка). Вариант с подписью «Кузовные автозапчасти» пока не используется
- Значки сайта: `src/app/favicon.ico`, `icon.png`, `apple-icon.png` — сейчас временный знак «AS» в фирменном красном
- Отправка заявок (БД / Telegram / CRM): `src/features/leads/service.ts`
- `NEXT_PUBLIC_SITE_URL` в окружении продакшена
