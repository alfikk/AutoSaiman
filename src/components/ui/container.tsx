import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/**
 * Колонка контента по сетке макета: 1312 px плюс поля `--gutter` по бокам
 * (64 px на десктопе, 32 px на планшете, 16 px на телефоне).
 * `box-content` — чтобы max-width относился к контенту, а поля добавлялись снаружи.
 */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mx-auto box-content max-w-content px-(--gutter)",
        className,
      )}
      {...props}
    />
  );
}
