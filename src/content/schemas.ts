import { z } from "zod";

/*
 * Схемы общих файлов контента. Схемы товаров, категорий и бюджета —
 * в src/features/products/schema.ts. Лишнее поле или опечатка в имени поля
 * останавливают сборку (strictObject).
 */

const text = z.string().trim().min(1);
const httpsUrl = z.url({
  protocol: /^https$/,
  error: "нужна ссылка https://…",
});
/** Телефон для показа: «+7 708 974 04 84». Ссылка tel: собирается из цифр. */
const phone = z
  .string()
  .regex(/^\+7[\d ()-]{10,16}$/, "телефон вида +7 708 974 04 84");

export const socialSchema = z.strictObject({
  id: z.enum(["whatsapp", "telegram", "instagram", "tiktok"]),
  label: text,
  /** Строка под названием: что там публикуют. */
  note: text.optional(),
  url: httpsUrl,
});

/** Точка продаж. Без адреса и часов — только ссылка на карту (вопрос 5 плана). */
export const branchSchema = z.strictObject({
  name: text,
  address: text.optional(),
  hours: text.optional(),
  phone: phone.optional(),
  mapUrl: httpsUrl,
  /** Адрес карты для встраивания (виджет 2ГИС); без него — только ссылка. */
  mapEmbedUrl: httpsUrl.optional(),
});

export const siteFileSchema = z.strictObject({
  name: text,
  /** Описание для поисковиков: до 160 символов. */
  description: z.string().trim().min(50).max(160),
  /** Строка в подвале. */
  tagline: text,
  /** Номер WhatsApp: 11 цифр без «+», как его ждёт wa.me. */
  whatsapp: z
    .string()
    .regex(/^7\d{10}$/, "11 цифр без +, начиная с 7: 77089740484"),
  /**
   * Тексты сообщений в WhatsApp по шаблонам раздела 7 ТЗ. Метки в фигурных
   * скобках подставляются из формы; пустое поле становится «…».
   */
  messages: z.strictObject({
    /** Общая кнопка WhatsApp: шапка, подвал, контакты, плавающая кнопка. */
    general: text,
    /** Быстрый подбор на первом экране. */
    pick: text.refine(
      (value) =>
        ["{brand}", "{model}", "{year}", "{part}"].every((label) =>
          value.includes(label),
        ),
      "нужны метки {brand}, {model}, {year} и {part}",
    ),
    /** Кнопка «Узнать стоимость» в услугах. */
    service: z
      .string()
      .includes("{service}", { message: "нужна метка {service}" }),
  }),
  /** Телефон для звонков. Пока не задан, ссылки «Позвонить» на сайте нет. */
  phone: phone.optional(),
  email: z.email().optional(),
  socials: z.array(socialSchema).min(1),
  /** Kolesa.kz, Ozon и другие площадки. */
  marketplaces: z
    .array(z.strictObject({ label: text, url: httpsUrl }))
    .default([]),
  branches: z.array(branchSchema).min(1),
  /** Реквизиты для подвала: выводятся, когда заполнены. */
  legal: z
    .strictObject({
      company: text,
      bin: z.string().regex(/^\d{12}$/, "БИН — 12 цифр"),
    })
    .optional(),
});

export type SiteContent = z.output<typeof siteFileSchema>;
export type Social = z.output<typeof socialSchema>;
export type Branch = z.output<typeof branchSchema>;
