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
 * Пока сайт одностраничный — пункты ведут на якоря лендинга.
 * Когда появятся отдельные страницы, достаточно заменить `href`
 * (например, "/#services" → "/services").
 */
export const mainNav: LinkItem[] = [
  { label: "Услуги", href: "/#services" },
  { label: "Преимущества", href: "/#advantages" },
  { label: "Как мы работаем", href: "/#process" },
  { label: "Контакты", href: "/#contacts" },
];
