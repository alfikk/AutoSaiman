import { env } from "@/lib/env";
import type { LinkItem } from "@/types/common";

/**
 * Глобальные данные сайта: название, контакты, навигация.
 * Используются в шапке, подвале, metadata, sitemap и robots.
 */
export const siteConfig = {
  name: "Auto Saiman",
  description:
    "Auto Saiman — автотовары и обслуживание автомобилей в Казахстане.", // TODO: реальное описание
  url: env.NEXT_PUBLIC_SITE_URL,
  locale: "ru_KZ",
  // TODO: заменить на реальные контакты
  contacts: {
    phone: "+7 (700) 000-00-00",
    phoneHref: "tel:+77000000000",
    email: "info@example.kz",
    address: "г. Алматы, ул. Примерная, 1",
    workingHours: "Пн–Сб: 9:00–19:00",
  },
} as const;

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
