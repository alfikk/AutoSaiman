import { cacheLife } from "next/cache";
import Link from "next/link";

import { Container } from "@/components/ui/container";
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

export function Footer() {
  const { phone, email, socials, branches } = siteConfig;
  const contacts = [
    ...(phone ? [{ label: phone, href: telHref(phone) }] : []),
    {
      label: `WhatsApp ${formatPhone(siteConfig.whatsapp)}`,
      href: whatsappMessageUrl("general"),
    },
    ...(email ? [{ label: email, href: `mailto:${email}` }] : []),
    ...socials
      .filter((social) => social.id !== "whatsapp")
      .map((social) => ({ label: social.label, href: social.url })),
    ...branches.map((branch) => ({
      label: `${branch.name} в 2ГИС`,
      href: branch.mapUrl,
    })),
  ];

  return (
    <footer className="bg-ink text-white/75">
      <Container className="grid gap-10 py-12 md:grid-cols-3">
        <div>
          <Logo tone="inverse" />
          <p className="mt-4 max-w-xs text-sm">{siteConfig.tagline}</p>
        </div>

        <nav aria-label="Навигация в подвале">
          <h2 className="text-sm font-semibold text-white">Разделы</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-white"
                >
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
                  className="transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="py-6 text-xs">
          <p>
            © <CurrentYear /> {siteConfig.name}. Все права защищены.
          </p>
        </Container>
      </div>
    </footer>
  );
}
