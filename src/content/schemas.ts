import { z } from "zod";

import { icons, type IconName } from "@/components/ui/icons";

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
  /** Город: «Алматы — как нас найти» в верхней полосе, адрес в разметке для поисковиков. */
  city: text,
  address: text.optional(),
  hours: text.optional(),
  phone: phone.optional(),
  mapUrl: httpsUrl,
  /**
   * Точка на карте OpenStreetMap: широта и долгота, как в 2ГИС или Google
   * Картах. Без неё вместо карты — заглушка со ссылкой на 2ГИС.
   */
  location: z
    .strictObject({
      lat: z.number().min(-90).max(90),
      lon: z.number().min(-180).max(180),
    })
    .optional(),
});

export const siteFileSchema = z
  .strictObject({
    name: text,
    /** Заголовок главной в поиске и вкладке: до 60 символов (ТЗ, раздел 9). */
    title: z.string().trim().min(10).max(60),
    /** Описание для поисковиков: до 160 символов. */
    description: z.string().trim().min(50).max(160),
    /** Строка в подвале. */
    tagline: text,
    /** Марки, с которыми работаем: первый экран, полоса марок, форма подбора. */
    brands: z.array(text).min(1),
    /**
     * Модели для быстрого подбора на первом экране: `"Toyota": ["Camry", …]`.
     * Ключи — ровно те же марки, что в `brands`.
     */
    models: z.record(text, z.array(text).min(1)),
    /** Список деталей в быстром подборе и форме заявки. */
    parts: z.array(text).min(2),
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
          ["{brand}", "{model}", "{part}"].every((label) =>
            value.includes(label),
          ),
        "нужны метки {brand}, {model} и {part}",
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
  })
  .refine(
    (site) =>
      site.brands.length === Object.keys(site.models).length &&
      site.brands.every((brand) => brand in site.models),
    {
      message:
        "в models нужен список для каждой марки из brands, и только для них",
      path: ["models"],
    },
  );

export type SiteContent = z.output<typeof siteFileSchema>;
export type Social = z.output<typeof socialSchema>;
export type Branch = z.output<typeof branchSchema>;

/* ---------- Тексты блоков: home.json, services.json, faq.json ---------- */

/**
 * `"hidden": true` — блок или пункт остаётся в файле, но на сайт не попадает.
 * Так прячем всё, что заказчик ещё не подтвердил: факты, гарантию, оплату.
 */
const hidden = z.boolean().default(false);

const iconName = z.enum(Object.keys(icons) as [IconName, ...IconName[]]);

/** Карточка с заголовком и текстом: преимущество, шаг, услуга. */
const featureSchema = z.strictObject({
  title: text,
  description: text,
  /** Иконка по имени из `src/components/ui/icons.tsx`: `"vin"`, `"truck"`. */
  icon: iconName.optional(),
});

/** Реальный отзыв: имя, дата и ссылка на источник обязательны (ТЗ, блок 10). */
export const reviewSchema = z.strictObject({
  name: text,
  city: text.optional(),
  date: z.iso.date({ error: "дата вида 2026-11-30" }),
  rating: z.number().int().min(1).max(5),
  text,
  source: z.enum(["2gis", "instagram", "kolesa", "google", "yandex"]),
  url: httpsUrl,
});

export const homeFileSchema = z.strictObject({
  hero: z.strictObject({
    title: text,
    subtitle: text,
    /** Фон первого экрана в `public/images/`: от 1920 px по ширине, JPG или WebP. */
    image: z
      .string()
      .regex(
        /^\/images\/[a-z0-9-]+\.(jpg|jpeg|png|webp)$/,
        "нужен путь вида /images/hero.jpg",
      ),
    /** Быстрый подбор: подпись кнопки. */
    pick: z.strictObject({ submit: text }),
  }),
  brands: z.strictObject({ title: text }),
  why: z.strictObject({
    title: text,
    description: text.optional(),
    /** Полоса фактов: «С 2009 года» — крупно, «на рынке автозапчастей» — под ним. */
    facts: z
      .array(z.strictObject({ value: text, label: text, hidden }))
      .default([]),
    items: z.array(featureSchema).min(1),
  }),
  process: z.strictObject({
    title: text,
    description: text.optional(),
    steps: z.array(featureSchema).min(2),
    /** Кнопка под шагами: открывает WhatsApp с общим сообщением. */
    cta: text.optional(),
  }),
  video: z
    .strictObject({
      title: text,
      description: text.optional(),
      /** ID ролика YouTube: 11 символов из ссылки `youtube.com/watch?v=…`. */
      youtubeId: z
        .string()
        .regex(/^[\w-]{11}$/, "ID ролика — 11 символов")
        .optional(),
      hidden,
    })
    .refine((video) => video.hidden || video.youtubeId, {
      message: "чтобы показать видео, нужен youtubeId",
      path: ["youtubeId"],
    }),
  reviews: z
    .strictObject({
      title: text,
      description: text.optional(),
      hidden,
      items: z.array(reviewSchema).default([]),
    })
    .refine((reviews) => reviews.hidden || reviews.items.length >= 3, {
      message: "блок показываем от трёх реальных отзывов",
      path: ["items"],
    }),
  contacts: z.strictObject({ title: text, description: text.optional() }),
});

export const serviceSchema = featureSchema.extend({
  /** Строка мелким шрифтом под описанием: пример работы. */
  note: text.optional(),
  hidden,
});

export const servicesFileSchema = z.strictObject({
  title: text,
  description: text.optional(),
  /** Подпись кнопки в карточке; открывает WhatsApp с названием услуги. */
  cta: text,
  items: z.array(serviceSchema).min(1),
});

export const faqItemSchema = z
  .strictObject({
    question: text,
    /** Без ответа вопрос можно держать только скрытым. */
    answer: text.optional(),
    hidden,
  })
  .refine((item) => item.hidden || item.answer, {
    message: "у видимого вопроса нужен ответ",
    path: ["answer"],
  });

export const faqFileSchema = z.strictObject({
  title: text,
  description: text.optional(),
  items: z.array(faqItemSchema).min(1),
});

export type HomeContent = z.output<typeof homeFileSchema>;
export type Review = z.output<typeof reviewSchema>;
export type Service = z.output<typeof serviceSchema>;
export type ServicesContent = z.output<typeof servicesFileSchema>;
export type FaqItem = z.output<typeof faqItemSchema>;
export type FaqContent = z.output<typeof faqFileSchema>;

/* ---------- Политика обработки персональных данных: privacy.json ---------- */

export const privacyFileSchema = z.strictObject({
  title: text,
  /** Дата редакции: «2026-12-08». */
  updatedAt: z.iso.date(),
  /**
   * `true` — черновик: на странице плашка «текст проверяет юрист», страница
   * закрыта от поисковиков и не попадает в sitemap. Снять после утверждения.
   */
  draft: z.boolean(),
  intro: text,
  sections: z
    .array(z.strictObject({ title: text, paragraphs: z.array(text).min(1) }))
    .min(1),
});

export type PrivacyContent = z.output<typeof privacyFileSchema>;
