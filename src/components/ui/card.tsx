import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

type CardProps = ComponentProps<"article"> & {
  /** Карточка-ссылка или с кнопкой: при наведении приподнимается и получает тень. */
  interactive?: boolean;
};

/** Карточка по макету: белый фон, рамка, скругление 12 px. */
export function Card({ interactive, className, ...props }: CardProps) {
  return (
    <article
      className={cn(
        "flex flex-col overflow-hidden rounded-card border border-line bg-white",
        interactive &&
          "transition-[box-shadow,translate] duration-200 hover:-translate-y-0.5 hover:shadow-card-hover motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className,
      )}
      {...props}
    />
  );
}

/** Верх карточки под фото или иконку: 192 px, серая подложка. Бейджи кладутся внутрь. */
export function CardMedia({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "relative grid h-48 place-items-center border-b border-line bg-surface",
        className,
      )}
      {...props}
    />
  );
}

export function CardBody({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("flex flex-1 flex-col gap-2.5 p-4", className)}
      {...props}
    />
  );
}

/** Название позиции: до двух строк, высота зарезервирована, чтобы ряд карточек не прыгал. */
export function CardTitle({ className, ...props }: ComponentProps<"h3">) {
  return (
    <h3
      className={cn("min-h-12 text-base/6 font-medium text-ink", className)}
      {...props}
    />
  );
}
