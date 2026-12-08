import { parseContent } from "@/lib/content";

import { servicesFileSchema } from "./schemas";
import data from "./services.json";

/** Блок «Услуги». Правится в `services.json`. */
export const servicesContent = parseContent(
  "services.json",
  servicesFileSchema,
  data,
);
