import { Section, type SectionHeadingProps } from "@/components/ui/section";
import type { FeatureItem } from "@/types/common";

export type StepsProps = SectionHeadingProps & {
  id?: string;
  steps: FeatureItem[];
  className?: string;
};

/** Нумерованные шаги: «как мы работаем», «как сделать заказ». */
export function Steps({ steps, ...sectionProps }: StepsProps) {
  return (
    <Section {...sectionProps}>
      <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.title}>
            <span className="flex size-12 items-center justify-center rounded-full bg-brand-500 text-lg font-bold text-white">
              {index + 1}
            </span>
            <h3 className="mt-4 text-lg font-semibold text-neutral-900">
              {step.title}
            </h3>
            <p className="mt-2 text-neutral-600">{step.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
