import { z } from "zod";

/**
 * Схема заявки — общая для клиента, Server Action и REST API.
 * Здесь не должно быть серверного кода: файл импортируется в браузерный бандл.
 */
export const leadSchema = z.object({
  name: z.string().trim().min(2, "Укажите имя").max(100, "Слишком длинное имя"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{10,20}$/, "Укажите корректный номер телефона"),
  comment: z.string().trim().max(1000, "Не более 1000 символов").optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;

type LeadField = keyof LeadInput;

export type LeadFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<LeadField, string[]>>;
  /** Введённые значения — чтобы форма не очищалась при ошибке валидации. */
  values?: Partial<Record<LeadField, string>>;
};

export const initialLeadFormState: LeadFormState = { status: "idle" };
