import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

const controlClassName = cn(
  "w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-base text-neutral-900",
  "transition-colors placeholder:text-neutral-400",
  "focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none",
  "aria-invalid:border-red-500 aria-invalid:focus:ring-red-500/20",
);

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(controlClassName, className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(controlClassName, "min-h-28 resize-y", className)}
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
      <label htmlFor={id} className="text-sm font-medium text-neutral-800">
        {label}
      </label>
      {children({
        id,
        name,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? errorId : undefined,
      })}
      {error ? (
        <p id={errorId} className="text-sm text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
