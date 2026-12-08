import { z } from "zod";

/*
 * Схема заявки на подбор — общая для браузера, Server Action и POST /api/leads.
 * Здесь не должно быть серверного кода: файл попадает в браузерный бандл.
 * Тексты подсказок и ошибок — из ТЗ, раздел 7.
 */

/** VIN по ISO 3779: 17 символов, латинские буквы и цифры, без I, O и Q. */
export const VIN_PATTERN = /^[A-HJ-NPR-Z0-9]{17}$/;

export const leadTexts = {
  vinHint: "VIN — 17 символов. Его можно найти в документах на автомобиль.",
  noVin: "Не знаете VIN? Напишите марку, модель и год — тоже подберём.",
  vinError: "Проверьте VIN: в нём 17 символов, без букв I, O и Q.",
  consent: "Отправляя форму, вы соглашаетесь на обработку персональных данных.",
  success: "Спасибо, заявка принята. Ответим в WhatsApp.",
  failure: "Не получилось отправить. Напишите нам в WhatsApp — ответим сразу.",
  invalid: "Проверьте поля, отмеченные красным.",
  captcha: "Подтвердите, что вы не робот, и отправьте форму ещё раз.",
  rateLimited:
    "Слишком много заявок подряд. Подождите несколько минут или напишите нам в WhatsApp.",
} as const;

/**
 * Поле-ловушка: скрыто от людей, но его заполняют боты. Заявка с ним
 * «принимается», но никуда не уходит — бот не узнаёт, что его поймали.
 */
export const HONEYPOT_FIELD = "website";

/** Ссылки на загруженные фото: по одному скрытому полю на фото. */
export const PHOTOS_FIELD = "photos";
export const MAX_PHOTOS = 5;

/** Фото принимаются только из хранилища Vercel Blob сайта, из папки leads/. */
const PHOTO_URL_PATTERN =
  /^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\/leads\/[\w-]+\.jpg$/;

/** Поле, куда Cloudflare Turnstile кладёт ответ капчи. */
export const TURNSTILE_FIELD = "cf-turnstile-response";

/** «8 (708) 974-04-84», «+7 708 974 04 84», «7089740484» → «+77089740484». */
export function normalizePhone(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 10) return `+7${digits}`;
  if (digits.length === 11 && (digits[0] === "7" || digits[0] === "8")) {
    return `+7${digits.slice(1)}`;
  }
  return null;
}

/** «  WVW zzz… » → «WVWZZZ…»: пробелы и дефисы убираются, буквы — заглавные. */
export function normalizeVin(value: string) {
  return value.replace(/[\s-]/g, "").toUpperCase();
}

/** Необязательное поле: пустая строка из формы становится `undefined`. */
function optionalText(max: number) {
  return z
    .string()
    .trim()
    .max(max, `Не более ${max} символов`)
    .optional()
    .transform((value) => value || undefined);
}

export const leadSchema = z.object({
  brand: optionalText(40),
  model: optionalText(60),
  year: optionalText(4).refine(
    (value) => value === undefined || /^(19[5-9]\d|20\d\d)$/.test(value),
    "Год — четыре цифры, например 2018",
  ),
  vin: z
    .string()
    .optional()
    .transform(
      (value) => (value ? normalizeVin(value) : undefined) || undefined,
    )
    .refine(
      (value) => value === undefined || VIN_PATTERN.test(value),
      leadTexts.vinError,
    ),
  part: optionalText(40),
  description: optionalText(1000),
  name: z
    .string({ error: "Напишите, как к вам обращаться" })
    .trim()
    .min(2, "Напишите, как к вам обращаться")
    .max(60, "Не более 60 символов"),
  phone: z.string({ error: "Укажите телефон" }).transform((value, ctx) => {
    const phone = normalizePhone(value);
    if (!phone) {
      ctx.addIssue({
        code: "custom",
        message: "Введите номер полностью: +7 и 10 цифр",
      });
      return z.NEVER;
    }
    return phone;
  }),
  city: z
    .string({ error: "Укажите город — от него зависит доставка" })
    .trim()
    .min(2, "Укажите город — от него зависит доставка")
    .max(60, "Не более 60 символов"),
  /** Отдельная галочка, по умолчанию не отмечена: «on» из формы или true из API. */
  consent: z
    .unknown()
    .refine(
      (value) => value === "on" || value === true,
      "Отметьте согласие на обработку персональных данных",
    )
    .transform(() => true as const),
  /** Страница, с которой пришла заявка: для таблицы и аналитики. */
  page: optionalText(200),
  photos: z
    .array(z.string().regex(PHOTO_URL_PATTERN, "Фото не из хранилища сайта"))
    .max(MAX_PHOTOS, `Не больше ${MAX_PHOTOS} фото`)
    .default([]),
});

/** То, что приходит из формы или API, — строки. */
export type LeadInput = z.input<typeof leadSchema>;
/** Проверенная заявка: телефон «+77089740484», VIN заглавными, пустые поля — undefined. */
export type LeadData = z.output<typeof leadSchema>;

export type LeadField = keyof LeadInput;

/** Поля формы в порядке ТЗ; используются Server Action и формой. */
export const leadFields = [
  "brand",
  "model",
  "year",
  "vin",
  "part",
  "description",
  "name",
  "phone",
  "city",
  "consent",
  "page",
] as const satisfies readonly LeadField[];

export type LeadFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<LeadField, string[]>>;
  /** Введённые значения — чтобы форма не очищалась при ошибке. Фото хранит сама форма. */
  values?: Partial<Record<LeadField, string>>;
};

export const initialLeadFormState: LeadFormState = { status: "idle" };
