import { parseContent } from "@/lib/content";

import { siteFileSchema } from "./schemas";
import data from "./site.json";

/** Название, контакты, соцсети и точки продаж. Правятся в `site.json`. */
export const siteContent = parseContent("site.json", siteFileSchema, data);
