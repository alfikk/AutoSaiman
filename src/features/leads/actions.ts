"use server";

import { z } from "zod";

import { leadSchema, type LeadFormState } from "./schema";
import { createLead } from "./service";

export async function submitLead(
  _prevState: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  const values = {
    name: String(formData.get("name") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    comment: String(formData.get("comment") ?? ""),
  };

  const parsed = leadSchema.safeParse(values);

  if (!parsed.success) {
    return {
      status: "error",
      message: "Проверьте правильность заполнения полей",
      errors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  try {
    await createLead(parsed.data);
  } catch (error) {
    console.error("[leads] не удалось создать заявку", error);
    return {
      status: "error",
      message:
        "Не удалось отправить заявку. Попробуйте позже или позвоните нам.",
      values,
    };
  }

  return {
    status: "success",
    message: "Спасибо! Мы свяжемся с вами в ближайшее время.",
  };
}
