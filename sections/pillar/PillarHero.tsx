import { fillFacts, getFacts, getServicesPage } from "@/sanity/content";
import type { ServicePillar } from "@/sanity/types";
import { FormHero } from "@/sections/FormHero";
import { SHELL } from "@/lib/shell";

/** Pillar hero (03-service-pillar section 2): the shared form hero, form preset to this pillar. */
export async function PillarHero({ pillar }: { pillar: ServicePillar }) {
  const [facts, { breadcrumb }] = await Promise.all([getFacts(), getServicesPage()]);
  const t = SHELL.pillar;
  const { hero } = pillar.page;

  return (
    <FormHero
      crumbs={[
        { label: breadcrumb, href: "/services/" },
        { label: pillar.title, href: `/services/${pillar.slug}/` },
      ]}
      heading={hero.heading}
      highlight={hero.highlight}
      text={fillFacts(hero.text, facts) ?? hero.textFallback}
      trust={{ partnerText: t.partnerText, ratingLabel: t.ratingLabel }}
      form={{ id: "pillar-form", formName: `pillar-${pillar.slug}`, need: pillar.page.formNeed, note: t.formNote, compact: true }}
    />
  );
}
