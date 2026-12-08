import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { privacyContent } from "@/content/privacy";

const { title, updatedAt, draft, intro, sections } = privacyContent;

export const metadata: Metadata = {
  title,
  alternates: { canonical: "/privacy" },
  // Черновик закрыт от поисковиков до утверждения юристом
  robots: draft ? { index: false, follow: true } : undefined,
};

const dateFormat = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** Политика обработки персональных данных: ссылка из формы и подвала. */
export default function PrivacyPage() {
  return (
    <Container className="py-12 md:py-20">
      <article className="max-w-3xl">
        {draft ? (
          <p className="mb-8 rounded-btn bg-budget/30 px-4 py-3 text-sm text-ink">
            Черновик: текст проверяет юрист. До утверждения страница закрыта от
            поисковиков.
          </p>
        ) : null}
        <h1 className="font-heading text-3xl font-semibold text-balance text-ink md:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-muted">
          Редакция от{" "}
          <time dateTime={updatedAt}>
            {dateFormat.format(new Date(updatedAt))}
          </time>
        </p>
        <p className="mt-6 text-lg text-pretty text-ink">{intro}</p>

        {sections.map((section) => (
          <section key={section.title} className="mt-10">
            <h2 className="font-heading text-xl font-semibold text-ink">
              {section.title}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-pretty text-muted">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </article>
    </Container>
  );
}
