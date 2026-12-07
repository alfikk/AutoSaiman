import Image from "next/image";
import Link from "next/link";

import logoOnDark from "@/assets/brand/logo-on-dark.png";
import logo from "@/assets/brand/logo.png";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const sources = {
  default: logo,
  /** Для тёмного фона: чёрные части логотипа заменены белыми, красные — как есть. */
  inverse: logoOnDark,
} as const;

type LogoProps = {
  tone?: keyof typeof sources;
  className?: string;
};

/**
 * Логотип со ссылкой на главную. Пока это PNG из вёрстки (655×240);
 * когда заказчик пришлёт SVG, меняются только файлы в `src/assets/brand`.
 * Высота по макету: 44 px на десктопе, 32 px на телефоне.
 */
export function Logo({ tone = "default", className }: LogoProps) {
  return (
    <Link href="/" className={cn("block shrink-0", className)}>
      <Image
        src={sources[tone]}
        alt={`${siteConfig.name} — на главную`}
        sizes="120px"
        loading="eager"
        className="h-8 w-auto md:h-11"
      />
    </Link>
  );
}
