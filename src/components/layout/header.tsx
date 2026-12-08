import Link from "next/link";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { mainNav, siteConfig } from "@/config/site";
import { formatPhone, telHref } from "@/lib/phone";
import { whatsappMessageUrl } from "@/lib/whatsapp";

import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Основная навигация" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm font-medium text-ink">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-brand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={
              siteConfig.phone
                ? telHref(siteConfig.phone)
                : whatsappMessageUrl("general")
            }
            className="hidden text-sm font-semibold whitespace-nowrap text-ink lg:block"
          >
            {siteConfig.phone ?? formatPhone(siteConfig.whatsapp)}
          </a>
          <ButtonLink
            href="/#contacts"
            size="sm"
            className="hidden sm:inline-flex"
          >
            Оставить заявку
          </ButtonLink>
          <MobileNav items={mainNav} />
        </div>
      </Container>
    </header>
  );
}
