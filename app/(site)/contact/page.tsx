import type { Metadata } from "next";
import { fillFacts, getContactPage, getFacts, getServicesPage } from "@/sanity/content";
import { ReachUs } from "@/sections/contact/ReachUs";
import { FaqSection } from "@/sections/FaqSection";
import { FormHero } from "@/sections/FormHero";
import { StepsSection } from "@/sections/StepsSection";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getContactPage();
  return { title: seo?.title, description: seo?.description };
}

// Contact (11-contact). Links can preset the form with ?need=partner or ?need=extension.
export default async function ContactPage() {
  const [page, facts, { pillarTemplate: t }] = await Promise.all([getContactPage(), getFacts(), getServicesPage()]);
  const { hero } = page;
  return (
    <>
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
