import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { softwareSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { getExtensions, getTestimonials } from "@/sanity/content";
import { CustomWorkRelated } from "@/sections/extension/CustomWorkRelated";
import { ExtensionDemo } from "@/sections/extension/ExtensionDemo";
import { ExtensionHero } from "@/sections/extension/ExtensionHero";
import { ExtensionPricing } from "@/sections/extension/ExtensionPricing";
import { ExtensionReviews } from "@/sections/extension/ExtensionReviews";
import { ProblemsFixes } from "@/sections/extension/ProblemsFixes";
import { FaqSection } from "@/sections/FaqSection";
import { FeatureGrid } from "@/sections/FeatureGrid";

export async function generateStaticParams() {
  const extensions = await getExtensions();
  return extensions.map((e) => ({ slug: e.slug }));
}

async function getExtension(slug: string) {
  return (await getExtensions()).find((e) => e.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/extensions/[slug]">): Promise<Metadata> {
  const e = await getExtension((await params).slug);
  return pageMetadata({ seo: e?.seo, path: `/extensions/${e?.slug}/`, title: e?.name, description: e?.summary ?? (e && `${e.name}: a Zoho CRM extension built and supported by Insta Web Works.`), image: e?.icon });
}

// Extension detail template (05-extension-detail), one page per extension.
// Sections without content are left out (only WorkDrive has full page copy so far).
export default async function ExtensionPage({ params }: PageProps<"/extensions/[slug]">) {
  const e = await getExtension((await params).slug);
  if (!e) notFound();
  const page = e.page ?? {};
  // Backgrounds alternate; if the (white) reviews are hidden, the FAQ turns white too.
  const reviewIds = new Set((await getTestimonials()).map((t) => t.id));
  const hasReviews = Boolean(page.reviews?.ids.some((id) => reviewIds.has(id)));

  return (
    <>
      <JsonLd data={softwareSchema(e, `/extensions/${e.slug}/`)} />
      <ExtensionHero extension={e} />
      {page.problems && <ProblemsFixes problems={page.problems} />}
      {page.demo && <ExtensionDemo demo={page.demo} docsUrl={e.docsUrl} />}
      {page.features && <FeatureGrid features={page.features} />}
      {page.pricing && <ExtensionPricing extension={e} pricing={page.pricing} />}
      {page.reviews && <ExtensionReviews extension={e} reviews={page.reviews} />}
      {page.faq && <FaqSection heading={page.faq.heading} ids={page.faq.ids} background={hasReviews ? "alt" : "white"} />}
      <CustomWorkRelated extension={e} />
    </>
  );
}
