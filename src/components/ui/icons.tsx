import type { ComponentProps, ComponentType } from "react";

/*
 * Иконки сайта: контурные, 24×24, цвет — currentColor, размер — через className
 * (`size-5`, `size-12`). Рисунки перенесены из SVG-спрайта вёрстки по Figma.
 * Значки WhatsApp, Telegram, Instagram, TikTok и 2ГИС — фирменные, залитые.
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

/**
 * Фирменные значки мессенджеров и соцсетей: залитые, как в оригинале.
 * Контуры — из набора Simple Icons (simpleicons.org, лицензия CC0).
 */
function BrandIcon({ path, ...props }: IconProps & { path: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d={path} />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <BrandIcon
      path="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
      {...props}
    />
  );
}

/** Бумажный самолётик Telegram. */
export function TelegramIcon(props: IconProps) {
  return (
    <BrandIcon
      path="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
      {...props}
    />
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <BrandIcon
      path="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"
      {...props}
    />
  );
}

export function TikTokIcon(props: IconProps) {
  return (
    <BrandIcon
      path="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"
      {...props}
    />
  );
}

/** Залитая звезда для оценки в отзыве. */
/** Знак 2ГИС из логотипа 2022 года: круг с вырезом в форме метки. */
export function TwoGisIcon(props: IconProps) {
  return (
    <BrandIcon
      path="M17.614 14.281c-4.18 0.021-4.856 2.631-5.081 4.838l-0.102 0.976-0.84 0-0.102-0.976c-0.225-2.207-0.922-4.817-4.958-4.838-0.676-1.443-0.963-2.61-0.963-3.926 0-3.289 2.602-6.366 6.454-6.366 3.852 0 6.413 3.056 6.413 6.387 0 1.294-0.123 2.461-0.82 3.904l0 0zm-5.634-14.281c-6.352 0-11.556 5.39-11.556 11.989 0 6.621 5.204 12.011 11.556 12.011 6.413 0 11.597-5.39 11.597-12.011 0-6.599-5.184-11.989-11.597-11.989z"
      {...props}
    />
  );
}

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
/**
 * Плюс; в раскрытом `<details className="group">` вертикальная черта
 * поворачивается и ложится на горизонтальную — получается минус.
 */
export function PlusMinusIcon(props: IconProps) {
  return (
    <Icon strokeWidth={2.25} {...props}>
      <path d="M5 12h14" />
      <path
        d="M12 5v14"
        className="origin-center transition-transform duration-300 [transform-box:fill-box] group-open:rotate-90 motion-reduce:transition-none"
      />
    </Icon>
  );
}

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
