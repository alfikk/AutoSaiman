import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

/**
 * Статические страницы. Динамические (каталог, статьи) — добавлять сюда из БД.
 */
const staticRoutes = ["/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return staticRoutes.map((route) => ({
    url: new URL(route, siteConfig.url).toString(),
    changeFrequency: "weekly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
