import { categoriesFileSchema } from "@/features/products/schema";
import { parseContent } from "@/lib/content";

import data from "./categories.json";

/** Блок категорий на главной. Правится в `categories.json`, здесь только проверка. */
export const categoriesContent = parseContent(
  "categories.json",
  categoriesFileSchema,
  data,
);
