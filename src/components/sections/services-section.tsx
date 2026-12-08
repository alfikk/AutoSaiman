import { buttonVariants } from "@/components/ui/button";
import { NamedIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import type { ServicesContent } from "@/content/schemas";
import { whatsappMessageUrl } from "@/lib/whatsapp";

type ServicesSectionProps = ServicesContent & {
  id?: string;
  className?: string;
};

/**
 * Услуги (ТЗ, блок 8): установка, рестайлинг «под ключ», доставка.
 * «Узнать стоимость» открывает WhatsApp с названием услуги в сообщении.
 */
export function ServicesSection({
  title,
  description,
  cta,
  items,
  ...sectionProps
}: ServicesSectionProps) {
  const visible = items.filter((service) => !service.hidden);

  return (
    <Section title={title} description={description} {...sectionProps}>
      <ul className="grid gap-6 md:grid-cols-3 lg:gap-8">
        {visible.map((service) => (
          <li
            key={service.title}
            className="flex flex-col rounded-card border border-line bg-white p-6 lg:p-7"
          >
            {service.icon ? (
              <span className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                <NamedIcon name={service.icon} className="size-7" />
              </span>
            ) : null}
            <h3 className="font-heading text-xl/7 font-semibold text-ink">
              {service.title}
            </h3>
            <p className="mt-2 text-muted">{service.description}</p>
            {service.note ? (
              <p className="mt-3 text-sm font-medium text-ink">
                {service.note}
              </p>
            ) : null}
            <span className="flex-1" aria-hidden="true" />
            <a
              href={whatsappMessageUrl("service", { service: service.title })}
              target="_blank"
              rel="noopener noreferrer"
              data-track="whatsapp"
              data-track-block="services"
              className={buttonVariants({
                variant: "outline",
                className: "mt-6 w-full",
              })}
            >
              {cta}
              <span className="sr-only">: {service.title}, чат WhatsApp</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
