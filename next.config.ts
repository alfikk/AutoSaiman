import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Проверка ссылок в <Link href> на этапе компиляции — защищает от битых
  // ссылок, когда страниц станет много.
  typedRoutes: true,
  poweredByHeader: false,
  images: {
    // Обложки роликов YouTube для блока видео
    remotePatterns: [new URL("https://i.ytimg.com/vi/**")],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
