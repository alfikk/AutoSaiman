/**
 * Сжатие фото в браузере перед загрузкой: длинная сторона до 1600 px,
 * JPEG 82 %. Снимок с телефона на 5–10 МБ становится примерно 300–600 КБ —
 * так пять фото укладываются в лимиты и быстро грузятся по мобильной сети.
 */
const MAX_SIDE = 1600;
const QUALITY = 0.82;

export async function compressImage(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas недоступен");
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Не удалось сжать"))),
      "image/jpeg",
      QUALITY,
    );
  });
}
