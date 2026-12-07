import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { fillFacts, getFacts, getServicePillars } from "@/sanity/content";
import { FaqSection } from "@/sections/FaqSection";
import { PillarHero } from "@/sections/pillar/PillarHero";
import { PillarProcess } from "@/sections/pillar/PillarProcess";
import { PillarProof } from "@/sections/pillar/PillarProof";
import { WhatWeBuild } from "@/sections/pillar/WhatWeBuild";
import { WhoFor } from "@/sections/pillar/WhoFor";
import { SHELL } from "@/lib/shell";

export async function generateStaticParams() {
  const pillars = await getServicePillars();
  return pillars.map((p) => ({ slug: p.slug }));
}

async function getPillar(slug: string) {
  return (await getServicePillars()).find((p) => p.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const pillar = await getPillar((await params).slug);
  return pageMetadata({ seo: pillar?.seo, path: `/services/${pillar?.slug}/`, title: pillar?.title, description: pillar?.summary });
}

// Service pillar template (03-service-pillar), one page per pillar.
export default async function PillarPage({ params }: PageProps<"/services/[slug]">) {
  const pillar = await getPillar((await params).slug);
  if (!pillar) notFound();
  const { page } = pillar;
  const facts = await getFacts();
  const schemaDescription = pillar.seo?.description ? fillFacts(pillar.seo.description, facts) : undefined;
  const t = SHELL.pillar;

  return (
    <>
      <JsonLd data={serviceSchema(pillar, `/services/${pillar.slug}/`, schemaDescription)} />
      <PillarHero pillar={pillar} />
      <WhoFor
        heading={t.whoForHeading}
        statements={page.whoFor}
        footer={{ text: t.whoForText, link: t.whoForLink }}
      />
      <WhatWeBuild build={page.build} />
      <PillarProof proof={page.proof} />
      <PillarProcess pricing={page.pricing} />
      <FaqSection heading={page.faq.heading} ids={page.faq.ids} background="white" />
    </>
  );
}
