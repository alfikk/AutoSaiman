import { budgetFileSchema } from "@/features/products/schema";
import { parseContent } from "@/lib/content";

import data from "./budget.json";

/** Блок «Варианты по бюджету». Правится в `budget.json`. */
export const budgetContent = parseContent(
  "budget.json",
  budgetFileSchema,
  data,
);
