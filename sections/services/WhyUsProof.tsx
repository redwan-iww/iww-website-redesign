import Image from "next/image";
import { CaseStudyCard } from "@/components/CaseStudyCard/CaseStudyCard";
import { Icon } from "@/components/Icon/Icon";
import { fillFacts, getCaseStudies, getFacts, getServicesPage, getSiteSettings } from "@/sanity/content";
import s from "./WhyUsProof.module.css";

/**
 * "Why businesses choose us" (02-services-hub section 4): #FAFAFA, 55/45.
 * Left: H2, 3 points, partner badge + rating. Right: one case study card.
 */
export async function WhyUsProof() {
  const [{ whyUs }, facts, settings, stories] = await Promise.all([
    getServicesPage(),
    getFacts(),
    getSiteSettings(),
    getCaseStudies(),
  ]);
  const story = stories.find((st) => st.slug === whyUs.caseSlug);
  const badge = settings.partnerBadge;

  return (
    <section className="section section--alt" aria-labelledby="why-us-heading">
      <div className={`container ${s.grid}`}>
        <div className={s.left}>
          <h2 id="why-us-heading" className={s.title}>
            {whyUs.heading}
          </h2>
          <ul role="list" className={s.points}>
            {whyUs.points.map((p) => {
              const text = fillFacts(p.text, facts) ?? p.textFallback;
              return (
                <li key={p.title}>
                  <h3 className={s.pointTitle}>{p.title}</h3>
                  {text && <p className={s.pointText}>{text}</p>}
                </li>
              );
            })}
          </ul>
          <div className={s.proof}>
            <Image src={badge.src} alt={badge.alt} width={badge.width} height={badge.height} className={s.badge} />
            {facts.marketplaceRating && (
              <p className={s.rating}>
                <strong>{facts.marketplaceRating}</strong>
                <Icon name="star-filled" size={20} className={s.star} />
                <span>{whyUs.ratingLabel}</span>
              </p>
            )}
          </div>
        </div>
        {story && (
          <div className={s.right}>
            <CaseStudyCard story={story} variant="spotlight" eyebrow={whyUs.caseLabel} />
          </div>
        )}
      </div>
    </section>
  );
}
