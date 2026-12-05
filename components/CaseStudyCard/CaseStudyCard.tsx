import Image from "next/image";
import Link from "next/link";
import { getSiteSettings } from "@/sanity/content";
import type { CaseStudy } from "@/sanity/types";
import s from "./CaseStudyCard.module.css";

type Props = {
  story: CaseStudy;
  /**
   * card     = standard card: logo · label · title · result · link.
   * featured = wide card (Case studies hub): same content left, screenshot right.
   * spotlight = one larger card beside text (Services hub "Why us"): big logo and title.
   * proof     = spotlight with a smaller logo and larger label, beside a quote (pillar Proof).
   */
  variant?: "card" | "featured" | "spotlight" | "proof";
  /** Small indigo label above the logo (e.g. "Case study"); replaces the industry · service line. */
  eyebrow?: string;
};

/**
 * Case study card (06-case-studies-hub section 4). Unconfirmed parts (industry, service,
 * result, screenshot) are simply left out; a story without a title is not rendered.
 */
export async function CaseStudyCard({ story, variant = "card", eyebrow }: Props) {
  if (!story.title) return null;
  const { cardLabels } = await getSiteSettings();
  const label = [story.industry, story.service].filter(Boolean).join(" · ");
  const featured = variant === "featured";
  const shot = featured ? story.screenshot : undefined;

  return (
    <article
      className={`card ${s.card} ${featured ? s.featured : ""} ${variant === "spotlight" || variant === "proof" ? s.spotlight : ""} ${variant === "proof" ? s.proof : ""} ${shot ? s.withShot : ""}`}
    >
      <div className={s.content}>
        {eyebrow && <p className={s.eyebrow}>{eyebrow}</p>}
        {story.logo && (
          <Image
            src={story.logo.src}
            alt={story.logo.alt}
            width={story.logo.width}
            height={story.logo.height}
            className={s.logo}
          />
        )}
        {!eyebrow && label && <p className={s.label}>{label}</p>}
        <h3 className={s.title}>{story.title}</h3>
        {featured && story.summary && <p className={s.summary}>{story.summary}</p>}
        {story.headlineResult && <p className={s.result}>{story.headlineResult}</p>}
        <Link href={`/case-studies/${story.slug}/`} className={s.link}>
          {cardLabels.readStory}
          <span className="visually-hidden">: {story.client}</span>
        </Link>
      </div>
      {shot && (
        <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} className={s.shot} />
      )}
    </article>
  );
}
