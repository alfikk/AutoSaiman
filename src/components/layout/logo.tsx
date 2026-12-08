import Image from "next/image";
import Link from "next/link";

import logoOnDark from "@/assets/brand/logo-on-dark.svg";
import logo from "@/assets/brand/logo.svg";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const sources = {
  /** Графитовая надпись — для светлого фона. */
  default: logo,
  /** Серебристая надпись — для тёмного фона. */
  inverse: logoOnDark,
} as const;

type LogoProps = {
  tone?: keyof typeof sources;
  className?: string;
};

/**
 * Логотип со ссылкой на главную. SVG от заказчика, вариант без подписи.
 * Next.js отдаёт SVG как есть, без оптимизации: он и так резкий на любом экране.
 * Высота по макету: 44 px на десктопе, 32 px на телефоне.
 */
export function Logo({ tone = "default", className }: LogoProps) {
  return (
    <Link href="/" className={cn("block shrink-0", className)}>
      <Image
        src={sources[tone]}
        alt={`${siteConfig.name} — на главную`}
        loading={tone === "default" ? "eager" : "lazy"}
        className="h-8 w-auto md:h-11"
      />
    </Link>
  );
}
