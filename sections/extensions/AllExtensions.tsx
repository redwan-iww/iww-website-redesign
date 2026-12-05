import { ExtensionCard } from "@/components/ExtensionCard/ExtensionCard";
import { getExtensions, getExtensionsPage } from "@/sanity/content";
import s from "./AllExtensions.module.css";

/**
 * "All extensions" (04-extensions-hub section 3): white, left-aligned H2, 3 groups with a
 * small indigo label, cards in a 4-column grid (1 column on mobile). Empty groups are left out.
 */
export async function AllExtensions() {
  const [{ all }, extensions] = await Promise.all([getExtensionsPage(), getExtensions()]);

  return (
    <section id={all.id} className="section" aria-labelledby="all-extensions-heading">
      <div className="container">
        <h2 id="all-extensions-heading" className={s.title}>
          {all.heading}
        </h2>
        {all.groups.map((group) => {
          const items = extensions.filter((e) => e.category === group.category);
          if (items.length === 0) return null;
          const labelId = `group-${group.category}`;
          return (
            <section key={group.category} className={s.group} aria-labelledby={labelId}>
              <h3 id={labelId} className={s.label}>
                {group.label}
              </h3>
              <ul role="list" className={s.grid}>
                {items.map((extension) => (
                  <li key={extension.slug} className={s.cell}>
                    <ExtensionCard extension={extension} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </section>
  );
}
