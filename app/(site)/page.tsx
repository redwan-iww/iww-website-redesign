import type { Metadata } from "next";
import { getHomePage } from "@/sanity/content";
import { HomeHero } from "@/sections/home/HomeHero";
import { FeaturedCase } from "@/sections/home/FeaturedCase";
import { HomeExtensions } from "@/sections/home/HomeExtensions";
import { WhatWeDo } from "@/sections/home/WhatWeDo";
import { WhyIww } from "@/sections/home/WhyIww";
import { ProofAndClients } from "@/sections/ProofAndClients";
import { TestimonialSection } from "@/sections/TestimonialSection";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getHomePage();
  return { title: seo?.title, description: seo?.description };
}

// Homepage (01-homepage). Sections are added one step at a time (4.1–4.7).
export default async function HomePage() {
  const { testimonialId } = await getHomePage();
  return (
    <>
      <HomeHero />
      <ProofAndClients />
      <WhatWeDo />
      <HomeExtensions />
      <FeaturedCase />
      <WhyIww />
      <TestimonialSection id={testimonialId} />
    </>
  );
}
