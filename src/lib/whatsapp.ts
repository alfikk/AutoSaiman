import { siteConfig } from "@/config/site";

import { fillTemplate, waLink } from "./wa-link";

export { fillTemplate };

/**
 * Ссылка на чат WhatsApp с готовым текстом сообщения.
 * Номер берётся из поля `whatsapp` в `src/content/site.json`: сменить его — правка одной строки.
 */
export function whatsappUrl(text?: string) {
  return waLink(siteConfig.whatsapp, text);
}

export type MessageKey = keyof typeof siteConfig.messages;

/** Ссылка WhatsApp по шаблону из `site.json`: `whatsappMessageUrl("service", { service: "Установка" })`. */
export function whatsappMessageUrl(
  key: MessageKey,
  values: Record<string, string> = {},
) {
  return whatsappUrl(fillTemplate(siteConfig.messages[key], values));
}
