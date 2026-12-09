import type { Metadata } from "next";
import NextLink from "next/link";
import { notFound } from "next/navigation";
import { PortableText, type PortableTextComponents } from "next-sanity";
import { pageMetadata } from "@/lib/seo";
import { getLegalPage } from "@/sanity/content";
import { PageHero } from "@/sections/PageHero";
import s from "./LegalPage.module.css";

/** Legal slugs: site Privacy/Terms (footer) and the Marketplace extensions' policies (linked from the Zoho Marketplace listings). Each has its own route folder. */
export type LegalSlug = "privacy-policy" | "terms-conditions" | "general-privacy-policy" | "general-terms-of-service";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className={s.p}>{children}</p>,
    h2: ({ children }) => <h2 className={s.h2}>{children}</h2>,
    h3: ({ children }) => <h3 className={s.h3}>{children}</h3>,
  },
  list: { bullet: ({ children }) => <ul className={s.list}>{children}</ul> },
  marks: {
    link: ({ value, children }) => {
      const href: string = value?.href ?? "";
      return href.startsWith("/") ? (
        <NextLink href={href} className={s.link}>
          {children}
        </NextLink>
      ) : (
        <a href={href} className={s.link} rel="noopener">
          {children}
        </a>
      );
    },
  },
};

export async function legalMetadata(slug: LegalSlug): Promise<Metadata> {
  const page = await getLegalPage(slug);
  return pageMetadata({ seo: page?.seo, path: `/${slug}/`, title: page?.title && `${page.title} | Insta Web Works` });
}

/**
 * Legal page template (Privacy Policy, Terms, and the extensions' General Privacy Policy / General Terms of Service): not in the mocks (backlog M6, user's choice
 * 2026-12-09). Inner-page hero with the title, then the text from Sanity in a narrow column.
 */
export async function LegalPageView({ slug }: { slug: LegalSlug }) {
  const page = await getLegalPage(slug);
  if (!page) notFound();
  return (
    <>
      <PageHero hero={{ heading: page.title, text: "" }} crumbs={[{ label: page.title, href: `/${slug}/` }]} />
      <section className="section">
        <div className={`container container--narrow ${s.body}`}>
          <PortableText value={page.body} components={components} />
        </div>
      </section>
    </>
  );
}
