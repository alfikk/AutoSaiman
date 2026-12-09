import type { TileLayerOptions } from "leaflet";

/** Слой плиток для Leaflet: адрес и настройки. */
export type Basemap = { url: string; options: TileLayerOptions };

const ESRI_LIGHT_GRAY =
  "https://static-map-tiles-api.arcgis.com/arcgis/rest/services/static-basemap-tiles-service/v1/arcgis/light-gray/static/tile/{z}/{y}/{x}";
// По правилам Esri подписываются и сама карта, и поставщики данных
const ESRI_ATTRIBUTION =
  'Powered by <a href="https://www.esri.com" target="_blank" rel="noopener noreferrer">Esri</a> | Esri, TomTom, Garmin, FAO, NOAA, USGS, &copy; OpenStreetMap contributors, and the GIS User Community';

const OSM = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
// Подпись обязательна по правилам OpenStreetMap
const OSM_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>';

/**
 * Основа карты. С ключом Esri — светло-серая Light Gray Canvas. Её плитки
 * 512 px, поэтому уровень запрашивается на один меньше, а масштаб тот же.
 * Без ключа — OpenStreetMap, приглушённая фильтром до светло-серой.
 */
export function basemap(esriApiKey?: string): Basemap {
  if (esriApiKey) {
    return {
      url: `${ESRI_LIGHT_GRAY}?token=${encodeURIComponent(esriApiKey)}`,
      options: {
        tileSize: 512,
        zoomOffset: -1,
        maxZoom: 19,
        attribution: ESRI_ATTRIBUTION,
      },
    };
  }
  return {
    url: OSM,
    options: {
      maxZoom: 19,
      attribution: OSM_ATTRIBUTION,
      className: "grayscale brightness-108 contrast-80",
    },
  };
}
