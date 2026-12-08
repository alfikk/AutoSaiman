import { describe, expect, it } from "vitest";

import { formatPhoneInput } from "./phone-mask";

/** Набор по одному символу, как в поле: каждый раз маска применяется к новому значению. */
function typeIn(keys: string, start = "") {
  let value = start;
  for (const key of keys) value = formatPhoneInput(value + key);
  return value;
}

describe("formatPhoneInput", () => {
  it("десять цифр подряд", () => {
    expect(typeIn("7089740484")).toBe("+7 (708) 974-04-84");
  });

  it("привычная восьмёрка в начале не становится цифрой номера", () => {
    expect(typeIn("87089740484")).toBe("+7 (708) 974-04-84");
  });

  it("набор после подставленного «+7 » при фокусе", () => {
    expect(typeIn("7089740484", "+7 ")).toBe("+7 (708) 974-04-84");
  });

  it.each([
    "+7 708 974 04 84",
    "8 (708) 974-04-84",
    "87089740484",
    "+77089740484",
  ])("вставка «%s»", (pasted) => {
    expect(formatPhoneInput(pasted)).toBe("+7 (708) 974-04-84");
  });

  it("лишние цифры отбрасываются", () => {
    expect(typeIn("70897404849999")).toBe("+7 (708) 974-04-84");
  });

  it("стирание назад не застревает на скобке", () => {
    expect(formatPhoneInput("+7 (708) ")).toBe("+7 (708");
    expect(formatPhoneInput("+7 (70")).toBe("+7 (70");
    expect(formatPhoneInput("")).toBe("");
  });
});
