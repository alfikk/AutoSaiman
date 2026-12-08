"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef } from "react";

import { eventFromElement, track } from "@/lib/analytics";

type AnalyticsProps = {
  /** Номер счётчика Яндекс Метрики. */
  ymId?: string;
  /** Идентификатор потока GA4: G-XXXXXXX. */
  gaId?: string;
};

/**
 * Яндекс Метрика и GA4 (ТЗ, раздел 9). Скрипты грузятся после того, как
 * страница стала интерактивной, и только если заданы ID счётчиков.
 * Клики по ссылкам с `data-track` превращаются в события одним обработчиком
 * на документе — компонентам не нужно знать об аналитике.
 */
export function Analytics({ ymId, gaId }: AnalyticsProps) {
  const enabled = Boolean(ymId || gaId);
  const pathname = usePathname();
  const firstPage = useRef(true);

  useEffect(() => {
    if (!enabled) return;
    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest<HTMLElement>(
        "[data-track]",
      );
      const tracked = target ? eventFromElement(target) : null;
      if (tracked) track(...tracked);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, [enabled]);

  // Переходы внутри сайта без перезагрузки — отдельный просмотр в Метрике
  useEffect(() => {
    if (firstPage.current) {
      firstPage.current = false;
      return;
    }
    if (ymId) window.ym?.(Number(ymId), "hit", window.location.href);
  }, [pathname, ymId]);

  return (
    <>
      {ymId ? (
        <Script id="yandex-metrika" strategy="afterInteractive">
          {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");
ym(${Number(ymId)},"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:false});`}
        </Script>
      ) : null}
      {gaId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config",${JSON.stringify(gaId)});`}
          </Script>
        </>
      ) : null}
    </>
  );
}
