import Link from "next/link";
import { ExtensionCard } from "@/components/ExtensionCard/ExtensionCard";
import { getExtensions } from "@/sanity/content";
import type { Extension } from "@/sanity/types";
import s from "./CustomWorkRelated.module.css";
import { SHELL } from "@/lib/shell";

/**
 * Custom work + related extensions (05-extension-detail section 9): white.
 * Light-indigo banner ("Want it tailored…" + link), then up to 3 extensions from the same group.
 */
export async function CustomWorkRelated({ extension: e }: { extension: Extension }) {
  const all = await getExtensions();
  const detail = SHELL.extension;
  const related = all.filter((x) => x.category === e.category && x.slug !== e.slug).slice(0, 3);

  return (
    <section className="section" aria-labelledby="custom-heading">
      <div className="container">
        <div className={s.banner}>
          <div className={s.bannerText}>
            <h2 id="custom-heading" className={s.bannerTitle}>
              {detail.customTitle}
            </h2>
            <p className={s.bannerLine}>{e.page?.customText ?? detail.customText}</p>
          </div>
          <Link href={detail.customLink.href} className={s.bannerLink}>
            {detail.customLink.label}
          </Link>
        </div>

        {related.length > 0 && (
          <div className={s.related}>
            <h2 className={s.relatedTitle}>{detail.relatedHeading}</h2>
            <ul role="list" className={s.grid}>
              {related.map((x) => (
                <li key={x.slug} className={s.cell}>
                  <ExtensionCard extension={x} variant="related" />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
