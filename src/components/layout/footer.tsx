import { cacheLife } from "next/cache";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { mainNav, siteConfig } from "@/config/site";

import { Logo } from "./logo";

// С включёнными Cache Components текущее время нельзя читать при пререндере
// без явного кэширования: год вычисляется один раз и обновляется раз в сутки.
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  const { contacts } = siteConfig;

  return (
    <footer className="bg-neutral-950 text-neutral-400">
      <Container className="grid gap-10 py-12 md:grid-cols-3">
        <div>
          <Logo className="text-white" />
          <p className="mt-4 max-w-xs text-sm">{siteConfig.description}</p>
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
            <li>
              <a
                href={contacts.phoneHref}
                className="transition-colors hover:text-white"
              >
                {contacts.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contacts.email}`}
                className="transition-colors hover:text-white"
              >
                {contacts.email}
              </a>
            </li>
            <li>{contacts.address}</li>
            <li>{contacts.workingHours}</li>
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
