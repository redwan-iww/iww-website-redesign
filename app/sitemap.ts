import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";
import { getCaseStudies, getExtensions, getServicePillars } from "@/sanity/content";

/** sitemap.xml (8.4): every public page, from Sanity. No Studio, API, test or thank-you pages. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pillars, extensions, stories] = await Promise.all([getServicePillars(), getExtensions(), getCaseStudies()]);
  const pages: [string, number][] = [
    ["/", 1],
    ["/services/", 0.9],
    ["/health-check/", 0.9],
    ["/extensions/", 0.8],
    ["/case-studies/", 0.7],
    ["/partners/", 0.7],
    ["/about/", 0.6],
    ["/contact/", 0.6],
    ["/privacy-policy/", 0.2],
    ["/terms-conditions/", 0.2],
    ["/general-privacy-policy/", 0.2],
    ["/general-terms-of-service/", 0.2],
    ...pillars.map((p): [string, number] => [`/services/${p.slug}/`, 0.8]),
    ...extensions.map((e): [string, number] => [`/extensions/${e.slug}/`, 0.6]),
    ...stories.map((s): [string, number] => [`/case-studies/${s.slug}/`, 0.5]),
  ];
  return pages.map(([path, priority]) => ({ url: absoluteUrl(path), priority }));
}
