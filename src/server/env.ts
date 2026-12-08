import "server-only";

import { z } from "zod";

/*
 * Серверные секреты: токены, ключи, пароли. Файл помечен `server-only` —
 * его импорт в клиентский компонент ломает сборку, а не утекает в браузер.
 *
 * Все интеграции необязательны: без переменных сайт работает, а заявка
 * пишется в лог (локально). Неполная настройка — например, токен бота без
 * id чата — останавливает запуск с понятной ошибкой.
 */

/** Пустая строка из `.env` — то же, что отсутствие переменной. */
function optional<Schema extends z.ZodType>(schema: Schema) {
  return z.preprocess(
    (value) => (value === "" ? undefined : value),
    schema.optional(),
  );
}

const serverEnvSchema = z
  .object({
    // Telegram: бот пишет заявки в чат менеджеров
    TELEGRAM_BOT_TOKEN: optional(
      z.string().regex(/^\d+:[\w-]{30,}$/, "токен от @BotFather: 123456:ABC…"),
    ),
    TELEGRAM_CHAT_ID: optional(
      z.string().regex(/^-?\d+$/, "id чата — число, у групп с минусом"),
    ),

    // Google Таблица: строка на каждую заявку через сервисный аккаунт
    GOOGLE_SERVICE_ACCOUNT_EMAIL: optional(z.email()),
    /** Ключ из JSON сервисного аккаунта; переводы строк можно писать как \n. */
    GOOGLE_PRIVATE_KEY: optional(
      z
        .string()
        .transform((key) => key.replace(/\\n/g, "\n"))
        .refine(
          (key) => key.includes("PRIVATE KEY"),
          "нужен private_key из JSON",
        ),
    ),
    GOOGLE_SHEET_ID: optional(z.string().regex(/^[\w-]{20,}$/)),
    /** Лист и столбцы для новых строк. */
    GOOGLE_SHEET_RANGE: z.string().default("Заявки!A:K"),

    // Cloudflare Turnstile: проверка «я не робот» на сервере
    TURNSTILE_SECRET_KEY: optional(z.string().min(10)),
    /** Публичный ключ виджета; здесь — только чтобы проверить пару ключей. */
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: optional(z.string().min(10)),

    // Vercel Blob: фото к заявкам; токен Vercel добавляет сам при подключении хранилища
    BLOB_READ_WRITE_TOKEN: optional(z.string().min(10)),
    /** Сколько дней хранить фото из заявок, потом их удаляет задача по расписанию. */
    LEAD_PHOTOS_TTL_DAYS: z.coerce.number().int().min(1).default(30),

    /** Секрет задач по расписанию: Vercel передаёт его в заголовке Authorization. */
    CRON_SECRET: optional(z.string().min(16)),

    /** Сколько заявок можно отправить с одного адреса за 10 минут. */
    LEADS_RATE_LIMIT: z.coerce.number().int().min(1).default(5),
  })
  .refine(
    (env) => Boolean(env.TELEGRAM_BOT_TOKEN) === Boolean(env.TELEGRAM_CHAT_ID),
    "TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID задаются вместе",
  )
  .refine(
    (env) =>
      Boolean(env.TURNSTILE_SECRET_KEY) ===
      Boolean(env.NEXT_PUBLIC_TURNSTILE_SITE_KEY),
    "TURNSTILE_SECRET_KEY и NEXT_PUBLIC_TURNSTILE_SITE_KEY задаются вместе",
  )
  .refine(
    (env) =>
      new Set([
        Boolean(env.GOOGLE_SERVICE_ACCOUNT_EMAIL),
        Boolean(env.GOOGLE_PRIVATE_KEY),
        Boolean(env.GOOGLE_SHEET_ID),
      ]).size === 1,
    "GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY и GOOGLE_SHEET_ID задаются вместе",
  );

const parsed = serverEnvSchema.safeParse(process.env);
if (!parsed.success) {
  throw new Error(
    `Ошибка в переменных окружения:\n${z.prettifyError(parsed.error)}`,
  );
}

export const serverEnv = parsed.data;

/** Продакшен на Vercel: здесь заявка без настроенной доставки — ошибка, а не запись в лог. */
export const isProduction = process.env.VERCEL_ENV === "production";
