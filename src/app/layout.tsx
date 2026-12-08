import type { Metadata, Viewport } from "next";

import { Analytics } from "@/components/analytics/analytics";
import { siteConfig } from "@/config/site";
import { env } from "@/lib/env";

import { fontVariables } from "./fonts";
import "./globals.css";

/**
 * Метаданные по ТЗ (раздел 9): title до 60 символов, description до 160 —
 * оба из site.json. Картинка для превью в мессенджерах — файл
 * `opengraph-image.jpg` рядом (1200×630), её подпись — `opengraph-image.alt.txt`.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

/** Корневой layout: только <html>/<body>, шрифты и глобальные стили. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${fontVariables} h-full antialiased motion-safe:scroll-smooth`}
    >
      <body className="flex min-h-full flex-col bg-white font-sans text-ink">
        {children}
        <Analytics ymId={env.NEXT_PUBLIC_YM_ID} gaId={env.NEXT_PUBLIC_GA_ID} />
      </body>
    </html>
  );
}
