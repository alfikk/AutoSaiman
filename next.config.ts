import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/** Сервисы, которым разрешено грузить скрипты, картинки и запросы на сайте. */
const yandexMetrika = [
  "https://mc.yandex.ru",
  "https://mc.yandex.com",
  "https://mc.yandex.kz",
];
const googleAnalytics = [
  "https://*.googletagmanager.com",
  "https://*.google-analytics.com",
  "https://*.analytics.google.com",
];
const turnstile = "https://challenges.cloudflare.com";
// Карта в блоке «Контакты»: стиль Positron, плитки, шрифты и значки
const openFreeMap = "https://tiles.openfreemap.org";
const vercelBlob = [
  "https://vercel.com/api/blob/",
  "https://*.blob.vercel-storage.com",
];

/**
 * Политика без nonce: страницы пререндерятся статически, поэтому встроенные
 * скрипты Next.js разрешены через 'unsafe-inline' (руководство
 * node_modules/next/dist/docs/app/guides/content-security-policy.md,
 * раздел «Without Nonces»). 'unsafe-eval' нужен только dev-серверу.
 * Новый внешний сервис (чат, пиксель, карта) не заработает, пока его домен
 * не добавлен сюда.
 */
const contentSecurityPolicy = {
  "default-src": ["'self'"],
  "script-src": [
    "'self'",
    "'unsafe-inline'",
    ...(isDev ? ["'unsafe-eval'"] : []),
    ...yandexMetrika,
    "https://yastatic.net",
    ...googleAnalytics,
    turnstile,
  ],
  "style-src": ["'self'", "'unsafe-inline'"],
  "img-src": [
    "'self'",
    "data:",
    "blob:",
    "https://i.ytimg.com",
    // Значки и рельеф карты в блоке «Контакты» (OpenFreeMap)
    openFreeMap,
    ...yandexMetrika,
    ...googleAnalytics,
  ],
  "font-src": ["'self'"],
  "connect-src": [
    "'self'",
    // Стиль, плитки, шрифты и значки карты в блоке «Контакты»
    openFreeMap,
    ...vercelBlob,
    ...yandexMetrika,
    "wss://mc.yandex.ru",
    ...googleAnalytics,
    turnstile,
  ],
  "frame-src": [
    turnstile,
    "https://www.youtube-nocookie.com",
    "blob:",
    ...yandexMetrika,
  ],
  "worker-src": ["'self'", "blob:"],
  "object-src": ["'none'"],
  "base-uri": ["'self'"],
  // Быстрый подбор без JavaScript отправляет форму прямо в WhatsApp
  "form-action": ["'self'", "https://wa.me", "https://api.whatsapp.com"],
  "frame-ancestors": ["'none'"],
};

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: Object.entries(contentSecurityPolicy)
      .map(([directive, sources]) => `${directive} ${sources.join(" ")}`)
      .join("; "),
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  // Браузер учитывает HSTS только на HTTPS, поэтому локальный http не ломается
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  // Проверка ссылок в <Link href> на этапе компиляции — защищает от битых
  // ссылок, когда страниц станет много.
  typedRoutes: true,
  poweredByHeader: false,
  images: {
    // AVIF легче WebP примерно на пятую часть; браузеры без него получат WebP
    formats: ["image/avif", "image/webp"],
    // Без 3840: исходники фото уже, а 2048 хватает экрану 1024 px с ретиной.
    // Меньше вариантов — меньше обработок картинок на Vercel.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
    // Обработанная копия хранится месяц. Заменяя фото, давайте файлу новое имя
    minimumCacheTTL: 2_678_400,
    // Обложки роликов YouTube для блока видео
    remotePatterns: [new URL("https://i.ytimg.com/vi/**")],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
