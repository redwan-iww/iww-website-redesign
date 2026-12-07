import Link from "next/link";
import { ExtensionCard } from "@/components/ExtensionCard/ExtensionCard";
import { fillFacts, getExtensions, getFacts, getHomePage } from "@/sanity/content";
import s from "./HomeExtensions.module.css";

/**
 * Extensions (01-homepage section 5): heading + "See all" link, 3 simple cards,
 * then the custom-work line. White background.
 */
export async function HomeExtensions() {
  const [{ extensions: content }, all, facts] = await Promise.all([getHomePage(), getExtensions(), getFacts()]);
  const cards = content.featured
    .map((slug) => all.find((e) => e.slug === slug))
    .filter((e) => e !== undefined);
  const heading = fillFacts(content.heading, facts) ?? content.headingFallback;

  return (
    <section className="section" aria-labelledby="home-extensions-heading">
      <div className="container">
        <div className={s.head}>
          <div>
            <h2 id="home-extensions-heading" className={s.title}>
              {heading}
            </h2>
            <p className={s.text}>{content.text}</p>
          </div>
          <Link href="/extensions/" className={s.allLink}>
            {content.allLinkLabel.replace("{count}", String(all.filter((e) => !e.comingSoon).length))}
          </Link>
        </div>

        <div className={s.cards}>
          {cards.map((extension) => (
            <ExtensionCard key={extension.slug} extension={extension} variant="simple" />
          ))}
        </div>

        <div className={s.custom}>
          <span>{content.customText}</span>{" "}
          <Link href={content.customLink.href} className={s.customLink}>
            {content.customLink.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
