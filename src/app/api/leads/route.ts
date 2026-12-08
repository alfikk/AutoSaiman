import { z } from "zod";

import { guardLead } from "@/features/leads/guard";
import { HONEYPOT_FIELD, leadSchema } from "@/features/leads/schema";
import { createLead } from "@/features/leads/service";
import { clientIp } from "@/server/rate-limit";

/**
 * POST /api/leads — REST-точка для внешних клиентов (мобильное приложение,
 * CRM, интеграции). Формы на самом сайте используют Server Action
 * (src/features/leads/actions.ts); оба пути вызывают одну схему, одну защиту
 * от спама и один сервис. Ответ капчи — в поле `turnstileToken`.
 */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const parsed = leadSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      {
        error: "Проверьте поля заявки",
        details: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 422 },
    );
  }

  const extra = (body ?? {}) as Record<string, unknown>;
  const verdict = await guardLead({
    honeypot: String(extra[HONEYPOT_FIELD] ?? ""),
    turnstileToken:
      typeof extra.turnstileToken === "string" ? extra.turnstileToken : null,
    ip: clientIp(request.headers),
  });

  if (verdict === "spam") return Response.json({ ok: true }, { status: 201 });
  if (verdict === "rate-limit") {
    return Response.json({ error: "Слишком много заявок" }, { status: 429 });
  }
  if (verdict === "captcha") {
    return Response.json({ error: "Капча не пройдена" }, { status: 403 });
  }

  try {
    const lead = await createLead(parsed.data);
    return Response.json({ id: lead.id }, { status: 201 });
  } catch (error) {
    console.error("[leads] не удалось отправить заявку", error);
    return Response.json({ error: "Заявка не отправлена" }, { status: 502 });
  }
}
