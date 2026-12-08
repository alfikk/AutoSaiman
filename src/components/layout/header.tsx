import Link from "next/link";

import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { mainNav, requestCta } from "@/config/site";

import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";

/**
 * Липкая шапка (ТЗ, блок 2): логотип, пять пунктов меню по якорям и кнопка
 * «Подобрать по VIN». Ниже 1024 px меню сворачивается в бургер.
 * Входа, регистрации и профиля нет: личного кабинета на этапе 1 нет.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-6 md:h-18">
        <Logo />

        <nav aria-label="Основная навигация" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[0.9375rem] font-medium text-ink">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-sm transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <ButtonLink
            href={requestCta.href}
            size="sm"
            className="hidden sm:inline-flex"
          >
            {requestCta.label}
          </ButtonLink>
          <MobileNav items={mainNav} cta={requestCta} />
        </div>
      </Container>
    </header>
  );
}
