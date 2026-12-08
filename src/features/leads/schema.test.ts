import { describe, expect, it } from "vitest";

import { leadSchema, leadTexts, normalizePhone, normalizeVin } from "./schema";

const required = {
  name: "Айдар",
  phone: "+7 (708) 974-04-84",
  city: "Алматы",
  consent: "on",
};

const photo = (name: string) =>
  `https://abc123store.public.blob.vercel-storage.com/leads/${name}-Xy12Ab.jpg`;

function errorsOf(input: Record<string, unknown>) {
  const result = leadSchema.safeParse(input);
  return result.success
    ? {}
    : Object.fromEntries(
        result.error.issues.map((issue) => [
          issue.path.join("."),
          issue.message,
        ]),
      );
}

describe("normalizePhone", () => {
  it.each([
    ["+7 (708) 974-04-84", "+77089740484"],
    ["8 708 974 04 84", "+77089740484"],
    ["7089740484", "+77089740484"],
    ["77089740484", "+77089740484"],
  ])("%s → %s", (input, expected) => {
    expect(normalizePhone(input)).toBe(expected);
  });

  it.each(["123", "+1 202 555 0143", "8 708 974 04 84 5"])(
    "отклоняет «%s»",
    (input) => {
      expect(normalizePhone(input)).toBeNull();
    },
  );
});

describe("leadSchema", () => {
  it("принимает минимальную заявку: имя, телефон, город, согласие", () => {
    const lead = leadSchema.parse({
      ...required,
      brand: "",
      vin: "",
      page: "/",
    });
    expect(lead).toMatchObject({
      name: "Айдар",
      phone: "+77089740484",
      city: "Алматы",
      consent: true,
      brand: undefined,
      vin: undefined,
      page: "/",
      photos: [],
    });
  });

  it("без имени, телефона, города и согласия — ошибки на русском", () => {
    expect(errorsOf({})).toEqual({
      name: "Напишите, как к вам обращаться",
      phone: "Укажите телефон",
      city: "Укажите город — от него зависит доставка",
      consent: "Отметьте согласие на обработку персональных данных",
    });
  });

  it("согласие из API — true, из формы — «on»; другое не подходит", () => {
    expect(leadSchema.safeParse({ ...required, consent: true }).success).toBe(
      true,
    );
    expect(errorsOf({ ...required, consent: "false" })).toHaveProperty(
      "consent",
    );
  });

  it("VIN приводит к заглавным и убирает пробелы и дефисы", () => {
    const lead = leadSchema.parse({ ...required, vin: "jtm hv05j-004000000" });
    expect(lead.vin).toBe("JTMHV05J004000000");
    expect(normalizeVin(" wvw zzz ")).toBe("WVWZZZ");
  });

  it.each([
    ["16 символов", "JTMHV05J00400000"],
    ["буква O", "JTMHV05JO04000000"],
    ["буква I", "JTMHV05JI04000000"],
    ["буква Q", "JTMHV05JQ04000000"],
    ["кириллица", "JTMHV05J00400000Ж"],
  ])("VIN с ошибкой (%s) — текст из ТЗ", (_case, vin) => {
    expect(errorsOf({ ...required, vin })).toEqual({ vin: leadTexts.vinError });
  });

  it("год — четыре цифры", () => {
    expect(errorsOf({ ...required, year: "18" })).toHaveProperty("year");
    expect(leadSchema.parse({ ...required, year: "2018" }).year).toBe("2018");
  });

  it("фото — только из хранилища сайта и не больше пяти", () => {
    expect(
      leadSchema.parse({ ...required, photos: [photo("a"), photo("b")] })
        .photos,
    ).toHaveLength(2);
    expect(
      errorsOf({ ...required, photos: ["https://example.com/leads/a.jpg"] }),
    ).toEqual({ "photos.0": "Фото не из хранилища сайта" });
    expect(
      errorsOf({
        ...required,
        photos: ["a", "b", "c", "d", "e", "f"].map(photo),
      }),
    ).toEqual({ photos: "Не больше 5 фото" });
  });
});
