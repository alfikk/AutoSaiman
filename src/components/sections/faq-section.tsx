import { PlusMinusIcon } from "@/components/ui/icons";
import { JsonLd } from "@/components/ui/json-ld";
import { Section } from "@/components/ui/section";
import type { FaqContent, FaqItem } from "@/content/schemas";

type FaqSectionProps = FaqContent & { id?: string; className?: string };

type AnsweredItem = FaqItem & { answer: string };

/**
 * Вопросы и ответы (ТЗ, блок 11). Каждый вопрос — отдельная карточка
 * на `<details>`: раскрывается без JavaScript и с клавиатуры, общий `name`
 * держит открытым один ответ. Открытая карточка белая, закрытые серые.
 * Ответ раскрывается плавно: правило .faq-item в globals.css. Скрытые вопросы (гарантия, оплата — ждут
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
      <div className="mx-auto flex max-w-220 flex-col gap-3">
        {visible.map((item) => (
          <details
            key={item.question}
            name="faq"
            className="group faq-item rounded-card border border-surface bg-surface transition-[background-color,border-color,box-shadow] duration-300 open:border-line open:bg-white open:shadow-[0_8px_24px_rgb(0_0_0/0.06)] hover:border-line motion-reduce:transition-none"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-card py-4.5 pr-4 pl-5 font-heading text-lg/snug font-semibold text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand sm:gap-6 sm:pr-5 sm:pl-6 [&::-webkit-details-marker]:hidden">
              {item.question}
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-colors duration-300 group-open:bg-brand group-open:text-white motion-reduce:transition-none">
                <PlusMinusIcon className="size-4" />
              </span>
            </summary>
            <p className="px-5 pb-5 text-pretty text-muted sm:pr-19 sm:pb-5.5 sm:pl-6">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
      <JsonLd data={faqPage} />
    </Section>
  );
}
