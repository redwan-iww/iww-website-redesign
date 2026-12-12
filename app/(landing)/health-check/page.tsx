import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { getHealthCheckPage } from "@/sanity/content";
import { FaqSection } from "@/sections/FaqSection";
import { FormHero } from "@/sections/FormHero";
import { WhatWeBuild } from "@/sections/pillar/WhatWeBuild";
import { WhoFor } from "@/sections/pillar/WhoFor";
import { StepsSection } from "@/sections/StepsSection";
import { TestimonialSection } from "@/sections/TestimonialSection";
import { SHELL } from "@/lib/shell";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getHealthCheckPage();
  return pageMetadata({ seo, path: "/health-check/" });
}

// Health Check landing page (09-health-check): minimal header, no breadcrumb.
export default async function HealthCheckPage() {
  const page = await getHealthCheckPage();
  const t = SHELL.pillar;
  const { hero } = page;
  return (
    <>
      <FormHero
        eyebrow={hero.eyebrow}
        heading={hero.heading}
        highlight={hero.highlight}
        text={hero.text}
        trust={{ partnerText: t.partnerText, ratingLabel: t.ratingLabel }}
        form={{ id: "health-check-form", formName: "health-check", title: hero.formTitle, note: hero.formNote, compact: true, focusOnArrival: true }}
      />
      <WhatWeBuild build={page.whatYouGet} background="white" smallIcons />
      <WhoFor
        heading={page.whoFor.heading}
        statements={page.whoFor.statements}
        footer={{ text: page.whoFor.note }}
        background="alt"
      />
      <StepsSection heading={page.next.heading} steps="healthCheck" />
      <TestimonialSection id={page.testimonialId} />
      <FaqSection heading={page.faq.heading} ids={page.faq.ids} background="white" />
    </>
  );
}
