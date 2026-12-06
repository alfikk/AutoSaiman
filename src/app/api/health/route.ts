import { connection } from "next/server";

/** Health-check для мониторинга и балансировщика: GET /api/health */
export async function GET() {
  // Отвечаем на каждый запрос, а не отдаём пререндеренный при сборке ответ.
  await connection();

  return Response.json({ status: "ok", timestamp: new Date().toISOString() });
}
