import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

import { ChevronDownIcon } from "./icons";

const controlClassName = cn(
  "w-full rounded-btn border border-line bg-white px-3.5 text-base text-ink",
  "transition-colors placeholder:text-muted",
  "focus:border-brand focus:ring-3 focus:ring-brand-soft focus:outline-none",
  "aria-invalid:border-brand aria-invalid:bg-brand-soft",
);

export function Input({ className, ...props }: ComponentProps<"input">) {
  return (
    <input className={cn(controlClassName, "h-12", className)} {...props} />
  );
}

/** Список со стрелкой вместо системной: одинаково выглядит в Safari и Chrome. */
export function Select({
  className,
  children,
  ...props
}: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select
        className={cn(
          controlClassName,
          "h-12 appearance-none pr-10",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-muted" />
    </div>
  );
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(controlClassName, "min-h-28 resize-y py-3", className)}
      {...props}
    />
  );
}

type FieldControlProps = {
  id: string;
  name: string;
  "aria-invalid"?: true;
  "aria-describedby"?: string;
};

type FieldProps = {
  id: string;
  name: string;
  label: string;
  error?: string;
  /** Render-prop: получает id/name/aria-атрибуты для контрола. */
  children: (props: FieldControlProps) => ReactNode;
};

/** Подпись + контрол + текст ошибки со связанными aria-атрибутами. */
export function Field({ id, name, label, error, children }: FieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      {children({
        id,
        name,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? errorId : undefined,
      })}
      {error ? (
        <p id={errorId} className="text-sm text-brand">
          {error}
        </p>
      ) : null}
    </div>
  );
}
