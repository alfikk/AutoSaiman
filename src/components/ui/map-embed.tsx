"use client";

import { useState } from "react";

import { buttonVariants } from "./button";
import { MapPinIcon } from "./icons";

type MapEmbedProps = {
  title: string;
  /** Ссылка на точку в 2ГИС: открывается в новой вкладке. */
  mapUrl: string;
  /** Адрес виджета 2ГИС для встраивания. Без него — только ссылка на карту. */
  embedUrl?: string;
};

/**
 * Карта 2ГИС (ТЗ, блок 12). Виджет грузится по клику: до него на странице
 * нет ни скриптов, ни запросов к 2ГИС — страница не тяжелеет. Пока адреса
 * виджета нет, кнопка открывает точку на 2gis.kz.
 */
export function MapEmbed({ title, mapUrl, embedUrl }: MapEmbedProps) {
  const [shown, setShown] = useState(false);

  if (shown && embedUrl) {
    return (
      <iframe
        src={embedUrl}
        title={`Карта 2ГИС: ${title}`}
        className="h-80 w-full rounded-card border border-line md:h-96"
      />
    );
  }

  const label = embedUrl ? "Показать карту" : "Открыть карту 2ГИС";

  return (
    <div className="relative flex h-56 flex-col items-center justify-center gap-4 overflow-hidden rounded-card border border-line bg-white text-center md:h-64">
      {/* Сетка улиц — намёк на карту, пока она не загружена */}
      <div
        aria-hidden="true"
        className="absolute inset-0 [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:48px_48px] opacity-40"
      />
      <span className="relative flex size-12 items-center justify-center rounded-full bg-brand text-white shadow-lg">
        <MapPinIcon className="size-6" />
      </span>
      <p className="relative font-semibold text-ink">{title}</p>
      {embedUrl ? (
        <button
          type="button"
          onClick={() => setShown(true)}
          data-track="map"
          className={buttonVariants({
            variant: "dark",
            size: "sm",
            className: "relative",
          })}
        >
          {label}
        </button>
      ) : (
        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-track="map"
          className={buttonVariants({
            variant: "dark",
            size: "sm",
            className: "relative",
          })}
        >
          {label}
        </a>
      )}
    </div>
  );
}
