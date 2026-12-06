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
    // scroll-mt — чтобы якорь не прятался под липкой шапкой
    <section
      className={cn("scroll-mt-16 py-16 sm:py-24", className)}
      {...props}
    >
      <Container>
        {title ? (
          <div className="mx-auto mb-12 max-w-2xl text-center">
            {eyebrow ? (
              <p className="text-sm font-semibold tracking-wider text-brand-600 uppercase">
                {eyebrow}
              </p>
            ) : null}
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              {title}
            </h2>
            {description ? (
              <p className="mt-4 text-lg text-pretty text-neutral-600">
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
