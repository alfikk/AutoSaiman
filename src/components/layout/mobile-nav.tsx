"use client";

import Link from "next/link";
import { useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import type { LinkItem } from "@/types/common";

export function MobileNav({ items }: { items: LinkItem[] }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Закрыть меню" : "Открыть меню"}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex size-10 items-center justify-center rounded-lg text-neutral-700 hover:bg-neutral-100"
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
          className="absolute inset-x-0 top-full border-b border-neutral-200 bg-white shadow-lg"
        >
          <ul className="flex flex-col px-4 py-2">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="block py-3 text-base font-medium text-neutral-800"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="border-t border-neutral-200 p-4">
            <Link
              href="/#contacts"
              onClick={close}
              className={buttonVariants({ className: "w-full" })}
            >
              Оставить заявку
            </Link>
          </div>
        </nav>
      ) : null}
    </div>
  );
}
