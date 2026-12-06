import "server-only";

import type { LeadInput } from "./schema";

export type Lead = LeadInput & {
  id: string;
  createdAt: Date;
};

/**
 * Бизнес-логика заявок — единая точка для Server Action и REST API.
 * Слой UI и роуты не знают, куда уходит заявка: при подключении БД/CRM
 * меняется только этот файл.
 *
 * TODO: сохранить в БД и/или отправить уведомление (Telegram, CRM, e-mail).
 */
export async function createLead(input: LeadInput): Promise<Lead> {
  const lead: Lead = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date(),
  };

  // Персональные данные в лог не пишем — только идентификатор.
  console.info("[leads] создана заявка", { id: lead.id });

  return lead;
}
