import type { Route } from "next";

import type { IconName } from "@/components/ui/icons";

/** Ссылка с подписью: пункты меню, кнопки-CTA. `href` проверяется typedRoutes. */
export type LinkItem = {
  label: string;
  href: Route;
};

/** Карточка с заголовком и описанием: услуги, преимущества, шаги. */
export type FeatureItem = {
  title: string;
  description: string;
  /** Иконка по имени из реестра `icons` (src/components/ui/icons.tsx). */
  icon?: IconName;
};
