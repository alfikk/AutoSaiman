import type { ComponentProps, ComponentType } from "react";

/*
 * Иконки сайта: контурные, 24×24, цвет — currentColor, размер — через className
 * (`size-5`, `size-12`). Рисунки перенесены из SVG-спрайта вёрстки по Figma.
 * Когда придёт выгрузка иконок из Figma, меняются пути внутри компонентов,
 * а разметка страниц остаётся прежней.
 */

export type IconProps = ComponentProps<"svg">;

function Icon({ children, strokeWidth = 1.75, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

/* ---------- Детали кузова: категории и карточки без фото ---------- */

export function BumperIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2 14h20M4 14V11a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3" />
      <path d="M2 14v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3m12 0v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3" />
      <path d="M8 11h8" />
    </Icon>
  );
}

export function HoodIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2 17c2-6 5.5-10 10-10s8 4 10 10" />
      <path d="M2 17h20" />
      <path d="M8.5 9.5 11 17m4.5-7.5L13 17" />
    </Icon>
  );
}

export function HeadlightIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 9.5C6 7 10 6 14 7.5c3 1.1 5 2.6 6.5 4.5-1.5 1.9-3.5 3.4-6.5 4.5C10 18 6 17 3 14.5Z" />
      <path d="M8 11h4m-4 2.5h3" />
    </Icon>
  );
}

export function FenderIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2 18V9c0-1 .7-1.5 1.6-1.3L21 11v7" />
      <circle cx="8" cy="18" r="2.6" />
      <path d="M2 18h3m5.6 0H21" />
    </Icon>
  );
}

/** Нет в спрайте вёрстки — нарисована в том же стиле для категории «Двери». */
export function DoorIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 20v-9.5L10 4h10v16Z" />
      <path d="M4 12h16" />
      <path d="M14.5 15h3" />
    </Icon>
  );
}

/** Нет в спрайте вёрстки — нарисована в том же стиле для категории «Решётки радиатора». */
export function GrilleIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2.5" y="7" width="19" height="10" rx="3" />
      <path d="M6.5 10.5h11M6.5 13.5h11" />
    </Icon>
  );
}

/* ---------- Карточка товара ---------- */

export function TagIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 11.5V4.5A1.5 1.5 0 0 1 4.5 3h7l9 9-8 8-9.5-8.5Z" />
      <circle cx="8" cy="8" r="1.4" />
    </Icon>
  );
}

export function BoxIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 2.8 20.5 7v10L12 21.2 3.5 17V7Z" />
      <path d="M3.5 7 12 11.3 20.5 7M12 11.3v9.9" />
    </Icon>
  );
}

export function HeartIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z" />
    </Icon>
  );
}

/* ---------- Преимущества ---------- */

export function VinIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 8V5.5A2.5 2.5 0 0 1 5.5 3H8M16 3h2.5A2.5 2.5 0 0 1 21 5.5V8M21 16v2.5a2.5 2.5 0 0 1-2.5 2.5H16M8 21H5.5A2.5 2.5 0 0 1 3 18.5V16" />
      <path d="M3.5 12h17" />
    </Icon>
  );
}

export function TruckIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2 7.5A1.5 1.5 0 0 1 3.5 6H14v10H2Z" />
      <path d="M14 9.5h3.6l2.9 3.2V16H14Z" />
      <circle cx="7" cy="17.5" r="2.2" />
      <circle cx="17.5" cy="17.5" r="2.2" />
    </Icon>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 3 20 6v6c0 4.6-3.3 8.1-8 9.5C7.3 20.1 4 16.6 4 12V6Z" />
      <path d="m8.8 12 2.3 2.4 4.1-4.6" />
    </Icon>
  );
}

/* ---------- Услуги ---------- */

export function WrenchIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M14.7 6.3a4 4 0 0 0 5 5l-9.4 9.4a2.1 2.1 0 0 1-3-3Z" />
      <path d="M14.7 6.3 17.5 3.5a5 5 0 0 1 3 3l-2.8 2.8" />
    </Icon>
  );
}

/** Автомобиль сбоку: рестайлинг «под ключ». */
export function CarIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 16.5V13l2-4.5A2 2 0 0 1 6.8 7.3h8.4a2 2 0 0 1 1.6.8L20 12l1 1.5v3H3Z" />
      <path d="M5 12h14" />
      <circle cx="7.5" cy="16.5" r="2" />
      <circle cx="16.5" cy="16.5" r="2" />
    </Icon>
  );
}

/* ---------- Мессенджеры и медиа ---------- */

export function WhatsAppIcon(props: IconProps) {
  return (
    <Icon strokeWidth={1.9} {...props}>
      <path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3.5 20.5 5 15.4A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M9.2 8.6c.4 2.6 3.6 5.8 6.2 6.2l1-1.4 2 .9v1.4c-3 .9-7.9-2.7-9.2-5.9l.1-1.4 1.4-.3Z" />
    </Icon>
  );
}

/** Бумажный самолётик Telegram. */
export function TelegramIcon(props: IconProps) {
  return (
    <Icon strokeWidth={1.9} {...props}>
      <path d="M21.5 4.5 2.8 11.7c-.9.4-.9 1.1 0 1.4l4.6 1.4 1.8 5.4c.2.6.5.7 1 .3l2.6-2.3 4.7 3.5c.6.4 1.1.2 1.3-.6l3.1-14.6c.2-1-.5-1.4-1.4-.7Z" />
      <path d="m7.4 14.5 10-6.3-7.6 7.3" />
    </Icon>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <Icon strokeWidth={1.9} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </Icon>
  );
}

export function TikTokIcon(props: IconProps) {
  return (
    <Icon strokeWidth={1.9} {...props}>
      <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
      <path d="M14 3c.4 2.6 2.2 4.3 5 4.5" />
    </Icon>
  );
}

/** Залитая звезда для оценки в отзыве. */
export function StarIcon(props: IconProps) {
  return (
    <Icon fill="currentColor" stroke="none" {...props}>
      <path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9Z" />
    </Icon>
  );
}

/** Залитый треугольник для кнопки видео. */
export function PlayIcon(props: IconProps) {
  return (
    <Icon fill="currentColor" stroke="none" {...props}>
      <path d="M8 5v14l11-7z" />
    </Icon>
  );
}

/* ---------- Интерфейс ---------- */

export function PhoneIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5L16 14l4 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </Icon>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </Icon>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6 8.5-6" />
    </Icon>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </Icon>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Icon strokeWidth={2} {...props}>
      <path d="M20 6 9 17l-5-5" />
    </Icon>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <Icon strokeWidth={2} {...props}>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </Icon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Icon strokeWidth={2} {...props}>
      <path d="M18 6 6 18M6 6l12 12" />
    </Icon>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <Icon strokeWidth={2} {...props}>
      <path d="m6 9 6 6 6-6" />
    </Icon>
  );
}

/** Залитый треугольник «▾» 10×6 — стрелка списков на первом экране, как в макете. */
export function CaretDownIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 10 6"
      width="10"
      height="6"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M0 0h10L5 6z" />
    </svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Icon strokeWidth={2} {...props}>
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </Icon>
  );
}

/**
 * Иконки, которые указываются по имени в данных: категории, преимущества, услуги.
 * В JSON пишется `"icon": "bumper"`, компонент — `<NamedIcon name="bumper" />`.
 */
export const icons = {
  bumper: BumperIcon,
  hood: HoodIcon,
  headlight: HeadlightIcon,
  fender: FenderIcon,
  door: DoorIcon,
  grille: GrilleIcon,
  tag: TagIcon,
  box: BoxIcon,
  heart: HeartIcon,
  vin: VinIcon,
  truck: TruckIcon,
  shield: ShieldIcon,
  wrench: WrenchIcon,
  car: CarIcon,
  whatsapp: WhatsAppIcon,
} satisfies Record<string, ComponentType<IconProps>>;

export type IconName = keyof typeof icons;

/** Значки соцсетей по полю `id` из `site.json`. */
export const socialIcons = {
  whatsapp: WhatsAppIcon,
  telegram: TelegramIcon,
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
} satisfies Record<string, ComponentType<IconProps>>;

export function NamedIcon({ name, ...props }: IconProps & { name: IconName }) {
  const IconComponent = icons[name];
  return <IconComponent {...props} />;
}
