import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getPartnersPage } from "@/sanity/content";
import { FeatureGrid } from "@/sections/FeatureGrid";
import { PageHero } from "@/sections/PageHero";
import { PartnerProcess } from "@/sections/partners/PartnerProcess";
import { PartnerTools } from "@/sections/partners/PartnerTools";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getPartnersPage();
  return pageMetadata({ seo, path: "/partners/" });
}

// For Zoho Partners (08-partners)
export default async function PartnersPage() {
  const page = await getPartnersPage();
  return (
    <>
      <PageHero hero={page.hero} crumbs={[{ label: page.breadcrumb, href: "/partners/" }]} />
      <FeatureGrid features={page.build} />
      <PartnerProcess />
      <PartnerTools />
    </>
  );
}
