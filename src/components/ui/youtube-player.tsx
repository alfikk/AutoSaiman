"use client";

import Image from "next/image";
import { useState } from "react";

import { PlayIcon } from "./icons";

type YouTubePlayerProps = {
  /** ID ролика: 11 символов из `youtube.com/watch?v=…`. */
  videoId: string;
  /** Название ролика: подпись кнопки и заголовок плеера для экранных дикторов. */
  title: string;
};

/**
 * Плеер YouTube, который загружается по клику. До клика на странице только
 * обложка с i.ytimg.com — скрипты YouTube не тормозят первую загрузку.
 * Плеер — с youtube-nocookie.com: до запуска ролик не ставит cookies.
 * Вид по вёрстке: 16:9, затемнение обложки 35 %, красная кнопка 84 px
 * (на телефоне 62 px).
 */
export function YouTubePlayer({ videoId, title }: YouTubePlayerProps) {
  const [playing, setPlaying] = useState(false);
  // Обложка 1280×720 есть не у всех роликов; без неё берём 480×360
  const [poster, setPoster] = useState<"maxresdefault" | "hqdefault">(
    "maxresdefault",
  );

  return (
    <div className="relative aspect-video overflow-hidden rounded-card bg-ink">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
        >
          <Image
            key={poster}
            src={`https://i.ytimg.com/vi/${videoId}/${poster}.jpg`}
            alt=""
            fill
            sizes="(min-width: 1440px) 1312px, 100vw"
            onError={() => setPoster("hqdefault")}
            className="object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-black/35 transition-colors duration-200 group-hover:bg-black/20 motion-reduce:transition-none"
          />
          <span className="absolute top-1/2 left-1/2 flex size-15.5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white shadow-[0_10px_36px_rgb(0_0_0/0.45)] transition duration-200 group-hover:scale-107 group-hover:bg-brand-hover motion-reduce:transition-none md:size-21">
            <PlayIcon className="ml-1 size-5.5 md:size-7.5" />
          </span>
          <span className="sr-only">Смотреть видео: {title}</span>
        </button>
      )}
    </div>
  );
}
