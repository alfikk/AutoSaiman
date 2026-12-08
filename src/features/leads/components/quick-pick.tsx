"use client";

import Link from "next/link";
import type { FormEvent } from "react";

import { buttonVariants } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/field";
import { ArrowRightIcon, WhatsAppIcon } from "@/components/ui/icons";
import { fillTemplate, waLink } from "@/lib/wa-link";
import type { LinkItem } from "@/types/common";

type QuickPickProps = {
  brands: string[];
  parts: string[];
  /** Номер WhatsApp из `site.json`, 11 цифр. */
  whatsapp: string;
  /** Шаблон `messages.pick` с метками {brand}, {model}, {year}, {part}. */
  template: string;
  submitLabel: string;
  /** Ссылка под формой: «Нет подбора? Отправьте VIN» → полная форма. */
  fallback: LinkItem;
};

const fields = ["brand", "model", "year", "part"] as const;

/**
 * Быстрый подбор на первом экране (ТЗ, блок 3): марка, модель, год, деталь.
 * «Подобрать» открывает WhatsApp с заполненным текстом; пустые поля в нём — «…».
 * Без JavaScript форма всё равно открывает чат, только без текста.
 */
export function QuickPick({
  brands,
  parts,
  whatsapp,
  template,
  submitLabel,
  fallback,
}: QuickPickProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const values = Object.fromEntries(
      fields.map((field) => [field, String(data.get(field) ?? "")]),
    );
    window.open(
      waLink(whatsapp, fillTemplate(template, values)),
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <div>
      <form
        action={waLink(whatsapp)}
        method="get"
        target="_blank"
        onSubmit={handleSubmit}
        aria-label="Быстрый подбор детали"
        className="grid gap-3 rounded-card bg-white p-4 text-ink shadow-xl sm:grid-cols-2 sm:p-5 lg:max-w-5xl lg:grid-cols-[1fr_1fr_0.7fr_1fr_auto] lg:items-end"
      >
        <Field id="pick-brand" name="brand" label="Марка">
          {(props) => (
            <Select {...props} defaultValue="">
              <option value="">Выберите марку</option>
              {brands.map((brand) => (
                <option key={brand}>{brand}</option>
              ))}
            </Select>
          )}
        </Field>
        <Field id="pick-model" name="model" label="Модель">
          {(props) => (
            <Input {...props} placeholder="Camry, RX 350…" autoComplete="off" />
          )}
        </Field>
        <Field id="pick-year" name="year" label="Год">
          {(props) => (
            <Input
              {...props}
              inputMode="numeric"
              maxLength={4}
              pattern="(19|20)[0-9]{2}"
              title="Год из четырёх цифр, например 2018"
              placeholder="2018"
              autoComplete="off"
            />
          )}
        </Field>
        <Field id="pick-part" name="part" label="Деталь">
          {(props) => (
            <Select {...props} defaultValue="">
              <option value="">Выберите деталь</option>
              {parts.map((part) => (
                <option key={part}>{part}</option>
              ))}
            </Select>
          )}
        </Field>
        <button
          type="submit"
          data-track="whatsapp"
          data-track-block="hero"
          className={buttonVariants({
            className: "w-full sm:col-span-2 lg:col-span-1 lg:h-12",
          })}
        >
          <WhatsAppIcon className="size-5" />
          {submitLabel}
        </button>
      </form>

      <Link
        href={fallback.href}
        className="mt-4 inline-flex items-center gap-2 font-medium text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
      >
        {fallback.label}
        <ArrowRightIcon className="size-4" />
      </Link>
    </div>
  );
}
