import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getCaseStudiesPage } from "@/sanity/content";
import { ClientStories } from "@/sections/case-studies/ClientStories";
import { PageHero } from "@/sections/PageHero";
import { ProofAndClients } from "@/sections/ProofAndClients";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getCaseStudiesPage();
  return pageMetadata({ seo, path: "/case-studies/" });
}

// Case studies hub (06-case-studies-hub)
export default async function CaseStudiesPage() {
  const page = await getCaseStudiesPage();
  return (
    <>
      <PageHero hero={page.hero} crumbs={[{ label: page.breadcrumb, href: "/case-studies/" }]} />
      <ProofAndClients />
      <ClientStories />
    </>
  );
}
