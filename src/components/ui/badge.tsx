import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

const variants = {
  /** Акция, выгодная цена. */
  brand: "bg-brand text-white",
  /** Б/у, пробег, «оригинал». */
  dark: "bg-ink text-white",
  soft: "bg-brand-soft text-brand",
  neutral: "bg-surface text-ink",
  /** «Бюджетный вариант» по ТЗ. */
  budget: "bg-budget text-ink",
} as const;

type BadgeProps = ComponentProps<"span"> & {
  variant?: keyof typeof variants;
};

/** Плашка 32 px: на фото карточки — в левом верхнем углу (`absolute top-3 left-3`). */
export function Badge({ variant = "brand", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-8 items-center rounded-btn px-4 text-sm font-medium whitespace-nowrap",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
