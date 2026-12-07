import { cn } from "@/lib/utils";

const statuses = {
  in: { label: "В наличии", text: "text-stock-in-text", dot: "bg-stock-in" },
  order: {
    label: "Под заказ",
    text: "text-stock-order-text",
    dot: "bg-stock-order",
  },
  out: { label: "Нет в наличии", text: "text-muted", dot: "bg-line" },
} as const;

export type StockStatusValue = keyof typeof statuses;

type StockStatusProps = {
  status: StockStatusValue;
  /** Уточнение после статуса: «3 дня». */
  note?: string;
  className?: string;
};

/**
 * Наличие товара. Цвет дублирует текст, а не заменяет его: статус читается
 * и без различения цветов. Оттенки текста дают контраст от 4,5:1 на белом.
 */
export function StockStatus({ status, note, className }: StockStatusProps) {
  const { label, text, dot } = statuses[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-sm font-medium",
        text,
        className,
      )}
    >
      <span aria-hidden="true" className={cn("size-2 rounded-full", dot)} />
      {note ? `${label}, ${note}` : label}
    </span>
  );
}
