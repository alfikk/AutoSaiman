import { z } from "zod";

/** Путь к фото в `public/images/<папка>/`: латиница, цифры и дефисы. */
function imagePath(folder: string) {
  return z
    .string()
    .regex(
      new RegExp(`^/images/${folder}/[a-z0-9-]+\\.(jpg|jpeg|png|webp)$`),
      `нужен путь вида /images/${folder}/imya-fayla.jpg`,
    );
}

const text = z.string().trim().min(1);

/**
 * Позиция в карточке. Обязательны только название и фото; артикул, наличие,
 * цена и бейдж показываются, когда заполнены. Лишнее или опечатка в имени поля
 * (`"prise"` вместо `"price"`) останавливают сборку.
 */
export const productSchema = z.strictObject({
  name: z.string().trim().min(3),
  image: imagePath("products"),
  /** Фото не этой детали, а похожей: на фото появляется подпись «Фото для примера». */
  photoIsExample: z.boolean().default(false),
  /** Каталожный номер, без «Арт.». */
  sku: text.optional(),
  stock: z.enum(["in", "order", "out"]).optional(),
  /** Уточнение к наличию: «3 дня» → «Под заказ, 3 дня». */
  stockNote: text.optional(),
  /** Цена в тенге, целым числом; на сайте — «от 68 000 ₸». */
  price: z.number().int().positive().optional(),
  /** Плашка на фото: «Выгодно», «Оригинал». */
  badge: text.optional(),
});

export type Product = z.output<typeof productSchema>;

/** Ряд карточек со своим заголовком: «Новые поступления», «Выгодные цены». */
export const productGroupSchema = z.strictObject({
  /** Якорь блока на странице: `/#new`. Латиница, цифры, дефисы. */
  id: z.string().regex(/^[a-z][a-z0-9-]*$/, "латиница, цифры и дефисы"),
  title: text,
  description: text.optional(),
  /** `true` — ряд не выводится, данные остаются в файле. */
  hidden: z.boolean().default(false),
  items: z.array(productSchema).min(1),
});

export const productsFileSchema = z
  .strictObject({
    /** Текст сообщения в WhatsApp; `{name}` заменяется названием позиции. */
    message: z.string().includes("{name}", {
      message: "в тексте сообщения нужна метка {name}",
    }),
    groups: z.array(productGroupSchema).min(1),
  })
  .refine(
    ({ groups }) =>
      new Set(groups.map((group) => group.id)).size === groups.length,
    { message: "id рядов повторяются", path: ["groups"] },
  );

export type ProductGroup = z.output<typeof productGroupSchema>;
export type ProductsContent = z.output<typeof productsFileSchema>;

/** Категория запчастей: фото, название и уточнение под ним. */
export const categorySchema = z.strictObject({
  name: text,
  /** Строка под названием: «передние и задние». */
  note: text.optional(),
  image: imagePath("categories"),
});

export const categoriesFileSchema = z.strictObject({
  title: text,
  description: text.optional(),
  /** Текст сообщения в WhatsApp; `{name}` заменяется названием категории. */
  message: z.string().includes("{name}", {
    message: "в тексте сообщения нужна метка {name}",
  }),
  items: z.array(categorySchema).min(1),
});

export type Category = z.output<typeof categorySchema>;

/** Вариант по бюджету: оригинал, б/у оригинал, дубликат, бюджетный. */
export const budgetOptionSchema = z.strictObject({
  name: text,
  description: text,
  /** Цвет плашки: тёмная — оригинал, жёлтая — бюджетный вариант. */
  tone: z.enum(["dark", "neutral", "soft", "budget"]),
  /** Цена «от» в тенге. Только подтверждённая заказчиком; пока нет — не выводится. */
  priceFrom: z.number().int().positive().optional(),
});

export const budgetFileSchema = z.strictObject({
  title: text,
  description: text.optional(),
  /** Подпись кнопки под карточками. */
  cta: text,
  /** Текст сообщения в WhatsApp по кнопке. */
  message: text,
  items: z.array(budgetOptionSchema).min(2),
});

export type BudgetOption = z.output<typeof budgetOptionSchema>;
export type BudgetContent = z.output<typeof budgetFileSchema>;
