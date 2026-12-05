import { ExtensionCard } from "@/components/ExtensionCard/ExtensionCard";
import { getExtensions, getPartnersPage } from "@/sanity/content";
import type { Extension } from "@/sanity/types";
import s from "./Partners.module.css";

/** Tools we built for Zoho partners (08-partners section 5): white, left H2 + line, 2 extension cards. */
export async function PartnerTools() {
  const [{ tools }, all] = await Promise.all([getPartnersPage(), getExtensions()]);
  const items = tools.slugs.map((slug) => all.find((e) => e.slug === slug)).filter((e): e is Extension => Boolean(e));
  if (items.length === 0) return null;

  return (
    <section className="section" aria-labelledby="tools-heading">
      <div className="container">
        <h2 id="tools-heading" className={s.toolsTitle}>
          {tools.heading}
        </h2>
        <p className={s.lead}>{tools.text}</p>
        <ul role="list" className={s.tools}>
          {items.map((e) => (
            <li key={e.slug} className={s.cell}>
              <ExtensionCard extension={e} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
