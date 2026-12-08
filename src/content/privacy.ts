import { parseContent } from "@/lib/content";

import data from "./privacy.json";
import { privacyFileSchema } from "./schemas";

/** Текст страницы /privacy. Правится в `privacy.json`, утверждается юристом. */
export const privacyContent = parseContent(
  "privacy.json",
  privacyFileSchema,
  data,
);
