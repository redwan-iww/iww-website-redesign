import { Breadcrumbs } from "@/components/Breadcrumbs/Breadcrumbs";
import type { Link } from "@/content/types";
import s from "./PagePlaceholder.module.css";

type Props = {
  title: string;
  /** Breadcrumb trail after "Home" (omit on the homepage and Health Check). */
  crumbs?: Link[];
  /** Step in steps.md that builds this page. */
  step: string;
};

/**
 * TEMPORARY: stands in for a page until it is built (phase 4 / 6), so the mock is
 * clickable and the layout can be checked on every route. Remove with the last page.
 */
export function PagePlaceholder({ title, crumbs, step }: Props) {
  return (
    <section className={`section section--navy on-dark ${s.hero}`}>
      <div className={`container ${s.inner}`}>
        {crumbs && <Breadcrumbs items={crumbs} align="center" />}
        <h1 className={s.title}>{title}</h1>
        <p className={s.note}>Mock build in progress · this page is built in step {step}</p>
      </div>
    </section>
  );
}
