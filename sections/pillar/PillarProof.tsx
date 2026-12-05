import { CaseStudyCard } from "@/components/CaseStudyCard/CaseStudyCard";
import { TestimonialCard } from "@/components/TestimonialCard/TestimonialCard";
import { getCaseStudies, getServicesPage, getTestimonials } from "@/sanity/content";
import type { ServicePillarPage } from "@/sanity/types";
import s from "./PillarProof.module.css";

/**
 * "Results, not promises" (03-service-pillar section 5): white, two equal columns:
 * a case study card left, one quote (no card) right. Mobile: card first, then the quote.
 * Either half is hidden if unconfirmed; the whole section if both are.
 */
export async function PillarProof({ proof }: { proof: ServicePillarPage["proof"] }) {
  const [{ pillarTemplate: t }, stories, testimonials] = await Promise.all([
    getServicesPage(),
    getCaseStudies(),
    getTestimonials(),
  ]);
  const story = stories.find((st) => st.slug === proof.caseSlug);
  const quote = testimonials.find((q) => q.id === proof.testimonialId);
  if (!story && !quote) return null;

  return (
    <section className="section" aria-labelledby="proof-heading">
      <div className="container">
        <h2 id="proof-heading" className="section-head">
          {t.proofHeading}
        </h2>
        <div className={`${s.grid} ${story && quote ? s.two : ""}`}>
          {story && <CaseStudyCard story={story} variant="proof" eyebrow={t.caseLabel} />}
          {quote && <TestimonialCard testimonial={quote} variant="inline" />}
        </div>
      </div>
    </section>
  );
}
