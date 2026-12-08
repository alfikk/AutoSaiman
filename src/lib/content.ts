import { z } from "zod";

/**
 * Проверяет файл контента из `src/content/` схемой zod.
 * При ошибке сборка останавливается с сообщением, какое поле и в каком файле не так:
 * «Ошибка в src/content/products.json: ✖ Invalid input → at groups[0].items[2].price».
 */
export function parseContent<Schema extends z.ZodType>(
  file: string,
  schema: Schema,
  data: unknown,
): z.output<Schema> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(
      `Ошибка в src/content/${file}:\n${z.prettifyError(result.error)}`,
    );
  }
  return result.data;
}
