import type { Metadata } from "next";
import { Fragment } from "react";

import { BrandStrip } from "@/components/sections/brand-strip";
import { ContactSection } from "@/components/sections/contact-section";
import { FactStrip } from "@/components/sections/fact-strip";
import { FaqSection } from "@/components/sections/faq-section";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { Hero } from "@/components/sections/hero";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { ServicesSection } from "@/components/sections/services-section";
import { Steps } from "@/components/sections/steps";
import { VideoSection } from "@/components/sections/video-section";
import { budgetContent } from "@/content/budget";
import { categoriesContent } from "@/content/categories";
import { faqContent } from "@/content/faq";
import { homeContent } from "@/content/home";
import { productsContent } from "@/content/products";
import { servicesContent } from "@/content/services";
import { requestCta, siteConfig } from "@/config/site";
import { QuickPick } from "@/features/leads/components/quick-pick";
import { JsonLd } from "@/components/ui/json-ld";
import { storeJsonLd } from "@/lib/structured-data";
import { whatsappMessageUrl } from "@/lib/whatsapp";
import { BudgetSection } from "@/features/products/components/budget-section";
import { CategoryGrid } from "@/features/products/components/category-grid";
import { ProductSection } from "@/features/products/components/product-section";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// id секций совпадают с якорями в `mainNav` (src/config/site.ts)
export default function HomePage() {
  const productGroups = productsContent.groups.filter((group) => !group.hidden);
  const { hero, why, process, video, reviews, contacts } = homeContent;

  return (
    <>
      <JsonLd data={storeJsonLd()} />
      <Hero title={hero.title} subtitle={hero.subtitle} image={hero.image}>
        <QuickPick
          brands={siteConfig.brands}
          parts={siteConfig.parts}
          whatsapp={siteConfig.whatsapp}
          template={siteConfig.messages.pick}
          submitLabel={hero.pick.submit}
          fallback={{ label: hero.pick.vinLink, href: requestCta.href }}
        />
      </Hero>
      <BrandStrip
        title={homeContent.brands.title}
        brands={siteConfig.brands}
        href="/#new"
      />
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
      {/* Видео скрыто полем hidden, пока заказчик не даст ссылку на ролик */}
      {!video.hidden && video.youtubeId ? (
        <VideoSection
          id="video"
          title={video.title}
          description={video.description}
          youtubeId={video.youtubeId}
        />
      ) : null}
      <FeatureGrid
        id="why"
        columns={4}
        align="center"
        className="bg-surface"
        title={why.title}
        description={why.description}
        intro={<FactStrip facts={why.facts} />}
        items={why.items}
      />
      <ServicesSection id="services" {...servicesContent} />
      <Steps
        id="process"
        className="bg-surface"
        title={process.title}
        description={process.description}
        steps={process.steps}
        cta={
          process.cta
            ? { label: process.cta, href: whatsappMessageUrl("general") }
            : undefined
        }
      />
      {/* Отзывы скрыты, пока нет трёх реальных — схема не даст включить меньше */}
      {!reviews.hidden ? (
        <ReviewsSection
          id="reviews"
          title={reviews.title}
          description={reviews.description}
          items={reviews.items}
        />
      ) : null}
      <FaqSection id="faq" {...faqContent} />
      <ContactSection id="contacts" className="bg-surface" {...contacts} />
    </>
  );
}
