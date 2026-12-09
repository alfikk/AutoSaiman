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
  /**
   * Ключ ArcGIS Location Platform для светло-серой карты Esri. Виден в браузере,
   * поэтому в кабинете Esri его ограничивают доменом сайта. Без ключа карта
   * берётся из OpenStreetMap.
   */
  NEXT_PUBLIC_ESRI_API_KEY: optionalKey,
  /** Номер счётчика Яндекс Метрики: только цифры. */
  NEXT_PUBLIC_YM_ID: z.preprocess(
    (value) => (value === "" ? undefined : value),
    z
      .string()
      .regex(/^\d{5,12}$/, "номер счётчика — цифры")
      .optional(),
  ),
  /** Поток GA4: G-XXXXXXXXXX. */
  NEXT_PUBLIC_GA_ID: z.preprocess(
    (value) => (value === "" ? undefined : value),
    z
      .string()
      .regex(/^G-[A-Z0-9]{4,}$/, "идентификатор вида G-XXXXXXX")
      .optional(),
  ),
});

// Каждую переменную нужно указывать явно: Next.js инлайнит только
// прямые обращения вида `process.env.NEXT_PUBLIC_*`.
export const env = publicEnvSchema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
  NEXT_PUBLIC_ESRI_API_KEY: process.env.NEXT_PUBLIC_ESRI_API_KEY,
  NEXT_PUBLIC_YM_ID: process.env.NEXT_PUBLIC_YM_ID,
  NEXT_PUBLIC_GA_ID: process.env.NEXT_PUBLIC_GA_ID,
});
