import { Section } from "@/components/ui/section";
import { fillTemplate, whatsappUrl } from "@/lib/whatsapp";

import type { ProductGroup } from "../schema";
import { ProductCard } from "./product-card";

type ProductSectionProps = {
  group: ProductGroup;
  /** Шаблон сообщения в WhatsApp с меткой `{name}`. */
  message: string;
  className?: string;
};

/**
 * Ряд карточек товаров. На телефоне — горизонтальная лента с прокруткой
 * (видна следующая карточка, понятно, что ряд листается), с 640 px — сетка 2 × N,
 * с 1024 px — четыре в ряд, как в макете.
 */
export function ProductSection({
  group,
  message,
  className,
}: ProductSectionProps) {
  return (
    <Section
      id={group.id}
      title={group.title}
      description={group.description}
      className={className}
    >
      {/*
        relative обязателен: без него скрытые подписи кнопок (sr-only, position:
        absolute) отсчитываются от секции, лента их не обрезает, и на телефоне
        вся страница прокручивается вбок до ширины ленты.
      */}
      <ul className="relative -mx-(--gutter) flex snap-x snap-mandatory scroll-px-(--gutter) gap-4 overflow-x-auto px-(--gutter) pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:gap-8">
        {group.items.map((product) => (
          <li
            key={product.name}
            className="w-[78%] shrink-0 snap-start sm:w-auto"
          >
            <ProductCard
              product={product}
              href={whatsappUrl(fillTemplate(message, { name: product.name }))}
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
