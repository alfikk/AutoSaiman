import { z } from "zod";

import { leadSchema } from "@/features/leads/schema";
import { createLead } from "@/features/leads/service";

/**
 * POST /api/leads — REST-точка для внешних клиентов (мобильное приложение,
 * CRM, интеграции). Формы на самом сайте используют Server Action
 * (src/features/leads/actions.ts); оба пути вызывают один и тот же сервис.
 *
 * TODO: перед продакшеном добавить rate limiting / защиту от спама.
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

  const lead = await createLead(parsed.data);

  return Response.json({ id: lead.id }, { status: 201 });
}
