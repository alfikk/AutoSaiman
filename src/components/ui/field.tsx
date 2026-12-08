import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

import { CaretDownIcon, ChevronDownIcon } from "./icons";

const controlClassName = cn(
  "w-full rounded-btn border border-line-strong bg-white px-3.5 text-base text-ink",
  "transition-colors placeholder:text-muted",
  "focus:border-brand focus:ring-3 focus:ring-brand/25 focus:outline-none",
  "aria-invalid:border-brand aria-invalid:bg-brand-soft",
);

export function Input({ className, ...props }: ComponentProps<"input">) {
  return (
    <input className={cn(controlClassName, "h-12", className)} {...props} />
  );
}

/**
 * Список со стрелкой вместо системной: одинаково выглядит в Safari и Chrome.
 * Остаётся родным `<select>`: работает без JavaScript, на телефоне открывает
 * системный выбор. Раскрытый список оформлен в globals.css (`.select-picker`).
 */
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
          "select-picker h-12 appearance-none pr-10",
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

type PillSelectProps = ComponentProps<"select"> & {
  /** Подпись для экранного диктора; на экране её заменяет первый пункт («Марка»). */
  label: string;
  /** Классы обёртки: ширина и место в ряду. */
  className?: string;
};

/**
 * Белая «таблетка» 40 px со стрелкой «▾» — списки первого экрана по макету.
 * Ширина от 150 px и растёт под выбранный пункт («Land Cruiser Prado»).
 */
export function PillSelect({
  id,
  label,
  className,
  children,
  ...props
}: PillSelectProps) {
  return (
    <div className={cn("relative flex", className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        className={cn(
          "select-picker h-10 w-full appearance-none rounded-full bg-white pr-9 pl-4 text-sm text-ink",
          "field-sizing-content md:w-auto md:min-w-37.5",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
        )}
        {...props}
      >
        {children}
      </select>
      <CaretDownIcon className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-muted" />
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
  /** Пометка после подписи: «необязательно». */
  optional?: boolean;
  /** Подсказка под полем: «VIN — 17 символов…». */
  hint?: ReactNode;
  error?: string;
  className?: string;
  /** Render-prop: получает id/name/aria-атрибуты для контрола. */
  children: (props: FieldControlProps) => ReactNode;
};

/** Подпись + контрол + подсказка и текст ошибки со связанными aria-атрибутами. */
export function Field({
  id,
  name,
  label,
  optional,
  hint,
  error,
  className,
  children,
}: FieldProps) {
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint ? hintId : null, error ? errorId : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cn("grid content-start gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
        {optional ? (
          <span className="font-normal text-muted"> — необязательно</span>
        ) : null}
      </label>
      {children({
        id,
        name,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy || undefined,
      })}
      {hint ? (
        <p id={hintId} className="text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="text-sm text-brand">
          {error}
        </p>
      ) : null}
    </div>
  );
}
