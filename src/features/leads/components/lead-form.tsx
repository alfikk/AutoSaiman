"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { cn } from "@/lib/utils";

import { submitLead } from "../actions";
import { initialLeadFormState } from "../schema";

export function LeadForm({ className }: { className?: string }) {
  const [state, formAction, pending] = useActionState(
    submitLead,
    initialLeadFormState,
  );
  const { errors, values } = state;

  return (
    <form action={formAction} className={cn("grid gap-5", className)}>
      <Field id="lead-name" name="name" label="Имя" error={errors?.name?.[0]}>
        {(props) => (
          <Input
            {...props}
            autoComplete="name"
            placeholder="Как к вам обращаться"
            required
            defaultValue={values?.name}
          />
        )}
      </Field>

      <Field
        id="lead-phone"
        name="phone"
        label="Телефон"
        error={errors?.phone?.[0]}
      >
        {(props) => (
          <Input
            {...props}
            type="tel"
            autoComplete="tel"
            placeholder="+7 (___) ___-__-__"
            required
            defaultValue={values?.phone}
          />
        )}
      </Field>

      <Field id="lead-city" name="city" label="Город" error={errors?.city?.[0]}>
        {(props) => (
          <Input
            {...props}
            autoComplete="address-level2"
            required
            defaultValue={values?.city}
          />
        )}
      </Field>

      <Field
        id="lead-description"
        name="description"
        label="Какая деталь нужна"
        error={errors?.description?.[0]}
      >
        {(props) => (
          <Textarea
            {...props}
            placeholder="Марка, модель, год и деталь"
            defaultValue={values?.description}
          />
        )}
      </Field>

      <label className="flex items-start gap-3 text-sm text-muted">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 size-4"
        />
        Отправляя форму, вы соглашаетесь на обработку персональных данных.
      </label>

      <Button type="submit" disabled={pending}>
        {pending ? "Отправляем…" : "Отправить заявку"}
      </Button>

      <p
        aria-live="polite"
        className={cn(
          "text-sm font-medium empty:hidden",
          state.status === "error" ? "text-brand" : "text-stock-in-text",
        )}
      >
        {state.message}
      </p>
    </form>
  );
}
