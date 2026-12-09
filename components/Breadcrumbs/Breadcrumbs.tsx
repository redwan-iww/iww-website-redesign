import Link from "next/link";
import { getSiteSettings } from "@/sanity/content";
import type { Link as LinkType } from "@/sanity/types";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import s from "./Breadcrumbs.module.css";

type Props = {
  /** Crumbs after "Home". The last one is the current page (shown as text, not a link). */
  items: LinkType[];
  /** Centred on hub pages, left-aligned on detail pages (as in the mocks). */
  align?: "center" | "start";
};

/**
 * Breadcrumbs: "Home › Services › Customize & Develop".
 * Sits in the navy hero of every page except the homepage (and the Health Check
 * landing page), with matching BreadcrumbList schema (8.3).
 */
export async function Breadcrumbs({ items, align = "start" }: Props) {
  const settings = await getSiteSettings();
  const crumbs: LinkType[] = [{ label: settings.breadcrumbHome, href: "/" }, ...items];

  return (
    <>
    <JsonLd data={breadcrumbSchema(crumbs)} />
    <nav aria-label={settings.breadcrumbLabel} className={`${s.nav} ${align === "center" ? s.center : ""}`}>
      <ol className={s.list}>
        {crumbs.map((crumb, i) => {
          const current = i === crumbs.length - 1;
          return (
            <li key={crumb.href} className={s.item}>
              {i > 0 && (
                <span className={s.sep} aria-hidden="true">
                  ›
                </span>
              )}
              {current ? (
                <span aria-current="page" className={s.current}>
                  {crumb.label}
                </span>
              ) : (
                <Link href={crumb.href} className={s.link}>
                  {crumb.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
    </>
  );
}
