import "server-only";

import { serverEnv } from "@/server/env";
import { allow } from "@/server/rate-limit";
import { verifyTurnstile } from "@/server/turnstile";

export type GuardResult = "ok" | "spam" | "captcha" | "rate-limit";

type GuardInput = {
  /** Значение поля-ловушки: у человека всегда пустое. */
  honeypot?: string | null;
  turnstileToken?: string | null;
  ip: string;
};

const WINDOW_MS = 10 * 60_000;

/**
 * Защита формы от спама (ТЗ, раздел 9): ловушка, лимит с одного адреса,
 * капча. Общая для Server Action и POST /api/leads.
 */
export async function guardLead({
  honeypot,
  turnstileToken,
  ip,
}: GuardInput): Promise<GuardResult> {
  if (honeypot) return "spam";
  if (!allow(`lead:${ip}`, serverEnv.LEADS_RATE_LIMIT, WINDOW_MS)) {
    return "rate-limit";
  }
  if (!(await verifyTurnstile(turnstileToken ?? undefined, ip))) {
    return "captcha";
  }
  return "ok";
}
