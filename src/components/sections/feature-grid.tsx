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
  className?: string;
};

/** Сетка карточек: услуги, преимущества и т.п. */
export function FeatureGrid({
  items,
  columns = 3,
  className,
  ...sectionProps
}: FeatureGridProps) {
  return (
    <Section className={className} {...sectionProps}>
      <ul className={cn("grid gap-6", columnClasses[columns])}>
        {items.map((item) => (
          <li
            key={item.title}
            className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <h3 className="text-lg font-semibold text-neutral-900">
              {item.title}
            </h3>
            <p className="mt-2 text-neutral-600">{item.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
