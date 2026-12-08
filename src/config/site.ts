import { siteContent } from "@/content/site";
import { env } from "@/lib/env";
import type { LinkItem } from "@/types/common";

/**
 * Глобальные данные сайта: название, контакты, соцсети — из `src/content/site.json`,
 * адрес сайта — из окружения. Используются в шапке, подвале, metadata, sitemap и robots.
 */
export const siteConfig = {
  ...siteContent,
  url: env.NEXT_PUBLIC_SITE_URL,
  locale: "ru_KZ",
};

/**
 * Меню по ТЗ (блок 2). Пока сайт одностраничный — пункты ведут на якоря лендинга.
 * Когда появятся отдельные страницы, достаточно заменить `href`
 * (например, "/#brands" → "/catalog" на этапе каталога).
 */
export const mainNav: LinkItem[] = [
  { label: "Марки", href: "/#brands" },
  { label: "Новые поступления", href: "/#new" },
  { label: "Почему мы", href: "/#why" },
  { label: "Услуги", href: "/#services" },
  { label: "Контакты", href: "/#contacts" },
];

/** Кнопка в шапке и мобильном меню: ведёт к форме подбора в блоке «Контакты». */
export const requestCta: LinkItem = {
  label: "Подобрать по VIN",
  href: "/#request",
};
