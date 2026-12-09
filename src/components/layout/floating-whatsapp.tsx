"use client";

import { useEffect, useState } from "react";

import { WhatsAppIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

const LABEL = "Написать в WhatsApp";
const LABEL_SECONDS = 4;

/**
 * Плавающая кнопка WhatsApp справа внизу на всех страницах (ТЗ, раздел 9).
 * На компьютере подпись видна первые 4 секунды и сворачивается в значок,
 * на телефоне — только значок. На компьютере ссылка открывает WhatsApp Web,
 * на телефоне — приложение.
 */
export function FloatingWhatsApp({ href }: { href: string }) {
  const [expanded, setExpanded] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(
      () => setExpanded(false),
      LABEL_SECONDS * 1000,
    );
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={LABEL}
      data-track="whatsapp"
      data-track-block="floating"
      className={cn(
        "fixed right-4 bottom-4 z-50 flex h-14 min-w-14 items-center justify-center rounded-full bg-whatsapp px-3.5 text-whatsapp-ink shadow-lg transition-all duration-300 hover:bg-whatsapp-hover motion-reduce:transition-none md:right-6 md:bottom-6",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
        expanded && "md:gap-3 md:px-5",
      )}
    >
      {/* Белый значок, как у самого WhatsApp; подпись рядом остаётся тёмной ради контраста */}
      <WhatsAppIcon className="size-7 shrink-0 text-white" />
      <span
        aria-hidden="true"
        className={cn(
          "hidden overflow-hidden font-semibold whitespace-nowrap transition-all duration-300 motion-reduce:transition-none md:block",
          expanded ? "max-w-52 opacity-100" : "max-w-0 opacity-0",
        )}
      >
        {LABEL}
      </span>
    </a>
  );
}
