import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardBody, CardTitle } from "@/components/ui/card";
import { TagIcon } from "@/components/ui/icons";
import { StockStatus } from "@/components/ui/stock-status";
import { cn } from "@/lib/utils";

import type { Product } from "../schema";

const priceFormat = new Intl.NumberFormat("ru-RU");

type ProductCardProps = {
  product: Product;
  /** Ссылка на WhatsApp с названием позиции в тексте сообщения. */
  href: string;
  className?: string;
};

/**
 * Карточка товара по вёрстке: фото 19:12, название, артикул, наличие, цена «от»,
 * кнопка в WhatsApp. Незаполненные поля не выводятся — выдуманных данных на сайте нет.
 */
export function ProductCard({ product, href, className }: ProductCardProps) {
  const { name, image, photoIsExample, sku, stock, stockNote, price, badge } =
    product;

  return (
    <Card interactive className={cn("h-full", className)}>
      <div className="relative aspect-[19/12] border-b border-line bg-white">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(min-width: 1024px) 304px, (min-width: 640px) 50vw, 78vw"
          className="object-cover"
        />
        {badge ? (
          <Badge className="absolute top-3 left-3">{badge}</Badge>
        ) : null}
        {photoIsExample ? (
          <span className="absolute right-2 bottom-2 rounded-md bg-white/90 px-2 py-0.5 text-xs text-muted">
            Фото для примера
          </span>
        ) : null}
      </div>

      <CardBody>
        <CardTitle>{name}</CardTitle>
        {sku ? (
          <p className="flex items-center gap-2 text-sm text-muted">
            <TagIcon className="size-4 shrink-0" />
            Арт. {sku}
          </p>
        ) : null}
        {stock ? <StockStatus status={stock} note={stockNote} /> : null}
        {price ? (
          <p className="font-heading text-xl font-semibold text-ink">
            от {priceFormat.format(price)}&nbsp;₸
          </p>
        ) : null}
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({
            size: "sm",
            className: "mt-auto w-full",
          })}
        >
          Узнать о наличии
          <span className="sr-only">: {name}, чат WhatsApp</span>
        </a>
      </CardBody>
    </Card>
  );
}
