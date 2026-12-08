import type { ReactNode } from "react";

import { NamedIcon } from "@/components/ui/icons";
import { Section, type SectionHeadingProps } from "@/components/ui/section";
import { cn } from "@/lib/utils";
import type { FeatureItem } from "@/types/common";

const columnClasses = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

export type FeatureGridProps = SectionHeadingProps & {
  id?: string;
  items: FeatureItem[];
  columns?: keyof typeof columnClasses;
  /** Между заголовком и карточками: полоса фактов в «Почему AutoSaiman». */
  intro?: ReactNode;
};

/**
 * Сетка карточек: услуги, преимущества и т.п. С `align="center"` и иконками —
 * как блок «Почему AutoSaiman» в макете: иконка на красной подложке, текст по центру.
 */
export function FeatureGrid({
  items,
  columns = 3,
  intro,
  align,
  className,
  ...sectionProps
}: FeatureGridProps) {
  const centered = align === "center";

  return (
    <Section className={className} align={align} {...sectionProps}>
      {intro}
      <ul className={cn("grid gap-8", columnClasses[columns])}>
        {items.map((item) => (
          <li
            key={item.title}
            className={cn(
              "flex flex-col rounded-card border border-line bg-white px-6 py-7",
              centered && "items-center text-center",
            )}
          >
            {item.icon ? (
              <span className="mb-4 flex size-17 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                <NamedIcon name={item.icon} className="size-8.5" />
              </span>
            ) : null}
            <h3 className="font-heading text-xl/7 font-semibold text-ink">
              {item.title}
            </h3>
            <p className="mt-2 text-sm/5.5 text-muted">{item.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
