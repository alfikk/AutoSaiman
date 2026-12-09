import { Container } from "@/components/ui/container";
import {
  MapPinIcon,
  PhoneIcon,
  socialIcons,
  WhatsAppIcon,
} from "@/components/ui/icons";
import { siteConfig } from "@/config/site";
import { formatPhone, telHref } from "@/lib/phone";
import { whatsappMessageUrl } from "@/lib/whatsapp";

const linkClass =
  "flex items-center gap-2 whitespace-nowrap text-white/85 transition-colors hover:text-white";

/**
 * Верхняя полоса 36 px (ТЗ, блок 1). Слева — телефон, WhatsApp и точка на карте 2ГИС,
 * справа — Telegram, Instagram и TikTok. На телефоне остаются телефон и WhatsApp.
 * Телефон, адрес и часы появляются сами, когда их заполнят в `site.json`.
 */
export function TopBar() {
  const { phone, branches, socials } = siteConfig;
  const [mainBranch] = branches;
  const channels = socials.filter((social) => social.id !== "whatsapp");

  return (
    <div className="bg-ink text-sm">
      <Container className="flex h-9 items-center justify-between gap-6">
        <ul className="flex min-w-0 items-center gap-5">
          {phone ? (
            <li>
              <a href={telHref(phone)} data-track="call" className={linkClass}>
                <PhoneIcon className="size-4 shrink-0" />
                {phone}
              </a>
            </li>
          ) : null}
          <li>
            <a
              href={whatsappMessageUrl("general")}
              target="_blank"
              rel="noopener noreferrer"
              data-track="whatsapp"
              data-track-block="topbar"
              className={linkClass}
            >
              <WhatsAppIcon className="size-4 shrink-0" />
              <span className="sr-only">WhatsApp </span>
              {formatPhone(siteConfig.whatsapp)}
            </a>
          </li>
          <li className="hidden min-w-0 md:block">
            <a
              href={mainBranch.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-track="map"
              className={linkClass}
            >
              <MapPinIcon className="size-4 shrink-0" />
              <span className="truncate">
                {mainBranch.address ?? `${mainBranch.city} — как нас найти`}
              </span>
            </a>
          </li>
          {mainBranch.hours ? (
            <li className="hidden whitespace-nowrap text-white/85 xl:block">
              {mainBranch.hours}
            </li>
          ) : null}
        </ul>

        <ul className="hidden items-center gap-5 md:flex">
          {channels.map((social) => {
            const Icon = socialIcons[social.id];
            return (
              <li key={social.id}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="social"
                  data-track-label={social.id}
                  className={linkClass}
                >
                  <Icon className="size-4 shrink-0" />
                  <span className="sr-only lg:not-sr-only">{social.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </div>
  );
}
