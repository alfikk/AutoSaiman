import { parseContent } from "@/lib/content";

import data from "./home.json";
import { homeFileSchema } from "./schemas";

/**
 * Тексты главной: первый экран, «Почему AutoSaiman», шаги, видео, отзывы,
 * контакты. Правятся в `home.json`; ошибка в файле останавливает сборку.
 */
export const homeContent = parseContent("home.json", homeFileSchema, data);
