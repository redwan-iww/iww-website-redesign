import Image from "next/image";
import Link from "next/link";
import { getCaseStudies, getHomePage, getSiteSettings } from "@/sanity/content";
import s from "./FeaturedCase.module.css";

/**
 * Featured case study (01-homepage section 6): #FAFAFA, one story.
 * Left: label, logo, title, line, result, links. Right: demo screenshot.
 * Result and screenshot only show once confirmed; without a screenshot the
 * text stays in one readable column.
 */
export async function FeaturedCase() {
  const [{ featuredCase }, stories, { cardLabels }] = await Promise.all([
    getHomePage(),
    getCaseStudies(),
    getSiteSettings(),
  ]);
  const story = stories.find((st) => st.slug === featuredCase.caseSlug);
  if (!story?.title) return null;
  const shot = story.screenshot;

  return (
    <section className="section section--alt" aria-labelledby="featured-case-heading">
      <div className={`container ${s.grid} ${shot ? s.withShot : ""}`}>
        <div className={s.copy}>
          <p className={s.label}>{featuredCase.label}</p>
          {story.logo && (
            <Image
              src={story.logo.src}
              alt={story.logo.alt}
              width={story.logo.width}
              height={story.logo.height}
              className={s.logo}
            />
          )}
          <h2 id="featured-case-heading" className={s.title}>
            {story.title}
          </h2>
          {story.summary && <p className={s.summary}>{story.summary}</p>}
          {story.headlineResult && <p className={s.result}>{story.headlineResult}</p>}
        </div>

        {shot && (
          <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} className={s.shot} />
        )}

        <div className={s.links}>
          <Link href={`/case-studies/${story.slug}/`} className={s.readLink}>
            {cardLabels.readStory}
          </Link>
          <Link href={featuredCase.moreLink.href} className={s.moreLink}>
            {featuredCase.moreLink.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
