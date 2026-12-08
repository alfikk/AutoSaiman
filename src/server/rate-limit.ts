import "server-only";

type Window = { count: number; resetAt: number };

const windows = new Map<string, Window>();

/**
 * Лимит запросов в окне времени: `allow("lead:1.2.3.4", 5, 10 * 60_000)`.
 * Счётчики живут в памяти процесса: на Vercel у каждого экземпляра функции
 * свои, поэтому это первый рубеж, а не строгий лимит. Строгий — через
 * общее хранилище (Upstash Redis), когда понадобится.
 */
export function allow(key: string, limit: number, windowMs: number) {
  const now = Date.now();

  // Чистим просроченные окна, чтобы память не росла
  if (windows.size > 5000) {
    for (const [storedKey, window] of windows) {
      if (window.resetAt <= now) windows.delete(storedKey);
    }
  }

  const window = windows.get(key);
  if (!window || window.resetAt <= now) {
    windows.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (window.count >= limit) return false;
  window.count += 1;
  return true;
}

/** Адрес клиента за прокси Vercel: первый из `x-forwarded-for`. */
export function clientIp(headers: Headers) {
  return (
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headers.get("x-real-ip") ||
    "unknown"
  );
}
