import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { CheckIcon } from "@/components/ui/icons";
import type { LinkItem } from "@/types/common";

export type HeroProps = {
  title: string;
  subtitle: string;
  primaryCta: LinkItem;
  secondaryCta?: LinkItem;
  highlights?: string[];
};

export function Hero({
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  highlights,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-neutral-950 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 size-[36rem] rounded-full bg-brand-500/20 blur-3xl"
      />

      <Container className="relative py-20 sm:py-28 lg:py-32">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 text-lg text-pretty text-neutral-300 sm:text-xl">
            {subtitle}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={primaryCta.href} size="lg">
              {primaryCta.label}
            </ButtonLink>
            {secondaryCta ? (
              <ButtonLink
                href={secondaryCta.href}
                size="lg"
                variant="outlineLight"
              >
                {secondaryCta.label}
              </ButtonLink>
            ) : null}
          </div>

          {highlights?.length ? (
            <ul className="mt-12 grid gap-3 text-sm text-neutral-300 sm:grid-cols-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckIcon className="size-5 shrink-0 text-brand-500" />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
