import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import { whatsappUrl } from "@/lib/whatsapp";

import type { BudgetContent } from "../schema";

const priceFormat = new Intl.NumberFormat("ru-RU");

type BudgetSectionProps = BudgetContent & {
  id?: string;
  className?: string;
};

/**
 * «Варианты по бюджету» (блок 6 ТЗ): четыре уровня от оригинала до бюджетного.
 * Цена «от» выводится только подтверждённая; одна кнопка ведёт в WhatsApp,
 * где клиент пишет свой бюджет.
 */
export function BudgetSection({
  id = "budget",
  title,
  description,
  cta,
  message,
  items,
  className,
}: BudgetSectionProps) {
  return (
    <Section
      id={id}
      title={title}
      description={description}
      className={className}
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {items.map((option) => (
          <li
            key={option.name}
            className="flex flex-col gap-3 rounded-card border border-line bg-white p-6"
          >
            <Badge variant={option.tone} className="self-start">
              {option.name}
            </Badge>
            <p className="text-pretty text-ink">{option.description}</p>
            {option.priceFrom ? (
              <p className="mt-auto font-heading text-xl font-semibold text-ink">
                от {priceFormat.format(option.priceFrom)}&nbsp;₸
              </p>
            ) : null}
          </li>
        ))}
      </ul>
      <div className="mt-8 flex justify-center">
        <a
          href={whatsappUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          data-track="whatsapp"
          data-track-block="budget"
          className={buttonVariants({ variant: "whatsapp" })}
        >
          <WhatsAppIcon className="size-6" />
          {cta}
        </a>
      </div>
    </Section>
  );
}
