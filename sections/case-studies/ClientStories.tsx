import { CaseStudyCard } from "@/components/CaseStudyCard/CaseStudyCard";
import { getCaseStudies, getCaseStudiesPage } from "@/sanity/content";
import s from "./ClientStories.module.css";

/**
 * Client stories (06-case-studies-hub section 4): #FAFAFA, left H2, one featured wide card
 * (text + demo screenshot), then small cards 2 per row. Only stories with a confirmed title show.
 */
export async function ClientStories() {
  const [{ stories: c }, stories] = await Promise.all([getCaseStudiesPage(), getCaseStudies()]);
  if (stories.length === 0) return null;
  const featured = stories.find((st) => st.slug === c.featuredSlug) ?? stories[0];
  const rest = stories.filter((st) => st !== featured);

  return (
    <section className="section section--alt" aria-labelledby="stories-heading">
      <div className="container">
        <h2 id="stories-heading" className={s.title}>
          {c.heading}
        </h2>
        <CaseStudyCard story={featured} variant="featured" />
        {rest.length > 0 && (
          <ul role="list" className={s.grid}>
            {rest.map((story) => (
              <li key={story.slug} className={s.cell}>
                <CaseStudyCard story={story} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
