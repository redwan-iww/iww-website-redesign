import type { Metadata } from "next";
import { fillFacts, getFacts, getSiteSettings } from "@/sanity/content";
import type { Image, Seo } from "@/sanity/types";

/**
 * SEO helpers (phase 8). The site's own address: NEXT_PUBLIC_SITE_URL once the domain is
 * live (https://instawebworks.com.au), otherwise the Vercel production address, otherwise local.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

/**
 * Search engines may index the site only on the real domain (NEXT_PUBLIC_SITE_URL set) in
 * Vercel production. The vercel.app address and previews stay out of Google, so they don't
 * compete with the current live site before launch.
 */
export const INDEXABLE = Boolean(process.env.NEXT_PUBLIC_SITE_URL) && process.env.VERCEL_ENV === "production";

export const absoluteUrl = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path}`);

type PageSeo = {
  seo?: Seo;
  /** Path of the page, with the trailing slash (canonical URL). */
  path: string;
  /** Used when the Sanity SEO title / description is empty. */
  title?: string;
  description?: string;
  image?: Image;
  noindex?: boolean;
};

/**
 * Metadata for a page (8.1 + 8.2): title and description from Sanity (falling back to the
 * page's own text, then to Site settings → Default SEO), canonical URL, Open Graph and
 * Twitter cards with the page's social image (or the default one).
 */
export async function pageMetadata({ seo, path, title, description, image, noindex }: PageSeo): Promise<Metadata> {
  const [{ defaultSeo }, facts] = await Promise.all([getSiteSettings(), getFacts()]);
  const t = seo?.title || title || defaultSeo?.title;
  // Descriptions may use {extensions} / {installs}; one whose fact is empty is skipped.
  const d = [seo?.description, description, defaultSeo?.description]
    .map((x) => (x ? fillFacts(x, facts) : undefined))
    .find(Boolean);
  const img = seo?.socialImage ?? image ?? defaultSeo?.socialImage;
  const images = img ? [{ url: img.src, width: img.width, height: img.height, alt: img.alt }] : undefined;

  return {
    title: t,
    description: d,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_AU",
      siteName: "Insta Web Works",
      url: path,
      title: t,
      description: d,
      images,
    },
    twitter: { card: images ? "summary_large_image" : "summary", title: t, description: d, images: images?.map((i) => i.url) },
    robots: noindex || !INDEXABLE ? { index: false, follow: !noindex } : undefined,
  };
}

/** Strip HTML-breaking characters from JSON-LD. */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
