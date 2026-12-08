import Image from "next/image";
import type { ReactNode } from "react";

import { Container } from "@/components/ui/container";

export type HeroProps = {
  title: string;
  subtitle: string;
  /** Фон из `public/images/`. Фото декоративное, поэтому без alt. */
  image: string;
  /** Под заголовком: форма быстрого подбора. */
  children?: ReactNode;
};

/**
 * Первый экран (ТЗ, блок 3): фото на всю ширину, 640 px на компьютере, H1 и подзаголовок.
 * Фото — кандидат на LCP, поэтому грузится с `preload`. Слева затемнение,
 * чтобы белый текст читался на любом снимке.
 */
export function Hero({ title, subtitle, image, children }: HeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Image
        src={image}
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover object-[65%_center]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-ink/90 via-ink/70 to-ink/25 max-lg:bg-ink/70"
      />

      {/* Container — box-content: 512 px + отступы 64 + 64 = 640 px по макету */}
      <Container className="flex flex-col justify-center py-14 sm:py-20 lg:min-h-128 lg:py-16">
        <div className="max-w-2xl">
          <h1 className="font-heading text-[2rem]/tight font-medium text-balance sm:text-[2.5rem]/tight">
            {title}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-pretty text-white/85">
            {subtitle}
          </p>
        </div>
        {children ? <div className="mt-8 lg:mt-10">{children}</div> : null}
      </Container>
    </section>
  );
}
