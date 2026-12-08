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
 */
export function YouTubePlayer({ videoId, title }: YouTubePlayerProps) {
  const [playing, setPlaying] = useState(false);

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
          className="group absolute inset-0 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
        >
          <Image
            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            alt=""
            fill
            sizes="(min-width: 1024px) 896px, 100vw"
            className="object-cover opacity-80 transition-opacity group-hover:opacity-100"
          />
          <span className="absolute top-1/2 left-1/2 flex size-18 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white shadow-lg transition-transform group-hover:scale-105 motion-reduce:transition-none">
            <PlayIcon className="ml-1 size-8" />
          </span>
          <span className="sr-only">Смотреть видео: {title}</span>
        </button>
      )}
    </div>
  );
}
