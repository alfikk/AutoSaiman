import Link from "next/link";

import { cn } from "@/lib/utils";
import type { LinkItem } from "@/types/common";

import { ArrowRightIcon } from "./icons";

export type SectionHeadingProps = {
  title: string;
  description?: string;
  /** Ссылка справа от подзаголовка: «Смотреть все». */
  action?: LinkItem;
  align?: "start" | "center";
  className?: string;
};

/** Заголовок секции по макету: 32/48 px, подзаголовок серым, ссылка «Смотреть все» справа. */
export function SectionHeading({
  title,
  description,
  action,
  align = "start",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={cn("mb-10", centered && "text-center", className)}>
      <h2 className="font-heading text-2xl font-semibold text-balance text-ink md:text-title">
        {title}
      </h2>
      {description || action ? (
        <div
          className={cn(
            "mt-2 flex flex-col gap-3 md:mt-1 md:flex-row md:items-center md:gap-6",
            centered ? "items-center md:justify-center" : "md:justify-between",
          )}
        >
          {description ? (
            <p className="max-w-3xl text-pretty text-muted">{description}</p>
          ) : null}
          {action ? (
            <Link
              href={action.href}
              className="inline-flex shrink-0 items-center gap-3 font-medium text-brand transition-colors hover:text-brand-hover"
            >
              {action.label}
              <ArrowRightIcon className="size-5" />
            </Link>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
