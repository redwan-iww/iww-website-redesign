import type { Metadata } from "next";
import { getExtensionsPage } from "@/sanity/content";
import { AllExtensions } from "@/sections/extensions/AllExtensions";
import { StorageCompare } from "@/sections/extensions/StorageCompare";
import { PageHero } from "@/sections/PageHero";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getExtensionsPage();
  return { title: seo?.title, description: seo?.description };
}

// Extensions hub (04-extensions-hub)
export default async function ExtensionsPage() {
  const page = await getExtensionsPage();
  return (
    <>
      <PageHero hero={page.hero} crumbs={[{ label: page.breadcrumb, href: "/extensions/" }]} proof />
      <AllExtensions />
      <StorageCompare />
    </>
  );
}
