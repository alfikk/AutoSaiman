import { productsFileSchema } from "@/features/products/schema";
import { parseContent } from "@/lib/content";

import data from "./products.json";

/** Ряды товаров для главной. Правятся в `products.json`, здесь только проверка. */
export const productsContent = parseContent(
  "products.json",
  productsFileSchema,
  data,
);
