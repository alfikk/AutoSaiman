"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";

import { buttonVariants } from "@/components/ui/button";
import { PillSelect } from "@/components/ui/field";
import { fillTemplate, waLink } from "@/lib/wa-link";

type QuickPickProps = {
  brands: string[];
  /** Модели по маркам из `site.json`: `{ Toyota: ["Camry", …] }`. */
  models: Record<string, string[]>;
  parts: string[];
  /** Номер WhatsApp из `site.json`, 11 цифр. */
  whatsapp: string;
  /** Шаблон `messages.pick` с метками {brand}, {model}, {part}. */
  template: string;
  submitLabel: string;
};

const fields = ["brand", "model", "part"] as const;
const OTHER_MODEL = "Другая модель";

/**
 * Быстрый подбор на первом экране по макету: марка, модель, запчасть и кнопка.
 * «Подобрать» открывает WhatsApp с заполненным текстом; пустые поля в нём — «…».
 * Пока марка не выбрана, модели сгруппированы по маркам; выбор модели
 * подставляет её марку. Без JavaScript форма всё равно открывает чат, только без текста.
 */
export function QuickPick({
  brands,
  models,
  parts,
  whatsapp,
  template,
  submitLabel,
}: QuickPickProps) {
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");

  function handleBrandChange(event: ChangeEvent<HTMLSelectElement>) {
    setBrand(event.target.value);
    setModel("");
  }

  function handleModelChange(event: ChangeEvent<HTMLSelectElement>) {
    const value = event.target.value;
    setModel(value);
    if (!brand) {
      const owner = brands.find((name) => models[name]?.includes(value));
      if (owner) setBrand(owner);
    }
  }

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
    <form
      action={waLink(whatsapp)}
      method="get"
      target="_blank"
      onSubmit={handleSubmit}
      aria-label="Быстрый подбор детали"
      className="flex flex-col gap-4 md:flex-row md:items-center md:justify-center"
    >
      <PillSelect
        id="pick-brand"
        name="brand"
        label="Марка"
        value={brand}
        onChange={handleBrandChange}
      >
        <option value="" hidden>
          Марка
        </option>
        {brands.map((name) => (
          <option key={name}>{name}</option>
        ))}
      </PillSelect>

      <PillSelect
        id="pick-model"
        name="model"
        label="Модель"
        value={model}
        onChange={handleModelChange}
      >
        <option value="" hidden>
          Модель
        </option>
        {brand
          ? (models[brand] ?? []).map((name) => (
              <option key={name}>{name}</option>
            ))
          : brands.map((name) => (
              <optgroup key={name} label={name}>
                {(models[name] ?? []).map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </optgroup>
            ))}
        <option>{OTHER_MODEL}</option>
      </PillSelect>

      <PillSelect id="pick-part" name="part" label="Запчасть" defaultValue="">
        <option value="" hidden>
          Запчасть
        </option>
        {parts.map((part) => (
          <option key={part}>{part}</option>
        ))}
      </PillSelect>

      <button
        type="submit"
        data-track="whatsapp"
        data-track-block="hero"
        className={buttonVariants({
          size: "sm",
          className: "rounded-full px-6 font-medium",
        })}
      >
        {submitLabel}
      </button>
    </form>
  );
}
