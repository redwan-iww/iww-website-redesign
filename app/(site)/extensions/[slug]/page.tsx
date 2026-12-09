import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { softwareSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { getExtensions, getTestimonials } from "@/sanity/content";
import { CustomWorkRelated } from "@/sections/extension/CustomWorkRelated";
import { ExtensionDemo } from "@/sections/extension/ExtensionDemo";
import { ExtensionGuides, getGuides } from "@/sections/extension/ExtensionGuides";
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
  // Backgrounds alternate; if the (white) reviews are hidden, the FAQ turns white too. The
  // guides sit before the FAQ; the FAQ takes the other background.
  const reviewIds = new Set((await getTestimonials()).map((t) => t.id));
  const hasReviews = Boolean(page.reviews?.ids.some((id) => reviewIds.has(id)));
  const guides = await getGuides(e);
  // Background of the last section shown before the guides (problems white, demo off-white,
  // features white, pricing off-white, reviews white; nothing = the navy hero).
  const before = hasReviews ? "white" : page.pricing ? "alt" : page.features ? "white" : page.demo ? "alt" : page.problems ? "white" : "navy";
  const guidesBg = before === "alt" ? "white" : "alt";

  return (
    <>
      <JsonLd data={softwareSchema(e, `/extensions/${e.slug}/`)} />
      <ExtensionHero extension={e} />
      {page.problems && <ProblemsFixes problems={page.problems} />}
      {page.demo && <ExtensionDemo demo={page.demo} docsUrl={e.docsUrl} />}
      {page.features && <FeatureGrid features={page.features} />}
      {page.pricing && <ExtensionPricing extension={e} pricing={page.pricing} />}
      {page.reviews && <ExtensionReviews extension={e} reviews={page.reviews} />}
      {guides && <ExtensionGuides guides={guides} background={guidesBg} />}
      {page.faq && <FaqSection heading={page.faq.heading} ids={page.faq.ids} background={guides ? (guidesBg === "alt" ? "white" : "alt") : hasReviews ? "alt" : "white"} />}
      <CustomWorkRelated extension={e} />
    </>
  );
}
