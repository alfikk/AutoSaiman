"use client";

import "leaflet/dist/leaflet.css";

import type { Map as LeafletMap } from "leaflet";
import { useEffect, useRef } from "react";

import { buttonVariants } from "./button";
import { MapPinIcon, TwoGisIcon } from "./icons";

type MapEmbedProps = {
  /** Подпись точки на карте: адрес или название. */
  title: string;
  /** Ссылка на точку в 2ГИС — для маршрута, открывается в новой вкладке. */
  mapUrl: string;
  /** Координаты точки. Без них вместо карты — заглушка со ссылкой на 2ГИС. */
  location?: { lat: number; lon: number };
};

const TILES = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
// Подпись обязательна по правилам OpenStreetMap
const ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>';
const ZOOM = 16;

/** Метка в цвете бренда, остриём в точку. */
const PIN = `<svg viewBox="0 0 32 42" width="40" height="52" class="fill-brand drop-shadow-md" aria-hidden="true"><path d="M16 0C7.2 0 0 7 0 15.7 0 27.4 16 42 16 42s16-14.6 16-26.3C32 7 24.8 0 16 0Z"/><circle cx="16" cy="15.5" r="6" fill="#fff"/></svg>`;

/**
 * Карта точки продаж (ТЗ, блок 12) на OpenStreetMap через Leaflet.
 * Библиотека и плитки грузятся, когда блок подъезжает к экрану: первый экран
 * не тяжелеет. Колесо мыши листает страницу, а не масштаб; на телефоне
 * страница листается одним пальцем, карта — двумя.
 */
export function MapEmbed({ title, mapUrl, location }: MapEmbedProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const lat = location?.lat;
  const lon = location?.lon;

  useEffect(() => {
    const node = mapRef.current;
    if (!node || lat === undefined || lon === undefined) return;

    let map: LeafletMap | undefined;
    let cancelled = false;

    const observer = new IntersectionObserver(
      async (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();

        const L = await import("leaflet");
        if (cancelled) return;

        const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
        map = L.map(node, {
          center: [lat, lon],
          zoom: ZOOM,
          scrollWheelZoom: false,
          dragging: !L.Browser.mobile,
          zoomAnimation: !calm,
          fadeAnimation: !calm,
          markerZoomAnimation: !calm,
          zoomControl: false,
        });
        // Подписи кнопок по-русски: их читает экранный диктор
        L.control
          .zoom({ zoomInTitle: "Приблизить", zoomOutTitle: "Отдалить" })
          .addTo(map);
        map.attributionControl.setPrefix(false);
        // Плитки серые, чтобы метка и кнопка 2ГИС выделялись на карте
        L.tileLayer(TILES, {
          maxZoom: 19,
          attribution: ATTRIBUTION,
          className: "grayscale",
        }).addTo(map);
        L.marker([lat, lon], {
          icon: L.divIcon({
            html: PIN,
            className: "",
            iconSize: [40, 52],
            iconAnchor: [20, 52],
          }),
          interactive: false,
          keyboard: false,
        })
          .bindTooltip(title, {
            permanent: true,
            direction: "top",
            offset: [0, -56],
            className: "map-label",
          })
          .addTo(map);
      },
      { rootMargin: "400px" },
    );
    observer.observe(node);

    return () => {
      cancelled = true;
      observer.disconnect();
      map?.remove();
    };
  }, [lat, lon, title]);

  if (lat === undefined || lon === undefined) {
    return <MapPlaceholder title={title} mapUrl={mapUrl} />;
  }

  return (
    // isolate держит слои Leaflet (z-index до 1000) под липкой шапкой
    <div className="relative isolate h-72 overflow-hidden rounded-card border border-line bg-surface md:h-96">
      <div
        ref={mapRef}
        role="region"
        aria-label={`Карта: ${title}`}
        // Фон и шрифт Leaflet задаёт своим CSS — перебиваем инлайном
        style={{ background: "transparent", fontFamily: "inherit" }}
        className="size-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand"
      />
      <a
        href={mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-track="map"
        className={buttonVariants({
          variant: "twogis",
          size: "sm",
          className: "absolute bottom-3 left-3 z-1000 shadow-lg",
        })}
      >
        <TwoGisIcon className="size-5 shrink-0" />
        Маршрут в 2ГИС
      </a>
    </div>
  );
}

/** Без координат: сетка «улиц», метка и кнопка на 2ГИС. */
function MapPlaceholder({ title, mapUrl }: Omit<MapEmbedProps, "location">) {
  return (
    <div className="relative flex h-56 flex-col items-center justify-center gap-4 overflow-hidden rounded-card border border-line bg-white text-center md:h-64">
      <div
        aria-hidden="true"
        className="absolute inset-0 [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:48px_48px] opacity-40"
      />
      <span className="relative flex size-12 items-center justify-center rounded-full bg-brand text-white shadow-lg">
        <MapPinIcon className="size-6" />
      </span>
      <p className="relative font-semibold text-ink">{title}</p>
      <a
        href={mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-track="map"
        className={buttonVariants({
          variant: "twogis",
          size: "sm",
          className: "relative",
        })}
      >
        <TwoGisIcon className="size-5 shrink-0" />
        Открыть карту 2ГИС
      </a>
    </div>
  );
}
