import { siteConfig } from "@/config/site";

/**
 * Ссылка на чат WhatsApp с готовым текстом сообщения.
 * Номер берётся из поля `whatsapp` в `src/content/site.json`: сменить его — правка одной строки.
 */
export function whatsappUrl(text?: string) {
  const chat = `https://wa.me/${siteConfig.whatsapp}`;
  return text ? `${chat}?text=${encodeURIComponent(text)}` : chat;
}

/**
 * Подставляет значения в шаблон сообщения из JSON:
 * «Интересует {name}» → «Интересует Капот Lexus RX 350».
 * Пустое значение становится «…» — клиент допишет его в чате.
 * Неизвестные метки остаются как есть, чтобы опечатку было видно в чате.
 */
export function fillTemplate(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (label, key: string) =>
    key in values ? values[key].trim() || "…" : label,
  );
}

export type MessageKey = keyof typeof siteConfig.messages;

/** Ссылка WhatsApp по шаблону из `site.json`: `whatsappMessageUrl("service", { service: "Установка" })`. */
export function whatsappMessageUrl(
  key: MessageKey,
  values: Record<string, string> = {},
) {
  return whatsappUrl(fillTemplate(siteConfig.messages[key], values));
}
