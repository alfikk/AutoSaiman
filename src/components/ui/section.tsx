import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

import { Container } from "./container";

export type SectionHeadingProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
};

type SectionProps = Omit<ComponentProps<"section">, "title"> &
  SectionHeadingProps;

/** Блок страницы: отступы, контейнер и (опционально) заголовок. */
export function Section({
  eyebrow,
  title,
  description,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    // scroll-mt — чтобы якорь не прятался под липкой шапкой;
    // шаг между секциями по макету — 80 px, на телефоне 48 px
    <section
      className={cn("scroll-mt-16 py-12 md:py-20", className)}
      {...props}
    >
      <Container>
        {title ? (
          <div className="mx-auto mb-12 max-w-2xl text-center">
            {eyebrow ? (
              <p className="text-sm font-semibold tracking-wider text-brand uppercase">
                {eyebrow}
              </p>
            ) : null}
            <h2 className="mt-2 font-heading text-3xl font-semibold text-balance sm:text-4xl">
              {title}
            </h2>
            {description ? (
              <p className="mt-4 text-lg text-pretty text-muted">
                {description}
              </p>
            ) : null}
          </div>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
