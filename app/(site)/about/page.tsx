import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getAboutPage } from "@/sanity/content";
import { Numbers, Offices, OurStory } from "@/sections/about/AboutSections";
import { PageHero } from "@/sections/PageHero";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getAboutPage();
  return pageMetadata({ seo, path: "/about/" });
}

// About (10-about). The team section (6.52) stays hidden until names and photos are approved.
export default async function AboutPage() {
  const page = await getAboutPage();
  return (
    <>
      <PageHero hero={page.hero} crumbs={[{ label: page.breadcrumb, href: "/about/" }]} />
      <OurStory />
      <Numbers />
      <Offices />
    </>
  );
}
