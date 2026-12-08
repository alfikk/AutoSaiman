import { beforeEach, describe, expect, it, vi } from "vitest";

import type { LeadData } from "./schema";

const env = vi.hoisted(() => ({ production: false }));
const telegram = vi.hoisted(() => ({
  telegramConfig: vi.fn(),
  sendTelegramMessage: vi.fn(),
  sendTelegramPhotos: vi.fn(),
}));
const sheets = vi.hoisted(() => ({
  sheetsConfig: vi.fn(),
  appendSheetRow: vi.fn(),
}));

vi.mock("@/server/env", () => ({
  serverEnv: {},
  get isProduction() {
    return env.production;
  },
}));
vi.mock("@/server/telegram", () => telegram);
vi.mock("@/server/google-sheets", () => sheets);

const { createLead } = await import("./service");

const data: LeadData = {
  name: "Айдар",
  phone: "+77089740484",
  city: "Алматы",
  consent: true,
  photos: [],
  brand: undefined,
  model: undefined,
  year: undefined,
  vin: undefined,
  part: undefined,
  description: undefined,
  page: "/",
};

beforeEach(() => {
  vi.resetAllMocks();
  env.production = false;
  vi.spyOn(console, "info").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
});

function enableTelegram() {
  telegram.telegramConfig.mockReturnValue({ token: "t", chatId: "1" });
  telegram.sendTelegramPhotos.mockResolvedValue(undefined);
}

function enableSheets() {
  sheets.sheetsConfig.mockReturnValue({ sheetId: "s" });
}

describe("createLead", () => {
  it("без каналов локально — заявка в логе, без ошибки", async () => {
    await expect(createLead(data)).resolves.toMatchObject({ name: "Айдар" });
  });

  it("без каналов в продакшене — ошибка, заявка не теряется молча", async () => {
    env.production = true;
    await expect(createLead(data)).rejects.toThrow("Не настроен");
  });

  it("принята, если дошла хотя бы до одного канала", async () => {
    enableTelegram();
    enableSheets();
    telegram.sendTelegramMessage.mockRejectedValue(new Error("Telegram упал"));
    sheets.appendSheetRow.mockResolvedValue(undefined);

    await expect(createLead(data)).resolves.toBeDefined();
    expect(sheets.appendSheetRow).toHaveBeenCalledOnce();
    expect(sheets.appendSheetRow.mock.calls[0][1]).toContain(
      "+7 708 974 04 84",
    );
  });

  it("ошибка, если не дошла никуда", async () => {
    enableTelegram();
    enableSheets();
    telegram.sendTelegramMessage.mockRejectedValue(new Error("нет сети"));
    sheets.appendSheetRow.mockRejectedValue(new Error("нет доступа"));

    await expect(createLead(data)).rejects.toThrow("не доставлена");
  });

  it("сбой альбома фото не отменяет заявку в Telegram", async () => {
    enableTelegram();
    telegram.sendTelegramMessage.mockResolvedValue(undefined);
    telegram.sendTelegramPhotos.mockRejectedValue(
      new Error("фото не скачались"),
    );

    await expect(
      createLead({ ...data, photos: ["https://x/leads/a.jpg"] }),
    ).resolves.toBeDefined();
    expect(telegram.sendTelegramPhotos).toHaveBeenCalledOnce();
  });
});
