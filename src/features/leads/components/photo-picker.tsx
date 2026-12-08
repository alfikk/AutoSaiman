"use client";

import { upload } from "@vercel/blob/client";
import { useEffect, useId, useRef, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { CloseIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

import { compressImage } from "../compress-image";
import { MAX_PHOTOS, PHOTOS_FIELD } from "../schema";

const MAX_FILE_BYTES = 10 * 1024 * 1024;

type Photo = {
  key: string;
  preview: string;
  status: "uploading" | "done" | "error";
  url?: string;
};

type PhotoPickerProps = {
  /** Пока фото грузятся, форму отправлять рано. */
  onBusyChange: (busy: boolean) => void;
};

/**
 * Фото к заявке (ТЗ, раздел 9): до 5 файлов по 10 МБ. Каждое фото сжимается
 * в браузере и уходит прямо в Vercel Blob, минуя сервер сайта (у функций
 * Vercel лимит запроса 4,5 МБ). В форму попадают только ссылки.
 */
export function PhotoPicker({ onBusyChange }: PhotoPickerProps) {
  const inputId = useId();
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [error, setError] = useState<string | null>(null);
  const previews = useRef<string[]>([]);

  const busy = photos.some((photo) => photo.status === "uploading");
  useEffect(() => onBusyChange(busy), [busy, onBusyChange]);

  // Освобождаем превью, когда форма исчезает со страницы
  useEffect(
    () => () => previews.current.forEach((url) => URL.revokeObjectURL(url)),
    [],
  );

  function update(key: string, patch: Partial<Photo>) {
    setPhotos((current) =>
      current.map((photo) =>
        photo.key === key ? { ...photo, ...patch } : photo,
      ),
    );
  }

  async function uploadOne(key: string, file: File) {
    try {
      const compressed = await compressImage(file);
      const blob = await upload(`leads/${key}.jpg`, compressed, {
        access: "public",
        handleUploadUrl: "/api/leads/photos",
        contentType: "image/jpeg",
      });
      update(key, { status: "done", url: blob.url });
    } catch (uploadError) {
      console.error("[leads] фото не загрузилось", uploadError);
      update(key, { status: "error" });
      setError("Не получилось загрузить фото. Попробуйте JPG или PNG.");
    }
  }

  function handleFiles(files: FileList | null) {
    if (!files) return;
    setError(null);

    const free = MAX_PHOTOS - photos.length;
    const selected = Array.from(files);
    if (selected.length > free) {
      setError(`Можно приложить до ${MAX_PHOTOS} фото.`);
    }

    const accepted = selected.slice(0, Math.max(0, free)).filter((file) => {
      if (file.size > MAX_FILE_BYTES) {
        setError("Файл больше 10 МБ — выберите другое фото.");
        return false;
      }
      return file.type.startsWith("image/");
    });

    const added = accepted.map((file) => {
      const preview = URL.createObjectURL(file);
      previews.current.push(preview);
      const photo: Photo = {
        key: crypto.randomUUID(),
        preview,
        status: "uploading",
      };
      return { photo, file };
    });

    setPhotos((current) => [...current, ...added.map(({ photo }) => photo)]);
    added.forEach(({ photo, file }) => void uploadOne(photo.key, file));
  }

  function remove(key: string) {
    setPhotos((current) => current.filter((photo) => photo.key !== key));
  }

  return (
    <div className="grid gap-2 sm:col-span-2">
      <p className="text-sm font-medium text-ink">
        Фото детали или повреждения
        <span className="font-normal text-muted"> — необязательно</span>
      </p>

      {photos.length > 0 ? (
        <ul className="flex flex-wrap gap-3">
          {photos.map((photo, index) => (
            <li key={photo.key} className="relative size-20">
              {/* eslint-disable-next-line @next/next/no-img-element -- превью из памяти браузера (blob:), next/image для него не нужен */}
              <img
                src={photo.preview}
                alt={`Фото ${index + 1}`}
                className={cn(
                  "size-full rounded-btn object-cover ring-1 ring-line",
                  photo.status === "uploading" &&
                    "animate-pulse opacity-60 motion-reduce:animate-none",
                  photo.status === "error" && "opacity-40 ring-2 ring-brand",
                )}
              />
              <button
                type="button"
                onClick={() => remove(photo.key)}
                className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-ink text-white focus-visible:outline-2 focus-visible:outline-brand"
              >
                <CloseIcon className="size-3.5" />
                <span className="sr-only">Убрать фото {index + 1}</span>
              </button>
              {photo.status === "done" && photo.url ? (
                <input type="hidden" name={PHOTOS_FIELD} value={photo.url} />
              ) : null}
            </li>
          ))}
        </ul>
      ) : null}

      {photos.length < MAX_PHOTOS ? (
        <div>
          <input
            id={inputId}
            type="file"
            accept="image/*"
            multiple
            className="peer sr-only"
            aria-describedby={`${inputId}-hint`}
            onChange={(event) => {
              handleFiles(event.target.files);
              event.target.value = "";
            }}
          />
          <label
            htmlFor={inputId}
            className={buttonVariants({
              variant: "outline",
              size: "sm",
              className:
                "cursor-pointer peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand",
            })}
          >
            Добавить фото
          </label>
        </div>
      ) : null}

      <p id={`${inputId}-hint`} className="text-sm text-muted">
        До {MAX_PHOTOS} файлов, каждый до 10 МБ.
        {busy ? " Загружаем…" : null}
      </p>
      {error ? (
        <p role="alert" className="text-sm text-brand">
          {error}
        </p>
      ) : null}
    </div>
  );
}
