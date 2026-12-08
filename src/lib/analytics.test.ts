import { describe, expect, it } from "vitest";

import { eventFromElement } from "./analytics";

const element = (dataset: Record<string, string>) =>
  ({ dataset }) as unknown as HTMLElement;

describe("eventFromElement", () => {
  it.each([
    [
      { track: "whatsapp", trackBlock: "hero" },
      ["whatsapp_click", { block: "hero" }],
    ],
    [{ track: "call" }, ["call_click", {}]],
    [
      { track: "social", trackLabel: "instagram" },
      ["social_click", { network: "instagram" }],
    ],
    [
      { track: "brand", trackLabel: "Lexus" },
      ["brand_click", { brand: "Lexus" }],
    ],
    [{ track: "map" }, ["map_open", {}]],
  ])("%o → событие из ТЗ", (dataset, expected) => {
    expect(eventFromElement(element(dataset))).toEqual(expected);
  });

  it("без известной разметки — ничего", () => {
    expect(eventFromElement(element({ track: "other" }))).toBeNull();
    expect(eventFromElement(element({}))).toBeNull();
  });
});
