"use server";

import { headers } from "next/headers";
import { z } from "zod";

import { clientIp } from "@/server/rate-limit";

import { guardLead } from "./guard";
import {
  HONEYPOT_FIELD,
  leadFields,
  PHOTOS_FIELD,
  leadSchema,
  leadTexts,
  TURNSTILE_FIELD,
  type LeadFormState,
} from "./schema";
import { createLead } from "./service";

/**
 * Server Action формы подбора: проверка полей, защита от спама, отправка
 * через общий сервис. Лимит считается только по заявкам без ошибок в полях,
 * чтобы человек, исправляющий форму, не упёрся в него.
 */
export async function submitLead(
  _prevState: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  const values = Object.fromEntries(
    leadFields.map((field) => [field, formData.get(field)?.toString()]),
  );

  const photos = formData.getAll(PHOTOS_FIELD).map(String);

  const parsed = leadSchema.safeParse({ ...values, photos });
  if (!parsed.success) {
    return {
      status: "error",
      message: leadTexts.invalid,
      errors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  const verdict = await guardLead({
    honeypot: formData.get(HONEYPOT_FIELD)?.toString(),
    turnstileToken: formData.get(TURNSTILE_FIELD)?.toString(),
    ip: clientIp(await headers()),
  });
  // Боту отвечаем, как человеку: так он не поймёт, что попал в ловушку
  if (verdict === "spam")
    return { status: "success", message: leadTexts.success };
  if (verdict === "rate-limit") {
    return { status: "error", message: leadTexts.rateLimited, values };
  }
  if (verdict === "captcha") {
    return { status: "error", message: leadTexts.captcha, values };
  }

  try {
    await createLead(parsed.data);
  } catch (error) {
    console.error("[leads] не удалось отправить заявку", error);
    return { status: "error", message: leadTexts.failure, values };
  }

  return { status: "success", message: leadTexts.success };
}
