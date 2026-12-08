import { z } from "zod";

/**
 * Публичные переменные окружения — попадают в клиентский бандл.
 *
 * Серверные секреты (DATABASE_URL, токены API и т.п.) сюда НЕ добавлять:
 * для них заведите `src/server/env.ts` с `import "server-only"` и своей схемой.
 */
/** Пустая строка из `.env` — то же, что отсутствие переменной. */
const optionalKey = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.string().min(10).optional(),
);

const publicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url().default("http://localhost:3000"),
  /** Ключ сайта Cloudflare Turnstile. Без него капча в форме не показывается. */
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: optionalKey,
});

// Каждую переменную нужно указывать явно: Next.js инлайнит только
// прямые обращения вида `process.env.NEXT_PUBLIC_*`.
export const env = publicEnvSchema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
});
