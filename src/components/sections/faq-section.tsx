import { ChevronDownIcon } from "@/components/ui/icons";
import { JsonLd } from "@/components/ui/json-ld";
import { Section } from "@/components/ui/section";
import type { FaqContent, FaqItem } from "@/content/schemas";

type FaqSectionProps = FaqContent & { id?: string; className?: string };

type AnsweredItem = FaqItem & { answer: string };

/**
 * Вопросы и ответы (ТЗ, блок 11). Аккордеон на `<details>`: раскрывается
 * без JavaScript и с клавиатуры. Скрытые вопросы (гарантия, оплата — ждут
 * ответа заказчика) не выводятся ни на странице, ни в разметке FAQPage.
 */
export function FaqSection({
  title,
  description,
  items,
  ...sectionProps
}: FaqSectionProps) {
  const visible = items.filter(
    (item): item is AnsweredItem => !item.hidden && Boolean(item.answer),
  );
  if (visible.length === 0) return null;

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: visible.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <Section
      title={title}
      description={description}
      align="center"
      {...sectionProps}
    >
      <div className="mx-auto max-w-3xl divide-y divide-line overflow-hidden rounded-card border border-line bg-white">
        {visible.map((item) => (
          <details key={item.question} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-heading text-lg/snug font-semibold text-ink transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand sm:px-6 [&::-webkit-details-marker]:hidden">
              {item.question}
              <ChevronDownIcon className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180 motion-reduce:transition-none" />
            </summary>
            <p className="px-5 pb-5 text-pretty text-muted sm:px-6">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
      <JsonLd data={faqPage} />
    </Section>
  );
}
