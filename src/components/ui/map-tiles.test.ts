import { describe, expect, it } from "vitest";

import { basemap } from "./map-tiles";

describe("basemap", () => {
  it("с ключом — светло-серая Esri: плитки 512 px на уровень меньше", () => {
    const { url, options } = basemap("abc+def/123");
    expect(url).toBe(
      "https://static-map-tiles-api.arcgis.com/arcgis/rest/services/static-basemap-tiles-service/v1/arcgis/light-gray/static/tile/{z}/{y}/{x}?token=abc%2Bdef%2F123",
    );
    expect(options).toMatchObject({ tileSize: 512, zoomOffset: -1 });
    expect(options.attribution).toContain("Esri");
    expect(options.attribution).toContain("OpenStreetMap");
  });

  it("без ключа — OpenStreetMap в сером", () => {
    for (const key of [undefined, ""]) {
      const { url, options } = basemap(key);
      expect(url).toBe("https://tile.openstreetmap.org/{z}/{x}/{y}.png");
      expect(options.className).toContain("grayscale");
      expect(options.attribution).toContain("OpenStreetMap");
    }
  });
});
