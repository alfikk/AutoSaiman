import type { ComponentType } from "react";

import {
  ArrowRightIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  socialIcons,
  type IconProps,
} from "@/components/ui/icons";
import { MapEmbed } from "@/components/ui/map-embed";
import { Section, type SectionHeadingProps } from "@/components/ui/section";
import { siteConfig } from "@/config/site";
import { LeadForm } from "@/features/leads/components/lead-form";
import { env } from "@/lib/env";
import { formatPhone, telHref } from "@/lib/phone";
import { cn } from "@/lib/utils";
import { whatsappMessageUrl } from "@/lib/whatsapp";
import { serverEnv } from "@/server/env";

export type ContactSectionProps = SectionHeadingProps & {
  id?: string;
  className?: string;
};

type Channel = {
  key: string;
  label: string;
  note?: string;
  href: string;
  icon: ComponentType<IconProps>;
  external: boolean;
  track: Record<`data-${string}`, string>;
};

/** Телефон, WhatsApp, соцсети и почта — в том порядке, в каком их выбирают клиенты. */
function channels(): Channel[] {
  const { phone, email, socials, whatsapp } = siteConfig;
  return [
    ...(phone
      ? [
          {
            key: "phone",
            label: phone,
            note: "Позвонить",
            href: telHref(phone),
            icon: PhoneIcon,
            external: false,
            track: { "data-track": "call" },
          },
        ]
      : []),
    ...socials.map((social): Channel =>
      social.id === "whatsapp"
        ? {
            key: social.id,
            label: `${social.label} ${formatPhone(whatsapp)}`,
            note: social.note,
            href: whatsappMessageUrl("general"),
            icon: socialIcons.whatsapp,
            external: true,
            track: { "data-track": "whatsapp", "data-track-block": "contacts" },
          }
        : {
            key: social.id,
            label: social.label,
            note: social.note,
            href: social.url,
            icon: socialIcons[social.id],
            external: true,
            track: { "data-track": "social", "data-track-label": social.id },
          },
    ),
    ...(email
      ? [
          {
            key: "email",
            label: email,
            note: "Почта",
            href: `mailto:${email}`,
            icon: MailIcon,
            external: false,
            track: {},
          },
        ]
      : []),
  ];
}

/**
 * Контакты (ТЗ, блок 12): точки продаж, мессенджеры и соцсети, площадки
 * и форма подбора. Всё берётся из site.json; пустые поля не выводятся.
 */
export function ContactSection(props: ContactSectionProps) {
  const { branches, marketplaces } = siteConfig;

  return (
    <Section {...props}>
      <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
        <div className="grid content-start gap-8 lg:col-span-2">
          <div>
            <h3 className="font-heading text-lg font-semibold text-ink">
              Где нас найти
            </h3>
            <ul className="mt-4 grid gap-4">
              {branches.map((branch) => (
                <li
                  key={branch.name}
                  className="rounded-card border border-line bg-white p-5"
                >
                  <p className="font-semibold text-ink">{branch.name}</p>
                  <ul className="mt-2 grid gap-1.5 text-sm text-muted">
                    {branch.address ? (
                      <li className="flex gap-2">
                        <MapPinIcon className="size-4.5 shrink-0" />
                        {branch.address}
                      </li>
                    ) : null}
                    {branch.hours ? (
                      <li className="flex gap-2">
                        <ClockIcon className="size-4.5 shrink-0" />
                        {branch.hours}
                      </li>
                    ) : null}
                    {branch.phone ? (
                      <li>
                        <a
                          href={telHref(branch.phone)}
                          data-track="call"
                          className="flex gap-2 hover:text-ink"
                        >
                          <PhoneIcon className="size-4.5 shrink-0" />
                          {branch.phone}
                        </a>
                      </li>
                    ) : null}
                  </ul>
                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="map"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover"
                  >
                    Открыть на карте 2ГИС
                    <ArrowRightIcon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-lg font-semibold text-ink">
              Связаться
            </h3>
            <ul className="mt-4 grid gap-3">
              {channels().map(
                ({ key, label, note, href, icon: Icon, external, track }) => (
                  <li key={key}>
                    <a
                      href={href}
                      {...(external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      {...track}
                      className="flex items-center gap-4 rounded-card border border-line bg-white p-4 transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-brand"
                    >
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                        <Icon className="size-5.5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold text-ink">
                          {label}
                        </span>
                        {note ? (
                          <span className="block text-sm text-muted">
                            {note}
                          </span>
                        ) : null}
                      </span>
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          {marketplaces.length > 0 ? (
            <div>
              <h3 className="font-heading text-lg font-semibold text-ink">
                Мы на площадках
              </h3>
              <ul className="mt-4 flex flex-wrap gap-3">
                {marketplaces.map((marketplace) => (
                  <li key={marketplace.url}>
                    <a
                      href={marketplace.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track="social"
                      data-track-label={marketplace.label}
                      className="inline-flex h-10 items-center rounded-btn border border-line bg-white px-4 text-sm font-semibold text-ink hover:border-ink"
                    >
                      {marketplace.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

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

      {/* Одна точка — карта на всю ширину, несколько — по две в ряд */}
      <div
        className={cn(
          "mt-10 grid gap-6",
          branches.length > 1 && "md:grid-cols-2",
        )}
      >
        {branches.map((branch) => (
          <MapEmbed
            key={branch.name}
            title={branch.address ?? branch.name}
            mapUrl={branch.mapUrl}
            location={branch.location}
            esriApiKey={env.NEXT_PUBLIC_ESRI_API_KEY}
          />
        ))}
      </div>
    </Section>
  );
}
