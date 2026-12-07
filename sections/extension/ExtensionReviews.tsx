import { Icon } from "@/components/Icon/Icon";
import { RatingCount } from "@/components/RatingCount/RatingCount";
import { TestimonialCard } from "@/components/TestimonialCard/TestimonialCard";
import { getTestimonials } from "@/sanity/content";
import type { Extension, ExtensionPageContent } from "@/sanity/types";
import s from "./ExtensionReviews.module.css";

type Props = {
  extension: Extension;
  reviews: NonNullable<ExtensionPageContent["reviews"]>;
};

/**
 * Reviews (05-extension-detail section 7): white, H2, average rating, 3 review cards,
 * link to the Marketplace listing. Hidden until real review text is copied in.
 */
export async function ExtensionReviews({ extension: e, reviews }: Props) {
  const all = await getTestimonials(); // only reviews with confirmed text
  const items = reviews.ids.map((id) => all.find((t) => t.id === id)).filter((t) => t !== undefined);
  if (items.length === 0) return null;

  return (
    <section className="section" aria-labelledby="reviews-heading">
      <div className="container">
        <div className={s.head}>
          <h2 id="reviews-heading">{reviews.heading}</h2>
          {e.rating && (
            <p className={s.rating}>
              <strong>{e.rating}</strong>
              <Icon name="star-filled" size={20} className={s.star} />
              {reviews.ratingLabel}
              <RatingCount count={e.ratingCount} />
            </p>
          )}
        </div>
        <ul role="list" className={s.grid}>
          {items.map((t) => (
            <li key={t.id} className={s.cell}>
              <TestimonialCard testimonial={t} variant="review" />
            </li>
          ))}
        </ul>
        {e.marketplaceUrl && (
          <p className={s.more}>
            <a href={e.marketplaceUrl} target="_blank" rel="noopener noreferrer">
              {reviews.allLinkLabel}
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
