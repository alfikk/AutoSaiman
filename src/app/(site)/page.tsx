import type { Metadata } from "next";

import { ContactSection } from "@/components/sections/contact-section";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { Hero } from "@/components/sections/hero";
import { Steps } from "@/components/sections/steps";
import { homeContent } from "@/content/home";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// id секций совпадают с якорями в `mainNav` (src/config/site.ts)
export default function HomePage() {
  return (
    <>
      <Hero {...homeContent.hero} />
      <FeatureGrid id="services" {...homeContent.services} />
      <FeatureGrid
        id="advantages"
        columns={4}
        className="bg-neutral-50"
        {...homeContent.advantages}
      />
      <Steps id="process" {...homeContent.process} />
      <ContactSection
        id="contacts"
        className="bg-neutral-50"
        {...homeContent.contacts}
      />
    </>
  );
}
