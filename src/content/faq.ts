import { parseContent } from "@/lib/content";

import data from "./faq.json";
import { faqFileSchema } from "./schemas";

/** Блок «Вопросы и ответы». Правится в `faq.json`. */
export const faqContent = parseContent("faq.json", faqFileSchema, data);
