import { cacheLife, cacheTag } from "next/cache";
import { draftMode } from "next/headers";
import { client, previewClient } from "./lib/client";
import type {
  AboutPage,
  BlogCategory,
  BlogPage,
  BlogPost,
  CaseStudiesPage,
  CaseStudy,
  ClientLogo,
  ContactPage,
  Extension,
  ExtensionsPage,
  Facts,
  Faq,
  HealthCheckPage,
  HomePage,
  LegalPage,
  PartnersPage,
  PriceTier,
  ProcessStep,
  ServicePillar,
  ServicesPage,
  SiteSettings,
  Testimonial,
} from "./types";

/**
 * The only way components read content (step 7.10). All published documents are fetched
 * in one cached query (tag "sanity"; the publish webhook revalidates it, step 7.11) and
 * converted back to the shapes in ./types, so components didn't change when content/ went.
 *
 * Conversions: image → { src, alt, width, height } · slug → string · reference → the
 * target's slug (pillars, extensions, case studies) or its document id (FAQs, testimonials…).
 */

type Raw = Record<string, unknown>;
type Dataset = { docs: Raw[]; assets: Map<string, { url: string; width: number; height: number }> };

const QUERY = `{
  "docs": *[!(_id in path("_.**")) && _type in $types],
  "assets": *[_type == "sanity.imageAsset"]{ _id, url, "w": metadata.dimensions.width, "h": metadata.dimensions.height }
}`;
const TYPES = [
  "siteSettings", "facts", "homePage", "servicesPage", "extensionsPage", "caseStudiesPage", "partnersPage",
  "healthCheckPage", "aboutPage", "contactPage", "servicePillar", "extension", "caseStudy", "testimonial",
  "faq", "teamMember", "clientLogo", "legalPage", "blogPost", "blogCategory", "blogPage",
];

async function fetchDataset(): Promise<Dataset> {
  "use cache";
  cacheTag("sanity");
  cacheLife("max");
  type Result = { docs: Raw[]; assets: { _id: string; url: string; w: number; h: number }[] };
  // no-store: skip Next's fetch cache, which is kept in .next/cache across builds (also on
  // Vercel) and served an old answer to a fresh build. "use cache" above already caches the
  // result until the publish webhook clears the "sanity" tag.
  const res = await client.fetch<Result>(QUERY, { types: TYPES }, { cache: "no-store" });
  return { docs: res.docs, assets: new Map(res.assets.map((a) => [a._id, { url: a.url, width: a.w, height: a.h }])) };
}

async function dataset() {
  let preview = false;
  try {
    preview = (await draftMode()).isEnabled;
  } catch {
    // Build-time code (generateStaticParams) has no request, so no draft mode: published content.
  }
  return preview ? fetchDrafts() : fetchDataset();
}

/** Draft mode (drafts perspective returns drafts in place of published documents): never cached, so editors see their latest unpublished change. */
async function fetchDrafts(): Promise<Dataset> {
  type Result = { docs: Raw[]; assets: { _id: string; url: string; w: number; h: number }[] };
  const res = await previewClient.fetch<Result>(QUERY, { types: TYPES });
  return { docs: res.docs, assets: new Map(res.assets.map((a) => [a._id, { url: a.url, width: a.w, height: a.h }])) };
}

// ---------- converting Sanity values back to the site's shapes ----------

const SYSTEM = new Set(["_id", "_type", "_rev", "_createdAt", "_updatedAt", "_key", "_system"]);

function keyOf(doc: Raw | undefined): string | undefined {
  if (!doc) return undefined;
  const slug = doc.slug as { current?: string } | undefined;
  return slug?.current ?? (doc._id as string).replace(/^drafts\./, "");
}

function convert(value: unknown, data: Dataset, byId: Map<string, Raw>): unknown {
  if (Array.isArray(value)) return value.map((v) => convert(v, data, byId)).filter((v) => v !== undefined);
  if (!value || typeof value !== "object") return value;
  const v = value as Raw;
  // Image with an asset
  const asset = v.asset as { _ref?: string } | undefined;
  if (asset?._ref) {
    const a = data.assets.get(asset._ref);
    if (!a) return undefined;
    return { src: a.url, alt: (v.alt as string) ?? "", width: a.width, height: a.height };
  }
  // Reference
  if (typeof v._ref === "string") return keyOf(byId.get(v._ref));
  // Slug
  if (v._type === "slug") return v.current;
  const out: Raw = {};
  for (const [k, val] of Object.entries(v)) {
    if (SYSTEM.has(k)) continue;
    out[k] = convert(val, data, byId);
  }
  return out;
}

async function load() {
  const data = await dataset();
  const byId = new Map(data.docs.map((d) => [(d._id as string).replace(/^drafts\./, ""), d]));
  const docs = (type: string) =>
    data.docs.filter((d) => d._type === type).map((d) => ({ id: keyOf(d)!, ...(convert(d, data, byId) as Raw) }));
  const one = (type: string) => docs(type)[0] ?? {};
  return { docs, one };
}

/** Rename keys at a path, e.g. rename(page.faq, "items", "ids"). */
function rename(o: Raw | undefined, from: string, to: string) {
  if (!o || !(from in o)) return;
  o[to] = o[from];
  delete o[from];
}

/**
 * Lists follow each document's "order" field. Until editors set it, this fallback order is used (Sanity itself returns documents in id order).
 */
const MOCK_ORDER: Record<string, string[]> = {
  extension: ["workdrive", "workdrive-core", "sharepoint", "onedrive", "dropbox", "attachment-backup", "google-address-toolkit", "shopify", "easy-mysql-sync", "easy-email", "deluge-code-backup"],
  caseStudy: ["furlong-painting", "beri", "study-village"],
};

function byOrder<T extends Raw>(type: string, list: T[]): T[] {
  const fallback = MOCK_ORDER[type] ?? [];
  const pos = (d: T) => (typeof d.order === "number" ? d.order : 1000 + fallback.indexOf(String(d.slug)));
  return [...list].sort((a, b) => pos(a) - pos(b));
}

// ---------- getters (same names and return types as the mock phase) ----------

export async function getSiteSettings(): Promise<SiteSettings> {
  const s = (await load()).one("siteSettings") as Raw;
  const form = s.leadForm as Raw;
  form.needPresets = Object.fromEntries(((form.needPresets as Raw[]) ?? []).map((p) => [p.key, p.option]));
  for (const k of ["budgetOptions", "needOptions", "zohoOptions", "teamSizeOptions", "timelineOptions"]) form[k] ??= [];
  // "Show phone number" unticked: the phone is hidden everywhere it would appear.
  if (s.showPhone !== true) delete s.phone;
  return s as unknown as SiteSettings;
}

/**
 * The extension count is not typed in: it is the number of extension documents that are
 * not "coming soon" (= published on the Zoho Marketplace), so the count, the list and every
 * "{extensions}" text always agree.
 */
export async function getFacts(): Promise<Facts> {
  const { one, docs } = await load();
  const count = (docs("extension") as Raw[]).filter((e) => !e.comingSoon).length;
  return { ...(one("facts") as Facts), extensionCount: count ? String(count) : undefined };
}

export async function getClientLogos(): Promise<ClientLogo[]> {
  const logos = (await load()).docs("clientLogo") as (ClientLogo & { order?: number })[];
  return logos.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export async function getServicePillars(): Promise<ServicePillar[]> {
  const pillars = (await load()).docs("servicePillar") as Raw[];
  for (const p of pillars) {
    const page = p.page as Raw;
    const proof = page?.proof as Raw;
    rename(proof, "caseRef", "caseSlug");
    rename(proof, "testimonialRef", "testimonialId");
    rename(page?.faq as Raw, "items", "ids");
  }
  // Order as on the site (homepage and Services hub cards).
  // AI for Zoho CRM is a separate 5th service, listed second everywhere (user decisions 2026-12-08).
  const order = ["implement-migrate", "ai-for-zoho-crm", "customize-develop", "integrate-automate", "support-training"];
  return (pillars as unknown as ServicePillar[]).sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
}

/** A Marketplace rating is shown only when this many people have rated (one 5.0 says little). */
export const MIN_RATINGS = 3;

export async function getExtensions(): Promise<Extension[]> {
  const list = byOrder("extension", (await load()).docs("extension") as Raw[]);
  let popularSeen = false;
  let newSeen = false;
  for (const e of list) {
    // One "Most popular" badge at most: the first ticked extension in order keeps it.
    if (e.popular === true && !popularSeen && !e.comingSoon) popularSeen = true;
    else delete e.popular;
    // Same for "New arrival"; a card shows one badge, so "Most popular" wins on the same card.
    if (e.newArrival === true && !newSeen && !e.comingSoon && !e.popular) newSeen = true;
    else delete e.newArrival;
    if (!(typeof e.ratingCount === "number" && e.ratingCount >= MIN_RATINGS)) {
      delete e.rating;
      delete e.ratingCount;
    }
    const page = e.page as Raw | undefined;
    rename(page?.reviews as Raw, "items", "ids");
    rename(page?.faq as Raw, "items", "ids");
  }
  return list as unknown as Extension[];
}

/** Only stories with a confirmed title are shown. */
export async function getCaseStudies(): Promise<CaseStudy[]> {
  const list = byOrder("caseStudy", (await load()).docs("caseStudy") as Raw[]);
  for (const c of list) rename(c.page as Raw, "testimonialRef", "testimonialId");
  return (list as unknown as CaseStudy[]).filter((story) => story.title);
}

/** Only testimonials with a confirmed quote are shown. */
export async function getTestimonials(): Promise<Testimonial[]> {
  return ((await load()).docs("testimonial") as unknown as Testimonial[]).filter((t) => t.quote);
}

/** FAQs by id, in the order given. Questions without an answer are left out. */
export async function getFaqs(ids: string[]): Promise<Faq[]> {
  const all = (await load()).docs("faq") as unknown as Faq[];
  return ids.map((id) => all.find((f) => f.id === id)).filter((f): f is Faq => Boolean(f?.answer));
}

export async function getServicePricing(): Promise<PriceTier[]> {
  const page = (await load()).one("servicesPage") as Raw;
  return ((page.pricing as Raw)?.tiers as PriceTier[]) ?? [];
}

export type ProcessName = "project" | "partner" | "healthCheck" | "contact";

export async function getProcessSteps(name: ProcessName): Promise<ProcessStep[]> {
  const { one } = await load();
  const path: Record<ProcessName, [string, string, string]> = {
    project: ["servicesPage", "pillarTemplate", "projectSteps"],
    partner: ["partnersPage", "process", "steps"],
    healthCheck: ["healthCheckPage", "next", "steps"],
    contact: ["contactPage", "next", "steps"],
  };
  const [type, group, field] = path[name];
  return (((one(type) as Raw)[group] as Raw)?.[field] as ProcessStep[]) ?? [];
}

export async function getHomePage(): Promise<HomePage> {
  const p = (await load()).one("homePage") as Raw;
  rename(p.featuredCase as Raw, "caseRef", "caseSlug");
  rename(p, "testimonialRef", "testimonialId");
  rename(p.faq as Raw, "items", "ids");
  return p as unknown as HomePage;
}

export async function getServicesPage(): Promise<ServicesPage> {
  const p = (await load()).one("servicesPage") as Raw;
  rename(p.whyUs as Raw, "caseRef", "caseSlug");
  rename(p.faq as Raw, "items", "ids");
  return p as unknown as ServicesPage;
}

export async function getExtensionsPage(): Promise<ExtensionsPage> {
  const p = (await load()).one("extensionsPage") as Raw;
  rename(p.compare as Raw, "items", "slugs");
  return p as unknown as ExtensionsPage;
}

export async function getCaseStudiesPage(): Promise<CaseStudiesPage> {
  const p = (await load()).one("caseStudiesPage") as Raw;
  rename(p.stories as Raw, "featuredRef", "featuredSlug");
  return p as unknown as CaseStudiesPage;
}

export async function getPartnersPage(): Promise<PartnersPage> {
  const p = (await load()).one("partnersPage") as Raw;
  rename(p.tools as Raw, "items", "slugs");
  return p as unknown as PartnersPage;
}

export async function getHealthCheckPage(): Promise<HealthCheckPage> {
  const p = (await load()).one("healthCheckPage") as Raw;
  rename(p, "testimonialRef", "testimonialId");
  rename(p.faq as Raw, "items", "ids");
  return p as unknown as HealthCheckPage;
}

export async function getAboutPage(): Promise<AboutPage> {
  const [{ one }, facts] = await Promise.all([load(), getFacts() as Promise<Raw>]);
  const p = one("aboutPage") as Raw;
  const numbers = p.numbers as Raw;
  // Numbers point at Facts fields; an empty fact hides that number.
  numbers.items = ((numbers.items as Raw[]) ?? []).map((n) => ({ value: facts[n.fact as string], suffix: n.suffix, label: n.label }));
  numbers.certifications ??= [];
  const team = p.team as Raw;
  rename(team, "members", "ids");
  team.ids ??= [];
  return p as unknown as AboutPage;
}

/** Privacy Policy / Terms by slug. The body stays as raw Portable Text (it needs its _type and _key values). */
export async function getLegalPage(slug: string): Promise<LegalPage | undefined> {
  const [data, { docs }] = await Promise.all([dataset(), load()]);
  const page = docs("legalPage").find((d) => (d as Raw).slug === slug);
  const raw = data.docs.find((d) => d._type === "legalPage" && (d.slug as { current?: string } | undefined)?.current === slug);
  if (!page || !raw) return undefined;
  return { ...page, body: (raw.body as LegalPage["body"]) ?? [] } as unknown as LegalPage;
}

// ---------- Blog ----------

/** Raw (unconverted) documents of a type by slug: Portable Text needs its _type and _key values. */
async function rawBySlug(type: string) {
  const data = await dataset();
  return new Map(
    data.docs.filter((d) => d._type === type).map((d) => [(d.slug as { current?: string } | undefined)?.current ?? "", d]),
  );
}

export async function getBlogPage(): Promise<BlogPage> {
  return (await load()).one("blogPage") as unknown as BlogPage;
}

/** Categories with their URL (a sub-category sits under its parent). */
export async function getBlogCategories(): Promise<BlogCategory[]> {
  const cats = (await load()).docs("blogCategory") as Raw[];
  const bySlug = new Map(cats.map((c) => [c.slug as string, c]));
  const path = (c: Raw): string => {
    const parent = c.parent ? bySlug.get(c.parent as string) : undefined;
    return parent ? `${path(parent)}${c.slug}/` : `/blog/category/${c.slug}/`;
  };
  return cats.map((c) => ({ ...c, path: path(c) }) as unknown as BlogCategory);
}

/** Posts, newest first. Body stays raw Portable Text. */
export async function getBlogPosts(): Promise<BlogPost[]> {
  const [{ docs }, raw] = await Promise.all([load(), rawBySlug("blogPost")]);
  return (docs("blogPost") as Raw[])
    .filter((p) => p.title && p.slug && p.publishedAt)
    .map((p) => ({ ...p, categories: (p.categories as string[] | undefined) ?? [], body: (raw.get(p.slug as string)?.body as BlogPost["body"]) ?? [] }) as unknown as BlogPost)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getContactPage(): Promise<ContactPage> {
  const p = (await load()).one("contactPage") as Raw;
  rename(p.faq as Raw, "items", "ids");
  return p as unknown as ContactPage;
}

/**
 * Fill {extensions}, {installs}, {rating} … in a text from Facts.
 * Returns undefined if any fact it needs is empty (so the caller can hide or fall back;
 * never shows a half-filled sentence).
 */
export function fillFacts(text: string, facts: Facts): string | undefined {
  const map: Record<string, string | undefined> = {
    extensions: facts.extensionCount,
    installs: facts.activeInstalls,
    rating: facts.marketplaceRating,
    clients: facts.clientsServed,
    years: facts.yearsInBusiness,
    projects: facts.projectsDelivered,
    response: facts.responseTime,
    founded: facts.foundedYear,
  };
  let missing = false;
  const out = text.replace(/\{(\w+)\}/g, (_, key: string) => {
    const value = map[key];
    if (!value) missing = true;
    return value ?? "";
  });
  return missing ? undefined : out;
}
