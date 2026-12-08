"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useActionState, useEffect, useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { CheckIcon, WhatsAppIcon } from "@/components/ui/icons";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

import { submitLead } from "../actions";
import { formatPhoneInput } from "../phone-mask";
import { HONEYPOT_FIELD, initialLeadFormState, leadTexts } from "../schema";
import { PhotoPicker } from "./photo-picker";
import { Turnstile } from "./turnstile";

type LeadFormProps = {
  brands: string[];
  parts: string[];
  /** Чат WhatsApp: запасной путь, если отправка не удалась. */
  whatsappHref: string;
  /** Ключ сайта Cloudflare Turnstile; без него капча не показывается. */
  turnstileSiteKey?: string;
  /** Хранилище фото подключено — показываем загрузку фото. */
  photosEnabled?: boolean;
  className?: string;
};

const OTHER_BRAND = "Другая марка";

/**
 * Форма подбора (ТЗ, раздел 9): автомобиль, деталь, контакты, согласие.
 * Обязательны имя, телефон, город и согласие; VIN проверяется, если указан.
 */
export function LeadForm({
  brands,
  parts,
  whatsappHref,
  turnstileSiteKey,
  photosEnabled = false,
  className,
}: LeadFormProps) {
  const pathname = usePathname();
  const [state, formAction, pending] = useActionState(
    submitLead,
    initialLeadFormState,
  );
  const { errors, values } = state;
  const [phone, setPhone] = useState(values?.phone ?? "");
  const [photosBusy, setPhotosBusy] = useState(false);

  // События формы для аналитики: отправка и ошибка с причиной
  useEffect(() => {
    if (state.status === "success") track("lead_submit");
    if (state.status === "error") {
      track("lead_error", { reason: state.errors ? "fields" : "send" });
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="grid justify-items-center gap-4 py-8 text-center"
      >
        <span className="flex size-14 items-center justify-center rounded-full bg-stock-in text-white">
          <CheckIcon className="size-7" />
        </span>
        <p className="font-heading text-xl font-semibold text-ink">
          {state.message}
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      noValidate
      aria-describedby="lead-form-status"
      className={cn("relative grid gap-5 sm:grid-cols-2", className)}
    >
      <input type="hidden" name="page" value={pathname} />
      {/* Ловушка для ботов: человек это поле не видит и не заполняет */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] size-px overflow-hidden"
      >
        <label htmlFor="lead-website">Сайт</label>
        <input
          id="lead-website"
          type="text"
          name={HONEYPOT_FIELD}
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      <Field
        id="lead-brand"
        name="brand"
        label="Марка"
        error={errors?.brand?.[0]}
      >
        {(props) => (
          <Select {...props} defaultValue={values?.brand ?? ""}>
            <option value="">Выберите марку</option>
            {[...brands, OTHER_BRAND].map((brand) => (
              <option key={brand}>{brand}</option>
            ))}
          </Select>
        )}
      </Field>
      <Field
        id="lead-model"
        name="model"
        label="Модель"
        error={errors?.model?.[0]}
      >
        {(props) => (
          <Input
            {...props}
            placeholder="Camry, RX 350…"
            autoComplete="off"
            defaultValue={values?.model}
          />
        )}
      </Field>
      <Field
        id="lead-year"
        name="year"
        label="Год выпуска"
        error={errors?.year?.[0]}
      >
        {(props) => (
          <Input
            {...props}
            inputMode="numeric"
            maxLength={4}
            placeholder="2018"
            autoComplete="off"
            defaultValue={values?.year}
          />
        )}
      </Field>
      <Field
        id="lead-part"
        name="part"
        label="Какая деталь нужна"
        error={errors?.part?.[0]}
      >
        {(props) => (
          <Select {...props} defaultValue={values?.part ?? ""}>
            <option value="">Выберите деталь</option>
            {parts.map((part) => (
              <option key={part}>{part}</option>
            ))}
          </Select>
        )}
      </Field>
      <Field
        id="lead-vin"
        name="vin"
        label="VIN"
        optional
        hint={
          <>
            {leadTexts.vinHint}
            <br />
            {leadTexts.noVin}
          </>
        }
        error={errors?.vin?.[0]}
        className="sm:col-span-2"
      >
        {(props) => (
          <Input
            {...props}
            maxLength={21}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            placeholder="JTMHV05J…"
            className="font-mono tracking-wider uppercase placeholder:font-sans placeholder:tracking-normal"
            defaultValue={values?.vin}
          />
        )}
      </Field>
      <Field
        id="lead-description"
        name="description"
        label="Описание"
        optional
        error={errors?.description?.[0]}
        className="sm:col-span-2"
      >
        {(props) => (
          <Textarea
            {...props}
            placeholder="Например: передний бампер в сборе, нужна покраска в цвет"
            defaultValue={values?.description}
          />
        )}
      </Field>

      {photosEnabled ? <PhotoPicker onBusyChange={setPhotosBusy} /> : null}

      <Field id="lead-name" name="name" label="Имя" error={errors?.name?.[0]}>
        {(props) => (
          <Input
            {...props}
            autoComplete="name"
            required
            placeholder="Как к вам обращаться"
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
            inputMode="tel"
            required
            placeholder="+7 (___) ___-__-__"
            value={phone}
            onFocus={() => setPhone((value) => value || "+7 ")}
            onChange={(event) => setPhone(formatPhoneInput(event.target.value))}
          />
        )}
      </Field>
      <Field
        id="lead-city"
        name="city"
        label="Город"
        error={errors?.city?.[0]}
        className="sm:col-span-2"
      >
        {(props) => (
          <Input
            {...props}
            autoComplete="address-level2"
            required
            placeholder="Алматы"
            defaultValue={values?.city}
          />
        )}
      </Field>

      <div className="grid gap-1.5 sm:col-span-2">
        <label className="flex items-start gap-3 text-sm text-ink">
          <input
            type="checkbox"
            name="consent"
            required
            defaultChecked={values?.consent === "on"}
            aria-invalid={errors?.consent ? true : undefined}
            aria-describedby={
              errors?.consent ? "lead-consent-error" : undefined
            }
            className="mt-0.5 size-5 shrink-0 accent-brand"
          />
          <span>
            Отправляя форму, вы соглашаетесь на{" "}
            <Link
              href="/privacy"
              target="_blank"
              className="underline underline-offset-2 hover:text-brand"
            >
              обработку персональных данных
            </Link>
            .
          </span>
        </label>
        {errors?.consent ? (
          <p id="lead-consent-error" className="text-sm text-brand">
            {errors.consent[0]}
          </p>
        ) : null}
      </div>

      {turnstileSiteKey ? (
        <Turnstile siteKey={turnstileSiteKey} resetKey={state} />
      ) : null}

      <div className="grid gap-3 sm:col-span-2">
        <Button
          type="submit"
          disabled={pending || photosBusy}
          className="w-full"
        >
          {pending
            ? "Отправляем…"
            : photosBusy
              ? "Загружаем фото…"
              : "Отправить заявку"}
        </Button>
        <div id="lead-form-status" aria-live="polite" className="empty:hidden">
          {state.status === "error" ? (
            <div className="grid gap-3 rounded-btn bg-brand-soft p-4 text-sm text-brand">
              <p className="font-medium">{state.message}</p>
              {/* Не ошибка в полях — значит, помочь может только чат */}
              {!state.errors ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="whatsapp"
                  data-track-block="form-error"
                  className={buttonVariants({
                    variant: "whatsapp",
                    size: "sm",
                  })}
                >
                  <WhatsAppIcon className="size-4" />
                  Написать в WhatsApp
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </form>
  );
}
