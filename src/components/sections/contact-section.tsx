import { Section, type SectionHeadingProps } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { LeadForm } from "@/features/leads/components/lead-form";

export type ContactSectionProps = SectionHeadingProps & {
  id?: string;
  className?: string;
};

export function ContactSection(props: ContactSectionProps) {
  const { contacts } = siteConfig;

  const items = [
    {
      label: "Телефон",
      value: (
        <a href={contacts.phoneHref} className="hover:text-brand-600">
          {contacts.phone}
        </a>
      ),
    },
    {
      label: "E-mail",
      value: (
        <a href={`mailto:${contacts.email}`} className="hover:text-brand-600">
          {contacts.email}
        </a>
      ),
    },
    { label: "Адрес", value: contacts.address },
    { label: "Время работы", value: contacts.workingHours },
  ];

  return (
    <Section {...props}>
      <div className="grid gap-10 lg:grid-cols-5">
        <dl className="grid content-start gap-6 lg:col-span-2">
          {items.map((item) => (
            <div key={item.label}>
              <dt className="text-sm text-neutral-500">{item.label}</dt>
              <dd className="mt-1 text-lg font-semibold text-neutral-900">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-200 sm:p-8 lg:col-span-3">
          <LeadForm />
        </div>
      </div>
    </Section>
  );
}
