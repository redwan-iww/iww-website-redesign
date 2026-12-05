import { Button } from "@/components/Button/Button";
import { Icon } from "@/components/Icon/Icon";
import { getFacts, getSiteSettings } from "@/sanity/content";
import s from "./ClosingCta.module.css";

/**
 * Closing CTA band (mock 01-homepage section 9, CTA part). Ends every page and
 * flows straight into the footer. The rating line hides if the rating fact is empty.
 */
/** buttonHref: on the Health Check page the button jumps up to the hero form instead. */
export async function ClosingCta({ buttonHref }: { buttonHref?: string } = {}) {
  const [settings, facts] = await Promise.all([getSiteSettings(), getFacts()]);
  const cta = settings.closingCta;

  return (
    <section className={`section on-dark ${s.band}`} aria-labelledby="closing-cta-heading">
      <div className={`container ${s.inner}`}>
        <h2 id="closing-cta-heading" className={s.heading}>
          {cta.heading}
        </h2>
        <p className={s.text}>{cta.text}</p>
        <Button href={buttonHref ?? cta.button.href} fullWidth="mobile" className={s.button}>
          {cta.button.label}
        </Button>
        {facts.marketplaceRating && (
          <p className={s.rating}>
            {facts.marketplaceRating}
            <Icon name="star-filled" size={20} className={s.star} />
            {cta.ratingLabel}
          </p>
        )}
      </div>
    </section>
  );
}
