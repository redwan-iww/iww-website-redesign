import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getServicesPage } from "@/sanity/content";
import { FaqSection } from "@/sections/FaqSection";
import { PageHero } from "@/sections/PageHero";
import { ServiceAreas } from "@/sections/services/ServiceAreas";
import { ServicesPricing } from "@/sections/services/ServicesPricing";
import { WhyUsProof } from "@/sections/services/WhyUsProof";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getServicesPage();
  return pageMetadata({ seo, path: "/services/" });
}

// Services hub (02-services-hub)
export default async function ServicesPage() {
  const page = await getServicesPage();
  return (
    <>
      <PageHero hero={page.hero} crumbs={[{ label: page.breadcrumb, href: "/services/" }]} />
      <ServiceAreas />
      <WhyUsProof />
      <ServicesPricing />
      <FaqSection heading={page.faq.heading} ids={page.faq.ids} />
    </>
  );
}
