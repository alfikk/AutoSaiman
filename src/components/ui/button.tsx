import Link from "next/link";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

const variants = {
  /** Основное действие: «Подобрать», «Отправить заявку». */
  primary: "bg-brand text-white hover:bg-brand-hover",
  /** Второе действие на светлом фоне. */
  dark: "bg-ink text-white hover:bg-ink/85",
  outline: "border border-line bg-white text-ink hover:border-ink",
  /** Второе действие на тёмном фоне или фото. */
  outlineLight: "border border-white/40 text-white hover:bg-white/10",
  whatsapp: "bg-whatsapp text-white hover:bg-whatsapp-hover",
  /** Ссылки на 2ГИС: фирменный зелёный. */
  twogis: "bg-twogis text-white hover:bg-twogis-hover",
} as const;

const sizes = {
  /** 40 px — кнопки в карточках и первом экране, как в макете. */
  sm: "h-10 px-4 text-sm",
  /** 50 px — стандартная кнопка сайта. */
  md: "h-12.5 px-6 text-base",
} as const;

type ButtonStyleProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
};

/** Классы кнопки — для случаев, когда нужен не `<button>` и не `<Link>` (например, `<a href="https://wa.me/…">`). */
export function buttonVariants({
  variant = "primary",
  size = "md",
  className,
}: ButtonStyleProps = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-btn font-semibold whitespace-nowrap transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
    "disabled:pointer-events-none disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
}

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & ButtonStyleProps) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
}

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ComponentProps<typeof Link> & ButtonStyleProps) {
  return (
    <Link className={buttonVariants({ variant, size, className })} {...props} />
  );
}
