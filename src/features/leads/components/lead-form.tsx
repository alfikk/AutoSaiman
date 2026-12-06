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

      <Field
        id="lead-comment"
        name="comment"
        label="Комментарий"
        error={errors?.comment?.[0]}
      >
        {(props) => (
          <Textarea
            {...props}
            placeholder="Марка, модель авто или ваш вопрос"
            defaultValue={values?.comment}
          />
        )}
      </Field>

      <div className="grid gap-3">
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? "Отправляем…" : "Отправить заявку"}
        </Button>
        <p className="text-xs text-neutral-500">
          Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
        </p>
      </div>

      <p
        aria-live="polite"
        className={cn(
          "text-sm font-medium empty:hidden",
          state.status === "error" ? "text-red-600" : "text-green-700",
        )}
      >
        {state.message}
      </p>
    </form>
  );
}
