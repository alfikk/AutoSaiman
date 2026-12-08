import Image from "next/image";
import type { ReactNode } from "react";

import { Container } from "@/components/ui/container";

export type HeroProps = {
  title: string;
  subtitle: string;
  /** Фон из `public/images/`. Фото декоративное, поэтому без alt. */
  image: string;
  /** Под подзаголовком: форма быстрого подбора. */
  children?: ReactNode;
};

/**
 * Первый экран по макету: карточка 1312 × 640 со скруглением 12 px
 * в 12 px под шапкой, текст по центру. На телефоне высота по содержимому.
 * Фото — кандидат на LCP, поэтому грузится с `preload`.
 * Затемнение лёгкое: снимок и так ночной (средняя яркость 25 из 255),
 * слой нужен только светлому проёму ворот за текстом.
 */
export function Hero({ title, subtitle, image, children }: HeroProps) {
  return (
    <section className="pt-3">
      <Container>
        <div className="relative isolate grid place-items-center overflow-hidden rounded-card bg-ink py-12 text-center text-white md:min-h-160">
          <Image
            src={image}
            alt=""
            fill
            preload
            sizes="(min-width: 1440px) 1312px, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-b from-black/25 via-black/15 via-55% to-black/30"
          />

          <div className="relative w-full max-w-225 px-6">
            {/* Тень под буквами — для светлого проёма ворот за подзаголовком */}
            <h1 className="mb-3 font-heading text-[1.75rem]/[1.2] font-medium text-balance text-shadow-hero md:text-[2.5rem]/[1.2]">
              {title}
            </h1>
            <p className="mb-8 text-lg/6 text-pretty text-shadow-hero">
              {subtitle}
            </p>
            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}
