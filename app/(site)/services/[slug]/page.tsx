import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServicePillars, getServicesPage } from "@/sanity/content";
import { FaqSection } from "@/sections/FaqSection";
import { PillarHero } from "@/sections/pillar/PillarHero";
import { PillarProcess } from "@/sections/pillar/PillarProcess";
import { PillarProof } from "@/sections/pillar/PillarProof";
import { WhatWeBuild } from "@/sections/pillar/WhatWeBuild";
import { WhoFor } from "@/sections/pillar/WhoFor";

export async function generateStaticParams() {
  const pillars = await getServicePillars();
  return pillars.map((p) => ({ slug: p.slug }));
}

async function getPillar(slug: string) {
  return (await getServicePillars()).find((p) => p.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const pillar = await getPillar((await params).slug);
  return { title: pillar?.seo?.title, description: pillar?.seo?.description };
}

// Service pillar template (03-service-pillar), one page per pillar.
export default async function PillarPage({ params }: PageProps<"/services/[slug]">) {
  const pillar = await getPillar((await params).slug);
  if (!pillar) notFound();
  const { page } = pillar;
  const { pillarTemplate: t } = await getServicesPage();

  return (
    <>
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
