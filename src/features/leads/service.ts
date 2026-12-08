import "server-only";

import { isProduction } from "@/server/env";
import { appendSheetRow, sheetsConfig } from "@/server/google-sheets";
import {
  sendTelegramMessage,
  sendTelegramPhotos,
  telegramConfig,
} from "@/server/telegram";

import { formatLeadMessage, leadSheetRow, shortId, type Lead } from "./format";
import type { LeadData } from "./schema";

export type { Lead };

type Channel = { name: string; send: (lead: Lead) => Promise<void> };

/** Каналы доставки, для которых заданы переменные окружения. */
function channels(): Channel[] {
  const result: Channel[] = [];

  const telegram = telegramConfig();
  if (telegram) {
    result.push({
      name: "telegram",
      send: async (lead) => {
        await sendTelegramMessage(telegram, formatLeadMessage(lead));
        // Заявка уже в чате; если альбом не ушёл, ссылки на фото есть в таблице
        await sendTelegramPhotos(
          telegram,
          lead.photos,
          `Фото к заявке № ${shortId(lead.id)}`,
        ).catch((error: unknown) =>
          console.error("[leads] фото не ушли в Telegram", {
            id: lead.id,
            reason: String(error),
          }),
        );
      },
    });
  }

  const sheets = sheetsConfig();
  if (sheets) {
    result.push({
      name: "google-sheets",
      send: (lead) => appendSheetRow(sheets, leadSheetRow(lead)),
    });
  }

  return result;
}

/**
 * Бизнес-логика заявок — единая точка для Server Action и REST API.
 * Заявка уходит во все настроенные каналы параллельно и считается
 * принятой, если дошла хотя бы до одного. Если не дошла никуда — ошибка,
 * и клиент видит кнопку WhatsApp. Персональные данные в лог не пишутся.
 */
export async function createLead(input: LeadData): Promise<Lead> {
  const lead: Lead = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date(),
  };

  const active = channels();
  if (active.length === 0) {
    // Локально и на превью без ключей заявка остаётся в логе;
    // в продакшене без канала доставки её нельзя «принять» молча.
    if (isProduction) {
      throw new Error("Не настроен ни один канал доставки заявок");
    }
    console.info("[leads] заявка без канала доставки", { id: lead.id });
    return lead;
  }

  const results = await Promise.allSettled(
    active.map((channel) => channel.send(lead)),
  );
  const failed = results.flatMap((result, index) =>
    result.status === "rejected"
      ? [{ channel: active[index].name, reason: String(result.reason) }]
      : [],
  );

  if (failed.length > 0) {
    console.error("[leads] канал не принял заявку", { id: lead.id, failed });
  }
  if (failed.length === active.length) {
    throw new Error(`Заявка ${shortId(lead.id)} не доставлена ни в один канал`);
  }

  console.info("[leads] заявка доставлена", {
    id: lead.id,
    channels: active.length - failed.length,
  });
  return lead;
}
