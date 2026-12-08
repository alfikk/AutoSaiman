import { env } from "@/lib/env";
import type { LinkItem } from "@/types/common";

/**
 * Глобальные данные сайта: название, контакты, навигация.
 * Используются в шапке, подвале, metadata, sitemap и robots.
 */
export const siteConfig = {
  name: "AutoSaiman",
  description: "AutoSaiman — кузовные автозапчасти в Алматы.", // TODO: текст из ТЗ, этап 3
  url: env.NEXT_PUBLIC_SITE_URL,
  locale: "ru_KZ",
  // TODO: телефон, почта, адрес и часы — заглушки, заменить на реальные (этап 3)
  contacts: {
    /** Номер WhatsApp без «+» и пробелов, как его ждёт wa.me. Взят с визитки AutoSaiman. */
    whatsapp: "77089740484",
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
