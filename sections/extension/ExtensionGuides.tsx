import Link from "next/link";
import { BlogCard } from "@/components/BlogCard/BlogCard";
import { SHELL } from "@/lib/shell";
import { getBlogCategories, getBlogPosts } from "@/sanity/content";
import type { Extension } from "@/sanity/types";
import s from "./ExtensionGuides.module.css";

/** Posts about this extension (Sanity: Extension → Guides = a blog category), newest first, up to 6. */
export async function getGuides(e: Extension) {
  if (!e.guides) return null;
  const [posts, cats] = await Promise.all([getBlogPosts(), getBlogCategories()]);
  const cat = cats.find((c) => c.slug === e.guides);
  const list = posts.filter((p) => p.categories.includes(e.guides!)).slice(0, 6);
  return cat && list.length ? { cat, list, cats } : null;
}

/** "Guides and articles" on an extension page (not in the mock; user's choice 2026-12-09): blog cards; background alternates with the section before it. */
export function ExtensionGuides({
  guides,
  background,
}: {
  guides: NonNullable<Awaited<ReturnType<typeof getGuides>>>;
  /** Opposite of the section before it, so backgrounds keep alternating. */
  background: "white" | "alt";
}) {
  const t = SHELL.extension;
  return (
    <section className={`section ${background === "alt" ? "section--alt" : ""}`} aria-labelledby="guides-heading">
      <div className="container">
        <div className={s.head}>
          <h2 id="guides-heading">{t.guidesHeading}</h2>
          <Link href={guides.cat.path} className={s.all}>
            {t.guidesAll}
          </Link>
        </div>
        <ul role="list" className="grid grid--3">
          {guides.list.map((p) => (
            <li key={p.slug} className={s.item}>
              <BlogCard post={p} categories={guides.cats} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
