import { absoluteUrl } from "@/lib/seo";
import {
  getCaseStudies,
  getExtensions,
  getFacts,
  getServicePillars,
  getSiteSettings,
} from "@/sanity/content";

/**
 * llms.txt (8.4, docs/08 §7): a plain-text summary of who IWW is, its services, extensions,
 * locations and key URLs, for AI assistants. Built from Sanity; unconfirmed facts are left out.
 */
export async function GET() {
  const [settings, facts, pillars, extensions, stories] = await Promise.all([
    getSiteSettings(),
    getFacts(),
    getServicePillars(),
    getExtensions(),
    getCaseStudies(),
  ]);
  const line = (label: string, path: string, text?: string) => `- [${label}](${absoluteUrl(path)})${text ? `: ${text}` : ""}`;
  const proof = [
    facts.extensionCount && `${facts.extensionCount} Zoho Marketplace extensions`,
    facts.activeInstalls && `${facts.activeInstalls} installs on Zoho Marketplace`,
    facts.marketplaceRating && `${facts.marketplaceRating} rating on Zoho Marketplace`,
  ].filter(Boolean);

  const text = [
    "# Insta Web Works",
    "",
    `> Zoho Authorized Partner working with businesses worldwide, mainly in the US, Europe and Australia (head office in Melbourne, Australia). Zoho CRM implementation, customisation, integration and support, plus our own Zoho Marketplace extensions.${proof.length ? ` ${proof.join(" · ")}.` : ""}`,
    "",
    "## Services",
    ...pillars.map((p) => line(p.title, `/services/${p.slug}/`, p.summary)),
    line("For Zoho partners", "/partners/", "White-label Zoho development under your brand"),
    line("Free Zoho CRM Health Check", "/health-check/", "A free 30-minute review of your Zoho CRM"),
    "",
    "## Zoho CRM extensions",
    ...extensions.map((e) => line(e.name, `/extensions/${e.slug}/`, [e.summary, e.comingSoon ? "coming soon" : ""].filter(Boolean).join(" — "))),
    "",
    "## Case studies",
    ...stories.map((s) => line(s.title ?? s.client, `/case-studies/${s.slug}/`, s.summary)),
    "",
    "## Offices",
    ...settings.offices.map((o) => `- ${o.name}: ${o.address}`),
    "",
    "## Contact",
    `- Email: ${settings.email}`,
    ...(settings.phone ? [`- Phone: ${settings.phone}`] : []),
    line("Contact page", "/contact/"),
    line("About us", "/about/"),
    "",
  ].join("\n");

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
