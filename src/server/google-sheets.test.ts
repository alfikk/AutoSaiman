import { createVerify, generateKeyPairSync } from "node:crypto";

import { describe, expect, it } from "vitest";

import { signServiceAccountJwt } from "./google-sheets";

describe("signServiceAccountJwt", () => {
  const { privateKey, publicKey } = generateKeyPairSync("rsa", {
    modulusLength: 2048,
  });
  const email = "leads@autosaiman.iam.gserviceaccount.com";
  const jwt = signServiceAccountJwt(
    {
      email,
      privateKey: privateKey
        .export({ type: "pkcs8", format: "pem" })
        .toString(),
    },
    1_800_000_000,
  );
  const [header, claims, signature] = jwt.split(".");
  const decode = (part: string) =>
    JSON.parse(Buffer.from(part, "base64url").toString()) as Record<
      string,
      unknown
    >;

  it("RS256 с правами на таблицы, на час", () => {
    expect(decode(header)).toEqual({ alg: "RS256", typ: "JWT" });
    expect(decode(claims)).toEqual({
      iss: email,
      scope: "https://www.googleapis.com/auth/spreadsheets",
      aud: "https://oauth2.googleapis.com/token",
      iat: 1_800_000_000,
      exp: 1_800_003_600,
    });
  });

  it("подпись проверяется открытым ключом", () => {
    const verifier = createVerify("RSA-SHA256").update(`${header}.${claims}`);
    expect(
      verifier.verify(publicKey, Buffer.from(signature, "base64url")),
    ).toBe(true);
  });
});
