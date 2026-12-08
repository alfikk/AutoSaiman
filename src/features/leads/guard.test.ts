import { beforeEach, describe, expect, it, vi } from "vitest";

const turnstile = vi.hoisted(() => ({ verifyTurnstile: vi.fn() }));

vi.mock("@/server/env", () => ({ serverEnv: { LEADS_RATE_LIMIT: 2 } }));
vi.mock("@/server/turnstile", () => turnstile);

const { guardLead } = await import("./guard");

beforeEach(() => {
  turnstile.verifyTurnstile.mockReset().mockResolvedValue(true);
});

describe("guardLead", () => {
  it("заполненная ловушка — спам, капча даже не проверяется", async () => {
    await expect(
      guardLead({ honeypot: "http://spam", ip: "10.0.0.1" }),
    ).resolves.toBe("spam");
    expect(turnstile.verifyTurnstile).not.toHaveBeenCalled();
  });

  it("сверх лимита с одного адреса — rate-limit", async () => {
    const ip = "10.0.0.2";
    await expect(guardLead({ ip })).resolves.toBe("ok");
    await expect(guardLead({ ip })).resolves.toBe("ok");
    await expect(guardLead({ ip })).resolves.toBe("rate-limit");
    await expect(guardLead({ ip: "10.0.0.3" })).resolves.toBe("ok");
  });

  it("непройденная капча — captcha", async () => {
    turnstile.verifyTurnstile.mockResolvedValue(false);
    await expect(
      guardLead({ ip: "10.0.0.4", turnstileToken: "bad" }),
    ).resolves.toBe("captcha");
    expect(turnstile.verifyTurnstile).toHaveBeenCalledWith("bad", "10.0.0.4");
  });
});
