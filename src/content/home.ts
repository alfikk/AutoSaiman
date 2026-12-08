import type { ContactSectionProps } from "@/components/sections/contact-section";
import type { FeatureGridProps } from "@/components/sections/feature-grid";
import type { HeroProps } from "@/components/sections/hero";
import type { StepsProps } from "@/components/sections/steps";

/**
 * Тексты главной страницы отделены от вёрстки: позже их можно
 * без изменений компонентов перенести в CMS или отдавать с бэкенда.
 *
 * TODO: все тексты ниже — заглушки, заменить на реальные.
 */
export const homeContent = {
  hero: {
    title: "Всё для вашего автомобиля — в одном месте",
    subtitle:
      "Подбор запчастей и автотоваров, консультации специалистов и быстрая обработка заявок.",
    primaryCta: { label: "Оставить заявку", href: "/#contacts" },
    secondaryCta: { label: "Наши услуги", href: "/#services" },
    highlights: [
      "Подбор по VIN-номеру",
      "Проверенные поставщики",
      "Доставка по Казахстану",
    ],
  },

  services: {
    title: "Чем мы можем помочь",
    description: "Краткое описание направлений работы компании.",
    items: [
      {
        title: "Подбор запчастей",
        description:
          "Найдём нужную деталь по VIN или марке и модели автомобиля.",
      },
      {
        title: "Автотовары",
        description:
          "Масла, жидкости, аксессуары и расходники в наличии и под заказ.",
      },
      {
        title: "Консультация",
        description: "Поможем выбрать оптимальный вариант по цене и качеству.",
      },
    ],
  },

  advantages: {
    align: "center",
    title: "Почему выбирают нас",
    items: [
      { title: "Опыт", description: "Описание преимущества.", icon: "box" },
      {
        title: "Гарантия",
        description: "Описание преимущества.",
        icon: "shield",
      },
      { title: "Сроки", description: "Описание преимущества.", icon: "truck" },
      { title: "Цены", description: "Описание преимущества.", icon: "tag" },
    ],
  },

  process: {
    title: "Четыре простых шага",
    steps: [
      {
        title: "Заявка",
        description: "Оставляете заявку на сайте или звоните нам.",
      },
      {
        title: "Консультация",
        description: "Уточняем детали и предлагаем варианты.",
      },
      {
        title: "Оплата",
        description: "Согласовываем стоимость и удобный способ оплаты.",
      },
      {
        title: "Получение",
        description: "Самовывоз или доставка в ваш город.",
      },
    ],
  },

  contacts: {
    title: "Оставьте заявку",
    description: "Перезвоним в рабочее время и ответим на все вопросы.",
  },
} satisfies {
  hero: HeroProps;
  services: FeatureGridProps;
  advantages: FeatureGridProps;
  process: StepsProps;
  contacts: ContactSectionProps;
};
