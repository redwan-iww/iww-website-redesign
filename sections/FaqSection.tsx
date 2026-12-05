import { FaqAccordion } from "@/components/FaqAccordion/FaqAccordion";
import { getFaqs } from "@/sanity/content";

type Props = {
  heading: string;
  ids: string[];
  /** Background: off-white (Services hub, extension) or white (pillar, Health Check, Contact). */
  background?: "alt" | "white";
};

/** FAQ section: centred H2 + accordion, narrow (880px). Hidden if no question has an answer yet. */
export async function FaqSection({ heading, ids, background = "alt" }: Props) {
  const faqs = await getFaqs(ids);
  if (faqs.length === 0) return null;

  return (
    <section className={`section ${background === "alt" ? "section--alt" : ""}`} aria-labelledby="faq-heading">
      <div className="container container--narrow">
        <h2 id="faq-heading" className="section-head">
          {heading}
        </h2>
        <FaqAccordion items={faqs} />
      </div>
    </section>
  );
}
