import { cacheLife } from "next/cache";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { socialIcons } from "@/components/ui/icons";
import { mainNav, siteConfig } from "@/config/site";
import { formatPhone, telHref } from "@/lib/phone";
import { whatsappMessageUrl } from "@/lib/whatsapp";

import { Logo } from "./logo";

// С включёнными Cache Components текущее время нельзя читать при пререндере
// без явного кэширования: год вычисляется один раз и обновляется раз в сутки.
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const linkClass = "transition-colors hover:text-white";

/**
 * Подвал (ТЗ, блок 13): логотип и строка «…с 2009 года», меню, соцсети,
 * контакты, реквизиты и ссылка на политику; год — автоматически.
 * Шаблонных Quick Links, адреса в Лондоне и чужих контактов из макета нет.
 */
export function Footer() {
  const { phone, email, socials, branches, legal, whatsapp } = siteConfig;

  const contacts = [
    ...(phone ? [{ label: phone, href: telHref(phone), track: "call" }] : []),
    {
      label: `WhatsApp ${formatPhone(whatsapp)}`,
      href: whatsappMessageUrl("general"),
      track: "whatsapp",
    },
    ...(email ? [{ label: email, href: `mailto:${email}`, track: "" }] : []),
    ...branches.map((branch) => ({
      label: branch.address ?? `${branch.city} — как нас найти`,
      href: branch.mapUrl,
      track: "map",
    })),
  ];

  return (
    <footer className="bg-ink text-white/75">
      <Container className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div className="lg:col-span-2">
          <Logo tone="inverse" />
          <p className="mt-4 max-w-sm text-sm">{siteConfig.tagline}</p>
          <ul className="mt-6 flex gap-3">
            {socials.map((social) => {
              const Icon = socialIcons[social.id];
              const isWhatsapp = social.id === "whatsapp";
              return (
                <li key={social.id}>
                  <a
                    href={
                      isWhatsapp ? whatsappMessageUrl("general") : social.url
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track={isWhatsapp ? "whatsapp" : "social"}
                    {...(isWhatsapp
                      ? { "data-track-block": "footer" }
                      : { "data-track-label": social.id })}
                    className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <Icon className="size-5" />
                    <span className="sr-only">{social.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <nav aria-label="Навигация в подвале">
          <h2 className="text-sm font-semibold text-white">Разделы</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-white">Контакты</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {contacts.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  {...(item.href.startsWith("https://")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  {...(item.track ? { "data-track": item.track } : {})}
                  {...(item.track === "whatsapp"
                    ? { "data-track-block": "footer" }
                    : {})}
                  className={linkClass}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        {/* Снизу запас под плавающую кнопку WhatsApp, чтобы она не закрывала ссылки */}
        <Container className="flex flex-col gap-2 pt-6 pb-24 text-xs sm:flex-row sm:items-center sm:justify-between md:pb-28">
          <p>
            © <CurrentYear /> {siteConfig.name}
            {legal ? `. ${legal.company}, БИН ${legal.bin}` : null}
          </p>
          <Link href="/privacy" className={linkClass}>
            Политика обработки персональных данных
          </Link>
        </Container>
      </div>
    </footer>
  );
}
