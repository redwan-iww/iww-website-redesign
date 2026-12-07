import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { organizationSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { fillFacts, getContactPage, getFacts, getSiteSettings } from "@/sanity/content";
import { ReachUs } from "@/sections/contact/ReachUs";
import { FaqSection } from "@/sections/FaqSection";
import { FormHero } from "@/sections/FormHero";
import { StepsSection } from "@/sections/StepsSection";
import { SHELL } from "@/lib/shell";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContactPage();
  return pageMetadata({ seo, path: "/contact/" });
}

// Contact (11-contact). Links can preset the form with ?need=partner or ?need=extension.
export default async function ContactPage() {
  const [page, facts] = await Promise.all([getContactPage(), getFacts()]);
  const t = SHELL.pillar;
  const { hero } = page;
  return (
    <>
      <JsonLd data={organizationSchema(await getSiteSettings())} />
      <FormHero
        crumbs={[{ label: page.breadcrumb, href: "/contact/" }]}
        heading={hero.heading}
        highlight={hero.highlight}
        text={fillFacts(hero.text, facts) ?? hero.textFallback}
        trust={{ partnerText: t.partnerText, ratingLabel: t.ratingLabel }}
        form={{ id: "contact-form", formName: "contact", title: hero.formTitle, note: hero.formNote, compact: true }}
      />
      <ReachUs />
      <StepsSection heading={page.next.heading} steps="contact" background="alt" />
      <FaqSection heading={page.faq.heading} ids={page.faq.ids} background="white" />
    </>
  );
}
