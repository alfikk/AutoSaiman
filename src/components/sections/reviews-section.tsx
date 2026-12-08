import { StarIcon } from "@/components/ui/icons";
import { Section } from "@/components/ui/section";
import type { Review } from "@/content/schemas";
import { cn } from "@/lib/utils";

const sourceNames: Record<Review["source"], string> = {
  "2gis": "2ГИС",
  instagram: "Instagram",
  kolesa: "Kolesa.kz",
  google: "Google",
  yandex: "Яндекс Картах",
};

const dateFormat = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** Отзыв как в источнике: имя, город, дата, оценка, текст и ссылка на оригинал. Телефона нет. */
export function ReviewCard({
  review,
  className,
}: {
  review: Review;
  className?: string;
}) {
  const { name, city, date, rating, text, source, url } = review;

  return (
    <figure
      className={cn(
        "flex h-full flex-col rounded-card border border-line bg-white p-6",
        className,
      )}
    >
      <p className="sr-only">Оценка {rating} из 5</p>
      <div aria-hidden="true" className="flex gap-1 text-budget">
        {Array.from({ length: 5 }, (_, index) => (
          <StarIcon
            key={index}
            className={cn("size-5", index >= rating && "text-line")}
          />
        ))}
      </div>
      <blockquote className="mt-4 flex-1 text-pretty text-ink">
        <p>{text}</p>
      </blockquote>
      <figcaption className="mt-5 border-t border-line pt-4 text-sm">
        <p className="font-semibold text-ink">
          {name}
          {city ? (
            <span className="font-normal text-muted">, {city}</span>
          ) : null}
        </p>
        <p className="mt-1 text-muted">
          <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
          {" · "}
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-ink"
          >
            отзыв в {sourceNames[source]}
          </a>
        </p>
      </figcaption>
    </figure>
  );
}

type ReviewsSectionProps = {
  id?: string;
  className?: string;
  title: string;
  description?: string;
  items: Review[];
};

/**
 * Отзывы (ТЗ, блок 10): только реальные, с именем, датой и ссылкой на
 * источник. Блок включается в home.json, когда отзывов не меньше трёх.
 */
export function ReviewsSection({
  items,
  ...sectionProps
}: ReviewsSectionProps) {
  return (
    <Section {...sectionProps}>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {items.map((review) => (
          <li key={`${review.name}-${review.date}`}>
            <ReviewCard review={review} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
