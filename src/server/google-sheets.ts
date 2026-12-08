import "server-only";

import { createSign } from "node:crypto";

import { serverEnv } from "./env";

/*
 * Google Sheets API без SDK: сервисный аккаунт подписывает JWT (RS256),
 * меняет его на токен доступа и добавляет строку в конец листа.
 * Таблицу нужно открыть на редактирование для e-mail сервисного аккаунта.
 */

const SCOPE = "https://www.googleapis.com/auth/spreadsheets";
const TOKEN_URL = "https://oauth2.googleapis.com/token";

export type SheetsConfig = {
  email: string;
  privateKey: string;
  sheetId: string;
  range: string;
};

export function sheetsConfig(): SheetsConfig | null {
  const {
    GOOGLE_SERVICE_ACCOUNT_EMAIL: email,
    GOOGLE_PRIVATE_KEY: privateKey,
    GOOGLE_SHEET_ID: sheetId,
    GOOGLE_SHEET_RANGE: range,
  } = serverEnv;
  return email && privateKey && sheetId
    ? { email, privateKey, sheetId, range }
    : null;
}

/** JWT для обмена на токен: действует час, подписан ключом сервисного аккаунта. */
export function signServiceAccountJwt(
  { email, privateKey }: Pick<SheetsConfig, "email" | "privateKey">,
  issuedAt = Math.floor(Date.now() / 1000),
) {
  const encode = (value: object) =>
    Buffer.from(JSON.stringify(value)).toString("base64url");
  const unsigned = `${encode({ alg: "RS256", typ: "JWT" })}.${encode({
    iss: email,
    scope: SCOPE,
    aud: TOKEN_URL,
    iat: issuedAt,
    exp: issuedAt + 3600,
  })}`;
  const signature = createSign("RSA-SHA256")
    .update(unsigned)
    .sign(privateKey)
    .toString("base64url");
  return `${unsigned}.${signature}`;
}

let cachedToken: { value: string; expiresAt: number } | null = null;

async function accessToken(config: SheetsConfig) {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) {
    return cachedToken.value;
  }

  const response = await fetch(TOKEN_URL, {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: signServiceAccountJwt(config),
    }),
    signal: AbortSignal.timeout(8000),
  });
  const data = (await response.json().catch(() => ({}))) as {
    access_token?: string;
    expires_in?: number;
    error_description?: string;
  };
  if (!response.ok || !data.access_token) {
    throw new Error(
      `Google OAuth: ${data.error_description ?? `HTTP ${response.status}`}`,
    );
  }

  cachedToken = {
    value: data.access_token,
    expiresAt: Date.now() + (data.expires_in ?? 3600) * 1000,
  };
  return cachedToken.value;
}

/**
 * Строка в конец листа. `valueInputOption=RAW`: значения пишутся как есть,
 * поэтому «+7 708 974 04 84» остаётся текстом и плюс не пропадает.
 */
export async function appendSheetRow(config: SheetsConfig, row: string[]) {
  const token = await accessToken(config);
  const url =
    `https://sheets.googleapis.com/v4/spreadsheets/${config.sheetId}` +
    `/values/${encodeURIComponent(config.range)}:append` +
    "?valueInputOption=RAW&insertDataOption=INSERT_ROWS";

  const response = await fetch(url, {
    method: "POST",
    headers: {
      authorization: `Bearer ${token}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({ values: [row] }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) {
    const details = await response.text().catch(() => "");
    throw new Error(
      `Google Sheets: HTTP ${response.status} ${details.slice(0, 200)}`,
    );
  }
}
