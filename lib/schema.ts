import type { CaseStudy, Extension, Faq, ServicePillar, SiteSettings, BlogPost } from "@/sanity/types";
import { SITE_URL, absoluteUrl } from "./seo";

/**
 * JSON-LD builders (phase 8.3, docs/08 §7 "Schema"). Only confirmed facts are used:
 * empty Sanity fields are simply left out, never guessed.
 */

const ORG_ID = `${SITE_URL}/#organization`;

/** Organization + one LocalBusiness per office (homepage and Contact). */
export function organizationSchema(settings: SiteSettings) {
  const sameAs = settings.social.map((s) => s.url);
  const org = {
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Insta Web Works",
    url: `${SITE_URL}/`,
    logo: absoluteUrl(settings.logo.src),
    email: settings.email,
    ...(settings.phone ? { telephone: settings.phone } : {}),
    sameAs,
  };
  const offices = settings.offices.map((o, i) => ({
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#office-${i + 1}`,
    name: `Insta Web Works — ${o.name}`,
    parentOrganization: { "@id": ORG_ID },
    url: `${SITE_URL}/`,
    image: absoluteUrl(settings.logo.src),
    email: settings.email,
    ...(settings.phone && i === 0 ? { telephone: settings.phone } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: o.address,
      addressCountry: /VIC|NSW|QLD|Australia/.test(o.address) ? "AU" : "BD",
    },
  }));
  return { "@context": "https://schema.org", "@graph": [org, ...offices] };
}

/** WebSite (homepage): the site itself, published by the organization. */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Insta Web Works",
    url: `${SITE_URL}/`,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

/** Service (pillar pages). */
export function serviceSchema(pillar: ServicePillar, path: string, description?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: pillar.seo?.title?.replace(/\s*\|.*$/, "") || pillar.title,
    serviceType: pillar.title,
    description: description ?? pillar.summary,
    url: absoluteUrl(path),
    provider: { "@type": "Organization", "@id": ORG_ID, name: "Insta Web Works" },
    // Global, mainly the US, Europe and Australia (user decision 2026-12-09).
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Place", name: "Europe" },
      { "@type": "Country", name: "Australia" },
      { "@type": "Place", name: "Worldwide" },
    ],
  };
}

/** "$10" → "10". Undefined when the text isn't a plain amount. */
const amount = (price?: string) => price?.match(/(\d+(?:\.\d+)?)/)?.[1];

/**
 * SoftwareApplication (extension pages). Offers only when the currency is confirmed;
 * aggregateRating from the Zoho Marketplace rating and its count (shown only with enough ratings).
 */
export function softwareSchema(e: Extension, path: string) {
  const currency = e.page?.pricing?.currency;
  const offers =
    currency && e.plans
      ? e.plans
          .filter((p) => amount(p.price))
          .map((p) => ({ "@type": "Offer", name: p.label, price: amount(p.price), priceCurrency: currency }))
      : [];
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: e.name,
    description: e.page?.hero?.text ?? e.summary,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web (Zoho CRM)",
    url: absoluteUrl(path),
    ...(e.icon ? { image: absoluteUrl(e.icon.src) } : {}),
    ...(e.marketplaceUrl ? { installUrl: e.marketplaceUrl } : {}),
    publisher: { "@type": "Organization", "@id": ORG_ID, name: "Insta Web Works" },
    ...(offers.length ? { offers } : {}),
    ...(e.rating && e.ratingCount
      ? { aggregateRating: { "@type": "AggregateRating", ratingValue: e.rating, ratingCount: e.ratingCount, bestRating: 5 } }
      : {}),
  };
}

/** FAQPage: only questions that have an answer (the others aren't shown either). */
export function faqSchema(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items
      .filter((f) => f.answer)
      .map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
}

/** Article (case study pages), with the client named in `about`. */
export function articleSchema(story: CaseStudy, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: story.title,
    description: story.summary,
    url: absoluteUrl(path),
    ...(story.screenshot ? { image: absoluteUrl(story.screenshot.src) } : story.logo ? { image: absoluteUrl(story.logo.src) } : {}),
    about: { "@type": "Organization", name: story.client },
    author: { "@type": "Organization", "@id": ORG_ID, name: "Insta Web Works" },
    publisher: { "@type": "Organization", "@id": ORG_ID, name: "Insta Web Works" },
  };
}

/** BlogPosting for a blog post. */
export function blogPostingSchema(post: BlogPost, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    ...(post.excerpt ? { description: post.excerpt } : {}),
    url: absoluteUrl(path),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    ...(post.mainImage ? { image: absoluteUrl(post.mainImage.src) } : {}),
    author: { "@type": "Organization", "@id": ORG_ID, name: "Insta Web Works" },
    publisher: { "@type": "Organization", "@id": ORG_ID, name: "Insta Web Works" },
  };
}

/** BreadcrumbList, from the same crumbs the page shows. */
export function breadcrumbSchema(crumbs: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: absoluteUrl(c.href) })),
  };
}

