import type { Route } from "next";

/** Ссылка с подписью: пункты меню, кнопки-CTA. `href` проверяется typedRoutes. */
export type LinkItem = {
  label: string;
  href: Route;
};

/** Карточка с заголовком и описанием: услуги, преимущества, шаги. */
export type FeatureItem = {
  title: string;
  description: string;
};
