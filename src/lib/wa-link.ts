/*
 * Сборка ссылок WhatsApp без данных сайта: эти функции можно вызывать
 * и на сервере, и в браузере (быстрый подбор на первом экране).
 * Номер и шаблоны берутся из `site.json` — см. `src/lib/whatsapp.ts`.
 */

/** Ссылка на чат: `https://wa.me/77089740484?text=…` с закодированным текстом. */
export function waLink(number: string, text?: string) {
  const chat = `https://wa.me/${number}`;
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
