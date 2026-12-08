import { siteConfig } from "@/config/site";
import type { Branch } from "@/content/schemas";

import { waLink } from "./wa-link";

const absolute = (path: string) => new URL(path, siteConfig.url).toString();

function postalAddress(branch: Branch) {
  return {
    "@type": "PostalAddress",
    addressLocality: branch.city,
    addressCountry: "KZ",
    ...(branch.address ? { streetAddress: branch.address } : {}),
  };
}

const telephone = (phone: string) => `+${phone.replace(/\D/g, "")}`;

/**
 * Разметка schema.org AutoPartsStore (ТЗ, раздел 9) из site.json: магазин,
 * адрес, карта, телефон, связь через WhatsApp, соцсети. Адрес, телефон и
 * часы попадут в разметку, когда заказчик их даст; вторая и следующие
 * точки — отделами (department).
 */
export function storeJsonLd() {
  const { name, description, phone, email, socials, branches, whatsapp } =
    siteConfig;
  const [main, ...others] = branches;

  return {
    "@context": "https://schema.org",
    "@type": "AutoPartsStore",
    "@id": absolute("/#store"),
    name,
    description,
    url: absolute("/"),
    logo: absolute("/icon.png"),
    image: absolute("/opengraph-image.jpg"),
    address: postalAddress(main),
    hasMap: main.mapUrl,
    ...(phone ? { telephone: telephone(phone) } : {}),
    ...(email ? { email } : {}),
    currenciesAccepted: "KZT",
    areaServed: { "@type": "Country", name: "Казахстан" },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      url: waLink(whatsapp),
      availableLanguage: "ru",
    },
    sameAs: socials
      .filter((social) => social.id !== "whatsapp")
      .map((social) => social.url),
    ...(others.length > 0
      ? {
          department: others.map((branch) => ({
            "@type": "AutoPartsStore",
            name: branch.name,
            address: postalAddress(branch),
            hasMap: branch.mapUrl,
            ...(branch.phone ? { telephone: telephone(branch.phone) } : {}),
          })),
        }
      : {}),
  };
}
