import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardMedia, CardTitle } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Field, Input } from "@/components/ui/field";
import {
  BumperIcon,
  FenderIcon,
  HeadlightIcon,
  icons,
  NamedIcon,
  TagIcon,
  WhatsAppIcon,
  type IconName,
} from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  StockStatus,
  type StockStatusValue,
} from "@/components/ui/stock-status";

export const metadata: Metadata = {
  title: "Дизайн-система",
  robots: { index: false, follow: false },
};

const colors = [
  {
    name: "brand",
    hex: "#BC1E0C",
    role: "Акцент: кнопки, цены, ссылки",
    swatch: "bg-brand",
  },
  {
    name: "brand-hover",
    hex: "#9A1809",
    role: "Кнопка при наведении",
    swatch: "bg-brand-hover",
  },
  {
    name: "brand-soft",
    hex: "#F9EDEB",
    role: "Подложки иконок, ошибки",
    swatch: "bg-brand-soft",
  },
  {
    name: "ink",
    hex: "#111111",
    role: "Текст, шапка, подвал",
    swatch: "bg-ink",
  },
  { name: "surface", hex: "#F5F5F5", role: "Фон плашек", swatch: "bg-surface" },
  { name: "line", hex: "#D2D2D2", role: "Границы", swatch: "bg-line" },
  {
    name: "muted",
    hex: "#6B6B6B",
    role: "Вторичный текст, 5,3:1",
    swatch: "bg-muted",
  },
  {
    name: "stock-in",
    hex: "#16A34A",
    role: "В наличии; текст #15803D",
    swatch: "bg-stock-in",
  },
  {
    name: "stock-order",
    hex: "#B4791A",
    role: "Под заказ; текст #8F5F12",
    swatch: "bg-stock-order",
  },
  {
    name: "whatsapp",
    hex: "#25D366",
    role: "Кнопка WhatsApp",
    swatch: "bg-whatsapp",
  },
];

const sampleCards: {
  title: string;
  icon: ReactNode;
  status: StockStatusValue;
  note?: string;
  badge?: ReactNode;
}[] = [
  {
    title: "Бампер передний",
    icon: <BumperIcon className="size-22 text-muted" strokeWidth={1.3} />,
    status: "in",
    badge: <Badge>Выгодно</Badge>,
  },
  {
    title: "Фара левая",
    icon: <HeadlightIcon className="size-22 text-muted" strokeWidth={1.3} />,
    status: "order",
    note: "3 дня",
    badge: <Badge variant="dark">Оригинал</Badge>,
  },
  {
    title: "Крыло переднее",
    icon: <FenderIcon className="size-22 text-muted" strokeWidth={1.3} />,
    status: "out",
  },
];

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-10">
      <h2 className="mb-6 font-heading text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

// Служебная страница для проверки токенов и компонентов на превью pull request.
// Закрыта от поисковиков, в продакшене на Vercel отдаёт 404.
export default function StyleguidePage() {
  if (process.env.VERCEL_ENV === "production") notFound();

  return (
    <Container className="py-12">
      <h1 className="font-heading text-3xl font-semibold md:text-4xl">
        Дизайн-система AutoSaiman
      </h1>
      <p className="mt-3 mb-10 max-w-2xl text-muted">
        Токены из вёрстки по макету Figma и базовые компоненты. Данные в
        карточках условные — для проверки вида, не для публикации.
      </p>

      <Block title="Цвета">
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {colors.map((color) => (
            <li
              key={color.name}
              className="overflow-hidden rounded-card border border-line"
            >
              <div className={`h-16 ${color.swatch}`} />
              <div className="p-3 text-sm">
                <p className="font-semibold">{color.name}</p>
                <p className="text-muted">{color.hex}</p>
                <p className="mt-1">{color.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Шрифты">
        <div className="grid gap-4">
          <p className="font-heading text-4xl font-medium">
            Кузовные автозапчасти в Алматы
          </p>
          <p className="font-heading text-title font-semibold">
            AutoSaiman Body Parts — Poppins
          </p>
          <p className="max-w-2xl">
            Основной текст — Inter, 16/24 px. Заголовки — Poppins, русские буквы
            в них рисует Montserrat. Шрифты отдаются с нашего домена.
          </p>
        </div>
      </Block>

      <Block title="Кнопки">
        <div className="flex flex-wrap items-center gap-4">
          <Button>Подобрать</Button>
          <Button variant="dark">Смотреть все</Button>
          <Button variant="outline">Подробнее</Button>
          <Button variant="whatsapp">
            <WhatsAppIcon className="size-6" />
            Написать в WhatsApp
          </Button>
          <Button size="sm">Узнать о наличии</Button>
          <Button disabled>Отправляем…</Button>
        </div>
        <div className="mt-4 flex flex-wrap gap-4 rounded-card bg-ink p-6">
          <Button>На тёмном фоне</Button>
          <Button variant="outlineLight">Второе действие</Button>
        </div>
      </Block>

      <Block title="Бейджи и наличие">
        <div className="flex flex-wrap items-center gap-3">
          <Badge>Выгодно</Badge>
          <Badge variant="dark">Б/у оригинал</Badge>
          <Badge variant="soft">Новинка</Badge>
          <Badge variant="neutral">Дубликат</Badge>
        </div>
        <div className="mt-5 flex flex-wrap gap-6">
          <StockStatus status="in" />
          <StockStatus status="order" note="3 дня" />
          <StockStatus status="out" />
        </div>
      </Block>

      <Block title="Карточки">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {sampleCards.map((card) => (
            <Card key={card.title} interactive>
              <CardMedia>
                {card.badge ? (
                  <span className="absolute top-3 left-3">{card.badge}</span>
                ) : null}
                {card.icon}
              </CardMedia>
              <CardBody>
                <CardTitle>{card.title} (пример)</CardTitle>
                <p className="flex items-center gap-2 text-sm text-muted">
                  <TagIcon className="size-4" />
                  Арт. 00000-00000
                </p>
                <StockStatus status={card.status} note={card.note} />
                <p className="mt-auto font-heading text-xl font-semibold">
                  от 00 000 ₸
                </p>
                <Button size="sm">Узнать о наличии</Button>
              </CardBody>
            </Card>
          ))}
        </div>
      </Block>

      <Block title="Заголовок секции">
        <SectionHeading
          title="Новые поступления"
          description="Подзаголовок серым — одна строка о том, что в блоке."
          action={{ label: "Смотреть все", href: "/styleguide" }}
        />
        <SectionHeading
          align="center"
          title="Почему AutoSaiman"
          description="Вариант по центру — для блока преимуществ."
          className="mb-0"
        />
      </Block>

      <Block title="Поля формы">
        <div className="grid max-w-xl gap-5">
          <Field id="sg-name" name="name" label="Ваше имя">
            {(props) => <Input {...props} placeholder="Как к вам обращаться" />}
          </Field>
          <Field
            id="sg-phone"
            name="phone"
            label="Телефон"
            error="Введите номер полностью, 11 цифр"
          >
            {(props) => <Input {...props} type="tel" defaultValue="+7 708" />}
          </Field>
        </div>
      </Block>

      <Block title="Иконки">
        <ul className="grid grid-cols-3 gap-4 sm:grid-cols-5 lg:grid-cols-7">
          {(Object.keys(icons) as IconName[]).map((name) => (
            <li
              key={name}
              className="flex flex-col items-center gap-2 text-sm text-muted"
            >
              <span className="flex size-17 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                <NamedIcon name={name} className="size-8.5" />
              </span>
              {name}
            </li>
          ))}
        </ul>
      </Block>
    </Container>
  );
}
