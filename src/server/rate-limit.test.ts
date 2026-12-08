import { afterEach, describe, expect, it, vi } from "vitest";

import { allow, clientIp } from "./rate-limit";

afterEach(() => vi.useRealTimers());

describe("allow", () => {
  it("пускает limit запросов за окно, потом снова после окна", () => {
    vi.useFakeTimers();
    expect(allow("test:a", 2, 1000)).toBe(true);
    expect(allow("test:a", 2, 1000)).toBe(true);
    expect(allow("test:a", 2, 1000)).toBe(false);
    vi.advanceTimersByTime(1001);
    expect(allow("test:a", 2, 1000)).toBe(true);
  });
});

describe("clientIp", () => {
  it("первый адрес из x-forwarded-for", () => {
    expect(
      clientIp(new Headers({ "x-forwarded-for": "1.2.3.4, 10.0.0.1" })),
    ).toBe("1.2.3.4");
    expect(clientIp(new Headers({ "x-real-ip": "5.6.7.8" }))).toBe("5.6.7.8");
    expect(clientIp(new Headers())).toBe("unknown");
  });
});
