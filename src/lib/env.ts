import { z } from "zod";

/**
 * Публичные переменные окружения — попадают в клиентский бандл.
 *
 * Серверные секреты (DATABASE_URL, токены API и т.п.) сюда НЕ добавлять:
 * для них заведите `src/server/env.ts` с `import "server-only"` и своей схемой.
 */
const publicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url().default("http://localhost:3000"),
});

// Каждую переменную нужно указывать явно: Next.js инлайнит только
// прямые обращения вида `process.env.NEXT_PUBLIC_*`.
export const env = publicEnvSchema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
});
