import "server-only";

import { serverEnv } from "./env";

const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

/**
 * Проверка ответа Cloudflare Turnstile на сервере. Без TURNSTILE_SECRET_KEY
 * капча выключена и проверка проходит; при сбое Cloudflare — не проходит.
 */
export async function verifyTurnstile(token: string | undefined, ip?: string) {
  const secret = serverEnv.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;

  const body = new URLSearchParams({ secret, response: token });
  if (ip && ip !== "unknown") body.set("remoteip", ip);

  try {
    const response = await fetch(VERIFY_URL, {
      method: "POST",
      body,
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return false;
    const result = (await response.json()) as { success?: boolean };
    return result.success === true;
  } catch (error) {
    console.error("[turnstile] проверка не удалась", error);
    return false;
  }
}
