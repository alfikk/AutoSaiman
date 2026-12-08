"use server";

import { z } from "zod";

import {
  leadFields,
  leadSchema,
  leadTexts,
  type LeadFormState,
} from "./schema";
import { createLead } from "./service";

/** Server Action формы подбора: проверка схемой и отправка через общий сервис. */
export async function submitLead(
  _prevState: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  const values = Object.fromEntries(
    leadFields.map((field) => [field, formData.get(field)?.toString()]),
  );

  const parsed = leadSchema.safeParse(values);

  if (!parsed.success) {
    return {
      status: "error",
      message: leadTexts.invalid,
      errors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  try {
    await createLead(parsed.data);
  } catch (error) {
    console.error("[leads] не удалось отправить заявку", error);
    return { status: "error", message: leadTexts.failure, values };
  }

  return { status: "success", message: leadTexts.success };
}
