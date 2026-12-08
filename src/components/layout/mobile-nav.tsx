"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import type { LinkItem } from "@/types/common";

type MobileNavProps = {
  items: LinkItem[];
  /** Кнопка под пунктами меню: «Подобрать по VIN». */
  cta: LinkItem;
};

/** Бургер-меню ниже 1024 px. Закрывается по пункту меню и по Esc. */
export function MobileNav({ items, cta }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      // Меню исчезает вместе с фокусом внутри — возвращаем его на кнопку
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Закрыть меню" : "Открыть меню"}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex size-10 items-center justify-center rounded-btn text-ink hover:bg-surface focus-visible:outline-2 focus-visible:outline-brand"
      >
        {open ? (
          <CloseIcon className="size-6" />
        ) : (
          <MenuIcon className="size-6" />
        )}
      </button>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Мобильная навигация"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-white shadow-lg"
        >
          <ul className="flex flex-col px-4 py-2">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="block py-3 text-base font-medium text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="border-t border-line p-4">
            <Link
              href={cta.href}
              onClick={close}
              className={buttonVariants({ className: "w-full" })}
            >
              {cta.label}
            </Link>
          </div>
        </nav>
      ) : null}
    </div>
  );
}
