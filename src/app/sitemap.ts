import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { privacyContent } from "@/content/privacy";

/**
 * Статические страницы. Динамические (каталог, статьи) — добавлять сюда из БД.
 * Политика попадает в sitemap, когда юрист утвердит текст (draft: false).
 */
const staticRoutes = ["/", ...(privacyContent.draft ? [] : ["/privacy"])];

export default function sitemap(): MetadataRoute.Sitemap {
  return staticRoutes.map((route) => ({
    url: new URL(route, siteConfig.url).toString(),
    changeFrequency: "weekly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
