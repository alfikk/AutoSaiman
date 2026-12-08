import "server-only";

import { serverEnv } from "./env";

/*
 * Bot API Telegram без библиотек: два метода — сообщение и альбом фото.
 * Токен бота не попадает ни в логи, ни в тексты ошибок.
 */

type TelegramConfig = { token: string; chatId: string };

export function telegramConfig(): TelegramConfig | null {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chatId } = serverEnv;
  return token && chatId ? { token, chatId } : null;
}

async function callBotApi(
  { token }: TelegramConfig,
  method: string,
  payload: Record<string, unknown>,
) {
  const response = await fetch(
    `https://api.telegram.org/bot${token}/${method}`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    },
  );
  const result = (await response.json().catch(() => null)) as {
    ok?: boolean;
    description?: string;
  } | null;
  if (!response.ok || !result?.ok) {
    throw new Error(
      `Telegram ${method}: ${result?.description ?? `HTTP ${response.status}`}`,
    );
  }
}

/** Сообщение в чат менеджеров. Текст — HTML в разметке Telegram. */
export async function sendTelegramMessage(
  config: TelegramConfig,
  html: string,
) {
  await callBotApi(config, "sendMessage", {
    chat_id: config.chatId,
    text: html,
    parse_mode: "HTML",
    link_preview_options: { is_disabled: true },
  });
}

/** Фото по ссылкам: одно — отдельным сообщением, несколько — альбомом (до 10). */
export async function sendTelegramPhotos(
  config: TelegramConfig,
  urls: string[],
  caption: string,
) {
  if (urls.length === 0) return;
  if (urls.length === 1) {
    await callBotApi(config, "sendPhoto", {
      chat_id: config.chatId,
      photo: urls[0],
      caption,
    });
    return;
  }
  await callBotApi(config, "sendMediaGroup", {
    chat_id: config.chatId,
    media: urls.slice(0, 10).map((url, index) => ({
      type: "photo",
      media: url,
      ...(index === 0 ? { caption } : {}),
    })),
  });
}
