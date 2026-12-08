import { Section, type SectionHeadingProps } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { LeadForm } from "@/features/leads/components/lead-form";
import { env } from "@/lib/env";
import { formatPhone, telHref } from "@/lib/phone";
import { whatsappMessageUrl } from "@/lib/whatsapp";
import { serverEnv } from "@/server/env";

export type ContactSectionProps = SectionHeadingProps & {
  id?: string;
  className?: string;
};

export function ContactSection(props: ContactSectionProps) {
  const { phone, email, socials, branches } = siteConfig;

  const items = [
    ...(phone
      ? [{ label: "Телефон", value: phone, href: telHref(phone) }]
      : []),
    {
      label: "WhatsApp",
      value: formatPhone(siteConfig.whatsapp),
      href: whatsappMessageUrl("general"),
    },
    ...(email
      ? [{ label: "E-mail", value: email, href: `mailto:${email}` }]
      : []),
    ...socials
      .filter((social) => social.id !== "whatsapp")
      .map((social) => ({
        label: social.label,
        value: social.note ?? social.label,
        href: social.url,
      })),
    ...branches.map((branch) => ({
      label: "Где нас найти",
      value: branch.address ?? `${branch.name} в 2ГИС`,
      href: branch.mapUrl,
    })),
  ];

  return (
    <Section {...props}>
      <div className="grid gap-10 lg:grid-cols-5">
        <dl className="grid content-start gap-6 lg:col-span-2">
          {items.map((item) => (
            <div key={item.href}>
              <dt className="text-sm text-muted">{item.label}</dt>
              <dd className="mt-1 text-lg font-semibold text-ink">
                <a href={item.href} className="hover:text-brand">
                  {item.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>

        <div
          id="request"
          className="scroll-mt-24 rounded-card bg-white p-6 ring-1 ring-line sm:p-8 lg:col-span-3"
        >
          <h3 className="font-heading text-xl font-semibold text-ink">
            Заявка на подбор детали
          </h3>
          <p className="mt-1 mb-6 text-sm text-muted">
            Ответим в WhatsApp с вариантами и ценой.
          </p>
          <LeadForm
            brands={siteConfig.brands}
            parts={siteConfig.parts}
            whatsappHref={whatsappMessageUrl("general")}
            turnstileSiteKey={env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}
            photosEnabled={Boolean(serverEnv.BLOB_READ_WRITE_TOKEN)}
          />
        </div>
      </div>
    </Section>
  );
}
