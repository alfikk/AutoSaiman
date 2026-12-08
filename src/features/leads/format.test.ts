import { describe, expect, it } from "vitest";

import {
  describeCar,
  formatLeadMessage,
  leadSheetHeader,
  leadSheetRow,
  shortId,
  type Lead,
} from "./format";

const lead: Lead = {
  id: "0f1e2d3c-4b5a-4968-8776-655443322110",
  createdAt: new Date("2026-12-08T12:30:00Z"),
  name: "Айдар <b>",
  phone: "+77089740484",
  city: "Алматы",
  consent: true,
  brand: "Toyota",
  model: "Camry",
  year: "2018",
  vin: undefined,
  part: "Бампер",
  description: undefined,
  page: "/",
  photos: [],
};

describe("formatLeadMessage", () => {
  const message = formatLeadMessage(lead);

  it("номер заявки, телефон и ссылка на чат с клиентом", () => {
    expect(shortId(lead.id)).toBe("0F1E2D");
    expect(message).toContain("Заявка с сайта № 0F1E2D");
    expect(message).toContain("Телефон: +7 708 974 04 84");
    expect(message).toContain('href="https://wa.me/77089740484"');
  });

  it("экранирует HTML из полей клиента", () => {
    expect(message).toContain("Имя: Айдар &lt;b&gt;");
    expect(message).not.toContain("Айдар <b>");
  });

  it("собирает автомобиль и пропускает пустые поля", () => {
    expect(message).toContain("Автомобиль: Toyota Camry, 2018");
    expect(message).not.toContain("VIN:");
    expect(message).not.toContain("Описание:");
    expect(message).not.toContain("Фото:");
  });

  it("сообщает о фото", () => {
    const withPhotos = formatLeadMessage({ ...lead, photos: ["a", "b"] });
    expect(withPhotos).toContain("Фото: 2 — альбомом ниже");
  });
});

describe("describeCar", () => {
  it("только год или ничего", () => {
    expect(describeCar({ ...lead, brand: undefined, model: undefined })).toBe(
      "2018",
    );
    expect(
      describeCar({
        ...lead,
        brand: undefined,
        model: undefined,
        year: undefined,
      }),
    ).toBeUndefined();
  });
});

describe("leadSheetRow", () => {
  const row = leadSheetRow({ ...lead, photos: ["https://a", "https://b"] });

  it("столбцы совпадают с заголовками листа", () => {
    expect(row).toHaveLength(leadSheetHeader.length);
  });

  it("дата по Алматы (UTC+5), телефон текстом, статус «Новая»", () => {
    expect(row[0]).toBe("08.12.2026, 17:30");
    expect(row[3]).toBe("+7 708 974 04 84");
    expect(row.at(-1)).toBe("Новая");
  });

  it("ссылки на фото — в одной ячейке, по строке на фото", () => {
    expect(row[leadSheetHeader.indexOf("Фото")]).toBe("https://a\nhttps://b");
  });
});
