/*
 * События аналитики по ТЗ (раздел 9). Одни и те же имена уходят в Яндекс
 * Метрику (цели типа «JavaScript-событие») и в GA4. Без ID счётчиков
 * вызовы ничего не делают.
 */

export type AnalyticsEvent =
  | "whatsapp_click"
  | "call_click"
  | "social_click"
  | "brand_click"
  | "map_open"
  | "lead_submit"
  | "lead_error";

type Params = Record<string, string>;

declare global {
  interface Window {
    ym?: (id: number, method: string, ...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const ymId = Number(process.env.NEXT_PUBLIC_YM_ID) || null;

export function track(event: AnalyticsEvent, params: Params = {}) {
  if (typeof window === "undefined") return;
  if (ymId) window.ym?.(ymId, "reachGoal", event, params);
  window.gtag?.("event", event, params);
}

/**
 * Событие по разметке ссылки: `data-track="whatsapp" data-track-block="hero"`.
 * Возвращает null для элементов без разметки.
 */
export function eventFromElement(
  element: HTMLElement,
): [AnalyticsEvent, Params] | null {
  const { track: kind, trackBlock: block, trackLabel: label } = element.dataset;
  switch (kind) {
    case "whatsapp":
      return ["whatsapp_click", { block: block ?? "unknown" }];
    case "call":
      return ["call_click", {}];
    case "social":
      return ["social_click", { network: label ?? "unknown" }];
    case "brand":
      return ["brand_click", { brand: label ?? "unknown" }];
    case "map":
      return ["map_open", {}];
    default:
      return null;
  }
}
