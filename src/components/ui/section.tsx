import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

import { Container } from "./container";
import { SectionHeading, type SectionHeadingProps } from "./section-heading";

export type { SectionHeadingProps };

type SectionProps = Omit<ComponentProps<"section">, "title"> &
  Partial<Omit<SectionHeadingProps, "className">>;

/** Блок страницы: отступы, контейнер и (опционально) заголовок секции. */
export function Section({
  title,
  description,
  action,
  align,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    // scroll-mt — чтобы якорь не прятался под липкой шапкой;
    // шаг между секциями по макету — 80 px, на телефоне 48 px
    <section
      className={cn("scroll-mt-16 py-12 md:scroll-mt-18 md:py-20", className)}
      {...props}
    >
      <Container>
        {title ? (
          <SectionHeading
            title={title}
            description={description}
            action={action}
            align={align}
          />
        ) : null}
        {children}
      </Container>
    </section>
  );
}
