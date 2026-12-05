import Image from "next/image";
import { Icon } from "@/components/Icon/Icon";
import { getSiteSettings } from "@/sanity/content";
import type { Testimonial } from "@/sanity/types";
import s from "./TestimonialCard.module.css";

type Props = {
  testimonial: Testimonial;
  /**
   * quote  = one large centred quote, no box (homepage, Health Check, case study).
   * review = bordered card with stars (extension reviews).
   * inline = smaller left-aligned quote, no box, beside a case study card (pillar Proof).
   */
  variant?: "quote" | "review" | "inline";
};

function initialsOf(name: string) {
  return name
    .replace(/^(Dr|Mr|Mrs|Ms|Prof)\.?\s+/i, "")
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

/** Word-for-word quote; hidden if there is no confirmed quote. */
export async function TestimonialCard({ testimonial: t, variant = "quote" }: Props) {
  if (!t.quote) return null;
  const roleLine = [t.role, t.company].filter(Boolean).join(", ");

  if (variant === "review") {
    const { cardLabels } = await getSiteSettings();
    const stars = t.stars ?? 0;
    return (
      <figure className={`card ${s.review}`}>
        {stars > 0 && (
          <p className={s.stars} role="img" aria-label={cardLabels.starsLabel.replace("{n}", String(stars))}>
            {Array.from({ length: stars }, (_, i) => (
              <Icon key={i} name="star-filled" size={16} />
            ))}
          </p>
        )}
        <blockquote className={s.reviewQuote}>
          <p>{t.quote}</p>
        </blockquote>
        <figcaption className={s.reviewBy}>
          {t.name && <span className={s.name}>{t.name}</span>}
          {t.source && <span className={s.meta}>{t.source}</span>}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className={`${s.quote} ${variant === "inline" ? s.inline : ""}`}>
      <Icon name="quote" size={64} className={s.mark} />
      <blockquote className={s.text}>
        <p>{t.quote}</p>
      </blockquote>
      <figcaption className={s.by}>
        {t.logo ? (
          <Image src={t.logo.src} alt={t.logo.alt} width={t.logo.width} height={t.logo.height} className={s.logo} />
        ) : t.photo ? (
          <Image src={t.photo.src} alt={t.photo.alt} width={48} height={48} className={s.avatar} />
        ) : (
          t.name && (
            <span className={s.initials} aria-hidden="true">
              {initialsOf(t.name)}
            </span>
          )
        )}
        <span className={s.who}>
          {t.name && <span className={s.name}>{t.name}</span>}
          {roleLine && <span className={s.meta}>{roleLine}</span>}
        </span>
      </figcaption>
    </figure>
  );
}
