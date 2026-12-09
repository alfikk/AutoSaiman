"use client";

import type { Map as MapLibreMap } from "maplibre-gl";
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

/**
 * Светло-серый стиль Positron от OpenFreeMap: бесплатно, без ключа и лимитов,
 * в том числе для коммерческих сайтов. Подпись источников MapLibre берёт из стиля.
 */
const STYLE = "https://tiles.openfreemap.org/styles/positron";
/** Уровень 15 при плитках 512 px — тот же масштаб, что 16 у обычных карт. */
const ZOOM = 15;
/** Подписи улиц по-русски, где в OpenStreetMap есть русское название. */
const RU_LABEL: ["coalesce", ["get", string], ["get", string]] = [
  "coalesce",
  ["get", "name:ru"],
  ["get", "name"],
];

/** Надписи и подсказки карты по-русски: их читает и экранный диктор. */
const LOCALE = {
  "NavigationControl.ZoomIn": "Приблизить",
  "NavigationControl.ZoomOut": "Отдалить",
  "AttributionControl.ToggleAttribution": "Источники карты",
  "CooperativeGesturesHandler.WindowsHelpText":
    "Чтобы изменить масштаб, крутите колесо с зажатой Ctrl",
  "CooperativeGesturesHandler.MacHelpText":
    "Чтобы изменить масштаб, крутите колесо с зажатой ⌘",
  "CooperativeGesturesHandler.MobileHelpText": "Двигайте карту двумя пальцами",
};

/** Метка в цвете бренда, остриём в точку. */
const PIN = `<svg viewBox="0 0 32 42" width="40" height="52" class="fill-brand drop-shadow-md" aria-hidden="true"><path d="M16 0C7.2 0 0 7 0 15.7 0 27.4 16 42 16 42s16-14.6 16-26.3C32 7 24.8 0 16 0Z"/><circle cx="16" cy="15.5" r="6" fill="#fff"/></svg>`;

/** Подпись над меткой с уголком вниз. */
const LABEL_CLASS =
  "relative mb-2 rounded-btn bg-white px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-ink shadow-[0_6px_20px_rgb(0_0_0/0.16)] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-6 after:border-transparent after:border-t-white";

/**
 * Карта точки продаж (ТЗ, блок 12): MapLibre со светло-серым стилем Positron.
 * Библиотека и карта грузятся, когда блок подъезжает к экрану: первый экран
 * не тяжелеет. Колесо мыши листает страницу (масштаб — с Ctrl или ⌘);
 * на телефоне страница листается одним пальцем, карта — двумя.
 */
export function MapEmbed({ title, mapUrl, location }: MapEmbedProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const lat = location?.lat;
  const lon = location?.lon;

  useEffect(() => {
    const node = mapRef.current;
    if (!node || lat === undefined || lon === undefined) return;

    let map: MapLibreMap | undefined;
    let cancelled = false;

    const observer = new IntersectionObserver(
      async (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();

        const [maplibre] = await Promise.all([
          import("maplibre-gl"),
          import("maplibre-gl/dist/maplibre-gl.css"),
        ]);
        if (cancelled) return;

        // Воркер лежит в public/vendor/ (scripts/copy-maplibre-worker.mjs)
        maplibre.setWorkerUrl(
          `/vendor/maplibre-gl-worker-${maplibre.getVersion()}.mjs`,
        );
        map = new maplibre.Map({
          container: node,
          style: STYLE,
          center: [lon, lat],
          zoom: ZOOM,
          cooperativeGestures: true,
          dragRotate: false,
          pitchWithRotate: false,
          touchPitch: false,
          rollEnabled: false,
          locale: { ...LOCALE, "Map.Title": `Карта: ${title}` },
        });
        map.touchZoomRotate.disableRotation();
        map.keyboard.disableRotation();
        map.addControl(
          new maplibre.NavigationControl({
            showCompass: false,
            visualizePitch: false,
          }),
          "top-left",
        );

        const loaded = map;

        // Подпись источников сразу свёрнута в «i», раскрывается по нажатию.
        // MapLibre раскрывает её, как только в ней появляется текст: в конструкторе
        // (своя ссылка «MapLibre») или когда из стиля приходят источники.
        // Сворачиваем в тот же момент, до отрисовки, как сама библиотека делает
        // при перетаскивании карты
        const attribution = node.querySelector(".maplibregl-ctrl-attrib");
        const collapseAttribution = () => {
          if (!attribution?.classList.contains("maplibregl-compact")) return;
          attribution.classList.remove("maplibregl-compact-show");
          loaded.off("styledata", collapseAttribution);
          loaded.off("sourcedata", collapseAttribution);
        };
        loaded.on("styledata", collapseAttribution);
        loaded.on("sourcedata", collapseAttribution);
        collapseAttribution();

        loaded.on("style.load", () => {
          for (const layer of loaded.getStyle().layers) {
            if (layer.type !== "symbol") continue;
            const field: unknown = loaded.getLayoutProperty(
              layer.id,
              "text-field",
            );
            if (JSON.stringify(field ?? null).includes('"name')) {
              loaded.setLayoutProperty(layer.id, "text-field", RU_LABEL);
            }
          }
        });

        // Метка с подписью — оформление, а не кнопка: убираем её из табуляции
        const marker = document.createElement("div");
        marker.className = "flex flex-col items-center";
        marker.setAttribute("aria-hidden", "true");
        marker.tabIndex = -1;
        const label = document.createElement("span");
        label.className = LABEL_CLASS;
        label.textContent = title;
        marker.append(label);
        marker.insertAdjacentHTML("beforeend", PIN);
        new maplibre.Marker({ element: marker, anchor: "bottom" })
          .setLngLat([lon, lat])
          .addTo(loaded);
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
    // isolate держит слои карты под липкой шапкой
    <div className="relative isolate h-72 overflow-hidden rounded-card border border-line bg-surface md:h-96">
      <div
        ref={mapRef}
        // Шрифт MapLibre задаёт своим CSS — перебиваем инлайном
        style={{ fontFamily: "inherit" }}
        className="size-full [&_.maplibregl-canvas:focus-visible]:outline-2 [&_.maplibregl-canvas:focus-visible]:-outline-offset-2 [&_.maplibregl-canvas:focus-visible]:outline-brand"
      />
      <a
        href={mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-track="map"
        className={buttonVariants({
          variant: "twogis",
          size: "sm",
          className: "absolute bottom-3 left-3 z-10 shadow-lg",
        })}
      >
        <TwoGisIcon className="size-5 shrink-0" />
        Маршрут в 2ГИС
      </a>
    </div>
  );
}

/** Без координат: сетка «улиц», метка и кнопка на 2ГИС. */
function MapPlaceholder({
  title,
  mapUrl,
}: Pick<MapEmbedProps, "title" | "mapUrl">) {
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
