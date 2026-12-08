import { formatPhone } from "@/lib/phone";
import { waLink } from "@/lib/wa-link";

import type { LeadData } from "./schema";

/** Заявка после приёма: проверенные поля, номер и время. */
export type Lead = LeadData & {
  id: string;
  createdAt: Date;
};

/** Короткий номер заявки для переписки: «A1B2C3». */
export function shortId(id: string) {
  return id.replace(/-/g, "").slice(0, 6).toUpperCase();
}

/** Экранирование для parse_mode=HTML в Telegram. */
export function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** «Toyota Camry, 2018» из заполненных полей; пустые пропускаются. */
export function describeCar({ brand, model, year }: LeadData) {
  const name = [brand, model].filter(Boolean).join(" ");
  return [name, year].filter(Boolean).join(", ") || undefined;
}

const almatyTime = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "Asia/Almaty",
  dateStyle: "short",
  timeStyle: "short",
});

/** Заголовки листа «Заявки» — первая строка таблицы, в том же порядке, что `leadSheetRow`. */
export const leadSheetHeader = [
  "Дата (Алматы)",
  "Номер",
  "Имя",
  "Телефон",
  "Город",
  "Автомобиль",
  "VIN",
  "Деталь",
  "Описание",
  "Фото",
  "Страница",
  "Статус",
];

/** Строка заявки для Google Таблицы. Статус новой заявки — «Новая», дальше его меняет менеджер. */
export function leadSheetRow(lead: Lead) {
  return [
    almatyTime.format(lead.createdAt),
    shortId(lead.id),
    lead.name,
    formatPhone(lead.phone),
    lead.city,
    describeCar(lead) ?? "",
    lead.vin ?? "",
    lead.part ?? "",
    lead.description ?? "",
    lead.photos.join("\n"),
    lead.page ?? "",
    "Новая",
  ];
}

/**
 * Текст заявки для чата менеджеров. Пустые поля не выводятся; под
 * телефоном — ссылка, которая сразу открывает чат с клиентом в WhatsApp.
 */
export function formatLeadMessage(lead: Lead) {
  const digits = lead.phone.replace(/\D/g, "");
  const rows: [label: string, value: string | undefined][] = [
    ["Имя", lead.name],
    ["Город", lead.city],
    ["Автомобиль", describeCar(lead)],
    ["VIN", lead.vin],
    ["Деталь", lead.part],
    ["Описание", lead.description],
    [
      "Фото",
      lead.photos.length ? `${lead.photos.length} — альбомом ниже` : undefined,
    ],
    ["Страница", lead.page],
  ];

  return [
    `<b>Заявка с сайта № ${shortId(lead.id)}</b>`,
    "",
    `Телефон: ${escapeHtml(formatPhone(digits))}`,
    `<a href="${waLink(digits)}">Написать клиенту в WhatsApp</a>`,
    "",
    ...rows
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${escapeHtml(value ?? "")}`),
  ].join("\n");
}
