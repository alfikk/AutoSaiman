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
