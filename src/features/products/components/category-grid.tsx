import Image from "next/image";

import { Section } from "@/components/ui/section";
import { fillTemplate, whatsappUrl } from "@/lib/whatsapp";

import type { Category } from "../schema";

type CategoryGridProps = {
  id?: string;
  title: string;
  description?: string;
  /** Шаблон сообщения в WhatsApp с меткой `{name}`. */
  message: string;
  items: Category[];
  className?: string;
};

/**
 * Категории запчастей: шесть плиток с фото. Каталога пока нет, поэтому плитка
 * ведёт в WhatsApp с названием категории — менеджер подбирает деталь под машину.
 * Сетка: две колонки на телефоне, три на планшете, шесть с 1024 px.
 */
export function CategoryGrid({
  id = "categories",
  title,
  description,
  message,
  items,
  className,
}: CategoryGridProps) {
  return (
    <Section
      id={id}
      title={title}
      description={description}
      className={className}
    >
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-6 lg:gap-6">
        {items.map((category) => (
          <li key={category.name}>
            <a
              href={whatsappUrl(fillTemplate(message, { name: category.name }))}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white transition-[border-color,box-shadow] duration-200 hover:border-ink/30 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none"
            >
              <span className="relative block aspect-[576/330] border-b border-line">
                <Image
                  src={category.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 192px, (min-width: 768px) 33vw, 50vw"
                  className="object-cover"
                />
              </span>
              <span className="flex-1 p-3 md:p-4">
                <span className="block font-medium text-ink transition-colors group-hover:text-brand">
                  {category.name}
                </span>
                {category.note ? (
                  <span className="mt-0.5 block text-sm text-muted">
                    {category.note}
                  </span>
                ) : null}
              </span>
              <span className="sr-only">: подобрать в WhatsApp</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
