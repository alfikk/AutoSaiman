import Link from "next/link";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

// TODO: заменить на SVG-логотип из public/
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — на главную`}
      className={cn(
        "flex items-center gap-2 text-lg font-bold tracking-tight",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="flex size-8 items-center justify-center rounded-lg bg-brand-500 text-sm font-black text-white"
      >
        AS
      </span>
      <span>
        Auto <span className="text-brand-500">Saiman</span>
      </span>
    </Link>
  );
}
