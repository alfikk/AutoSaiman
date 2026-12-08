import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";

import { serverEnv } from "@/server/env";
import { allow, clientIp } from "@/server/rate-limit";

/**
 * POST /api/leads/photos — выдаёт браузеру одноразовый токен на загрузку
 * фото прямо в Vercel Blob. Сервер сайта файлов не принимает: только
 * проверяет имя, тип, размер и частоту. Фото удаляются сами через
 * LEAD_PHOTOS_TTL_DAYS дней (ttlDays хранилища).
 */
export async function POST(request: Request) {
  const token = serverEnv.BLOB_READ_WRITE_TOKEN;
  if (!token) {
    return Response.json({ error: "Загрузка фото выключена" }, { status: 404 });
  }

  const body = (await request
    .json()
    .catch(() => null)) as HandleUploadBody | null;
  if (!body) return Response.json({ error: "Пустой запрос" }, { status: 400 });

  try {
    const result = await handleUpload({
      body,
      request,
      token,
      onBeforeGenerateToken: async (pathname) => {
        if (!/^leads\/[\w-]+\.jpg$/.test(pathname)) {
          throw new Error("Неверное имя файла");
        }
        if (!allow(`photo:${clientIp(request.headers)}`, 20, 10 * 60_000)) {
          throw new Error("Слишком много фото подряд");
        }
        return {
          allowedContentTypes: ["image/jpeg"],
          maximumSizeInBytes: 4 * 1024 * 1024,
          addRandomSuffix: true,
          ttlDays: serverEnv.LEAD_PHOTOS_TTL_DAYS,
          validUntil: Date.now() + 10 * 60_000,
        };
      },
    });
    return Response.json(result);
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Ошибка загрузки" },
      { status: 400 },
    );
  }
}
