import { buttonVariants } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Section, type SectionHeadingProps } from "@/components/ui/section";
import type { FeatureItem } from "@/types/common";

export type StepsProps = SectionHeadingProps & {
  id?: string;
  steps: FeatureItem[];
  /** Кнопка под шагами: ссылка на чат WhatsApp. */
  cta?: { label: string; href: string };
  className?: string;
};

/**
 * Нумерованные шаги (ТЗ, блок 9: от заявки до детали). На компьютере
 * шаги в ряд и соединены линией, на телефоне — друг под другом.
 */
export function Steps({ steps, cta, ...sectionProps }: StepsProps) {
  return (
    <Section {...sectionProps}>
      <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {steps.map((step, index) => (
          <li key={step.title} className="relative">
            {index < steps.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute top-6 right-0 left-16 hidden h-px bg-line lg:block"
              />
            ) : null}
            <span className="relative flex size-12 items-center justify-center rounded-full bg-brand font-heading text-lg font-semibold text-white">
              <span className="sr-only">Шаг </span>
              {index + 1}
            </span>
            <h3 className="mt-4 font-heading text-lg font-semibold text-ink">
              {step.title}
            </h3>
            <p className="mt-2 text-muted lg:pr-4">{step.description}</p>
          </li>
        ))}
      </ol>

      {cta ? (
        <div className="mt-10 flex justify-center">
          <a
            href={cta.href}
            target="_blank"
            rel="noopener noreferrer"
            data-track="whatsapp"
            data-track-block="process"
            className={buttonVariants({ variant: "whatsapp" })}
          >
            <WhatsAppIcon className="size-5" />
            {cta.label}
          </a>
        </div>
      ) : null}
    </Section>
  );
}
