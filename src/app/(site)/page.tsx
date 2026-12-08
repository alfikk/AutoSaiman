import type { Metadata } from "next";
import { Fragment } from "react";

import { ContactSection } from "@/components/sections/contact-section";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { Hero } from "@/components/sections/hero";
import { Steps } from "@/components/sections/steps";
import { budgetContent } from "@/content/budget";
import { categoriesContent } from "@/content/categories";
import { homeContent } from "@/content/home";
import { productsContent } from "@/content/products";
import { BudgetSection } from "@/features/products/components/budget-section";
import { CategoryGrid } from "@/features/products/components/category-grid";
import { ProductSection } from "@/features/products/components/product-section";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// id секций совпадают с якорями в `mainNav` (src/config/site.ts)
export default function HomePage() {
  const productGroups = productsContent.groups.filter((group) => !group.hidden);

  return (
    <>
      <Hero {...homeContent.hero} />
      <CategoryGrid {...categoriesContent} />
      {/* Ряды товаров чередуют фон: серый, белый, серый… */}
      {productGroups.map((group, index) => (
        <Fragment key={group.id}>
          <ProductSection
            group={group}
            message={productsContent.message}
            className={index % 2 === 0 ? "bg-surface" : undefined}
          />
          {/* По ТЗ «Варианты по бюджету» идут сразу за новыми поступлениями */}
          {group.id === "new" ? <BudgetSection {...budgetContent} /> : null}
        </Fragment>
      ))}
      <FeatureGrid id="services" {...homeContent.services} />
      <FeatureGrid
        id="advantages"
        columns={4}
        className="bg-surface"
        {...homeContent.advantages}
      />
      <Steps id="process" {...homeContent.process} />
      <ContactSection
        id="contacts"
        className="bg-surface"
        {...homeContent.contacts}
      />
    </>
  );
}
