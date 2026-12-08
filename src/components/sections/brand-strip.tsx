import type { Route } from "next";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

/**
 * Начертание и цвет марки при наведении. Пока нет логотипов в SVG от заказчика,
 * марки набраны шрифтом заголовков; новая марка без своей строки получит общий вид.
 */
const wordmarks: Record<string, string> = {
  Toyota: "font-bold tracking-[0.18em] hover:text-make-toyota",
  Lexus: "font-light tracking-[0.4em] hover:text-make-lexus",
  Kia: "font-extrabold tracking-[0.12em] italic hover:text-make-kia",
  Hyundai: "font-semibold tracking-[0.1em] italic hover:text-make-hyundai",
};

type BrandStripProps = {
  title: string;
  brands: string[];
  /** Куда ведёт клик по марке. Страницы марок — этап каталога. */
  href: Route;
};

/** Полоса марок (ТЗ, блок 4): серые знаки, при наведении — цвет марки. */
export function BrandStrip({ title, brands, href }: BrandStripProps) {
  return (
    <section
      id="brands"
      aria-labelledby="brands-title"
      className="scroll-mt-16 border-b border-line py-8 md:scroll-mt-18 md:py-10"
    >
      <Container className="flex flex-col items-center gap-5 lg:flex-row lg:justify-between lg:gap-10">
        <h2
          id="brands-title"
          className="text-center font-heading text-lg font-semibold text-balance text-ink lg:max-w-xs lg:text-left"
        >
          {title}
        </h2>
        <ul className="grid w-full grid-cols-2 gap-2 sm:grid-cols-4 lg:w-auto lg:gap-6">
          {brands.map((brand) => (
            <li key={brand}>
              <Link
                href={href}
                data-track="brand"
                data-track-label={brand}
                className={cn(
                  "flex h-14 items-center justify-center rounded-btn px-5 font-heading text-xl text-muted uppercase transition-colors lg:text-2xl",
                  "focus-visible:outline-2 focus-visible:outline-brand",
                  wordmarks[brand] ?? "font-semibold hover:text-ink",
                )}
              >
                {brand}
                <span className="sr-only">: новые поступления</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
