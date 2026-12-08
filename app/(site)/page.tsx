import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { getHomePage, getSiteSettings } from "@/sanity/content";
import { HomeHero } from "@/sections/home/HomeHero";
import { FeaturedCase } from "@/sections/home/FeaturedCase";
import { HomeExtensions } from "@/sections/home/HomeExtensions";
import { HomeAi } from "@/sections/home/HomeAi";
import { WhatWeDo } from "@/sections/home/WhatWeDo";
import { WhyIww } from "@/sections/home/WhyIww";
import { ProofAndClients } from "@/sections/ProofAndClients";
import { FaqSection } from "@/sections/FaqSection";
import { TestimonialSection } from "@/sections/TestimonialSection";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getHomePage();
  return pageMetadata({ seo, path: "/" });
}

// Homepage (01-homepage). Sections are added one step at a time (4.1–4.7).
export default async function HomePage() {
  const { testimonialId, faq } = await getHomePage();
  return (
    <>
      <JsonLd data={organizationSchema(await getSiteSettings())} />
      <JsonLd data={websiteSchema()} />
      <HomeHero />
      <ProofAndClients />
      <WhatWeDo />
      {/* Extensions before the AI band (user decision 2026-12-08). */}
      <HomeExtensions />
      <HomeAi />
      <FeaturedCase />
      <WhyIww />
      <TestimonialSection id={testimonialId} />
      {/* FAQ above the closing CTA (user decision 2026-12-08; not in the mock). White: the testimonial above is off-white. */}
      {faq?.ids?.length ? <FaqSection heading={faq.heading} ids={faq.ids} background="white" /> : null}
    </>
  );
}
