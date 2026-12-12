import type { ComponentProps } from "react";
import type { PortableText } from "next-sanity";
/**
 * Content types for the mock phase (steps phases 1–6).
 * Shaped like the Sanity model in plan §7, so phase 7 can swap the local
 * files for Sanity queries without changing components.
 *
 * Rule: an optional field left empty (undefined or "") hides that item on the site.
 * Never fill a field with a guess (decision 4.4).
 *
 * Page singletons (homePage, servicesPage, …) are added when each page is built,
 * from that page's mocks and *-prompts.md.
 */

import type { IconName } from "@/components/Icon/icons";

// ---------- Shared field types ----------

/** Every image needs alt text (plan §7). */
export type Image = {
  src: string; // path under /public for the mock; Sanity asset in phase 7
  alt: string;
  width: number;
  height: number;
};

export type Link = {
  label: string; // starts with a verb for buttons; never "Submit" or "Read more"
  href: string;
};

/** SEO fields on every page and document. */
/** Privacy Policy / Terms (legal page template). Body is raw Portable Text from Sanity. */
export type LegalPage = {
  title: string;
  slug: string;
  body: ComponentProps<typeof PortableText>["value"];
  seo?: Seo;
};

// ---------- Blog ----------

export type BlogPage = {
  breadcrumb: string;
  hero: { eyebrow?: string; heading: string; highlight?: string; text?: string };
  categoryEyebrow?: string;
  seo?: Seo;
};

export type BlogCategory = {
  title: string;
  slug: string;
  parent?: string; // parent category slug
  path: string; // /blog/category/<parent>/<slug>/
  seo?: Seo;
};

export type BlogPost = {
  title: string;
  slug: string;
  publishedAt: string; // ISO date-time
  updatedAt?: string;
  excerpt?: string;
  categories: string[]; // category slugs, first = shown on cards
  mainImage?: Image;
  body: ComponentProps<typeof PortableText>["value"];
  seo?: Seo;
};

export type Seo = {
  title?: string; // ≤ 60 characters
  description?: string; // ≤ 155 characters
  socialImage?: Image;
};

export type SocialPlatform = "linkedin" | "youtube" | "facebook";

// ---------- Singletons ----------

export type Office = {
  name: string;
  address: string;
  role?: string; // About: what happens there
  map?: Image; // About: static map image; empty = no map shown
};

export type FooterColumn = {
  title: string;
  links: Link[];
};

export type SiteSettings = {
  logo: Image; // dark text, for light backgrounds
  logoOnDark: Image; // white text, for the footer
  partnerBadge: Image; // Zoho Authorized Partner badge
  homeLinkLabel: string; // accessible name of the logo link
  skipLinkLabel: string; // first link on every page, for keyboard users
  backToTopLabel?: string; // "Back to top" button (screen readers + tooltip); empty = no button
  nav: Link[];
  navLabel: string; // accessible name of the main nav
  menuLabel: string; // accessible name of the mobile menu
  openMenuLabel: string;
  closeMenuLabel: string;
  breadcrumbLabel: string; // accessible name of the breadcrumb nav
  breadcrumbHome: string; // first crumb, links to /
  callUsLabel: string; // minimal header (Health Check): "Call us" + phone
  headerCta: Link;
  mobileBookCta: Link;
  mobileMenu: {
    links: Link[]; // the 4 nav items + Contact (D3)
    ratingLabel: string; // after facts.marketplaceRating; hidden if no rating
  };
  footer: {
    tagline: string;
    columns: FooterColumn[];
    contactTitle: string;
    label: string; // accessible name of the footer nav
    copyright: string;
    legalLinks: Link[];
  };
  closingCta: {
    heading: string;
    text: string;
    button: Link;
    ratingLabel: string; // shown after facts.marketplaceRating; hidden if no rating
  };
  triangleMark: Image; // decorative IWW mark in navy heroes
  leadForm: LeadFormContent;
  offices: Office[]; // first one is shown in the footer
  email: string;
  phone?: string;
  showPhone?: boolean; // unticked = the phone is hidden everywhere
  social: { platform: SocialPlatform; url: string; label: string }[];
  defaultSeo: Seo;
};

/** Numbers and claims. Empty = hidden on the site. */
export type Facts = {
  extensionCount?: string;
  activeInstalls?: string;
  marketplaceRating?: string;
  clientsServed?: string;
  yearsInBusiness?: string;
  projectsDelivered?: string;
  responseTime?: string;
  partnerTier?: string;
  foundedYear?: string;
};

// ---------- Page singletons ----------

export type HomePage = {
  seo?: Seo;
  hero: {
    eyebrow?: Link; // optional pill above the H1 (e.g. to the AI band)
    heading: string; // first part of the H1
    highlight: string; // last words of the H1, in amber on their own line
    text: string; // may use {extensions} / {installs} from Facts
    textFallback?: string; // shown when a fact the text needs is empty
    link: Link; // "Book a Free Health Check →", jumps to the form
    reassurance: string; // "Free 30-min review · No obligation"
  };
  whatWeDo: {
    heading: string;
    text: string;
  };
  /** "AI for Zoho CRM" navy band after What we do; hidden when there is no heading. */
  ai?: {
    eyebrow?: string;
    heading?: string;
    highlight?: string;
    text?: string;
    steps?: { icon: IconName; title: string; text?: string }[];
    proof?: string;
    supporting?: string; // line under the proof, before the buttons
    button?: Link;
    buttonNote?: string;
    link?: Link; // second, outlined button
    tags?: string[]; // small line under the buttons, joined with " · "
  };
  extensions: {
    heading: string; // "{installs}" = facts.activeInstalls
    headingFallback: string; // used when the installs fact is empty
    text: string;
    allLinkLabel: string; // "{count}" = number of extensions
    featured: string[]; // extension slugs shown as cards
    customText: string;
    customLink: Link;
  };
  featuredCase: {
    label: string; // small indigo label, e.g. "Case study"
    caseSlug: string; // which case study to feature
    moreLink: Link; // "More case studies →"
  };
  whyIww: {
    heading: string;
    items: {
      icon: IconName;
      title: string;
      text: string; // may use {extensions} / {installs} from Facts
      textFallback?: string; // used if a fact in text is empty
    }[];
    process: string[]; // "Free Health Check → Fixed-price proposal → …"
    partnerLabel?: string; // small label on the partner strip; empty = hidden
    partnerText: string;
    partnerLink: Link;
  };
  /** Homepage FAQ above the closing CTA (user decision 2026-12-08; not in the mock). Empty = hidden. */
  faq?: { heading: string; ids: string[] };
  testimonialId: string; // section 8: which testimonial to show (hidden if it has no quote)
};

/** Navy hero used by inner pages (no form). */
export type PageHeroContent = {
  eyebrow?: string; // small amber label above the H1
  heading: string; // first part of the H1
  highlight?: string; // words of the H1 in amber
  headingEnd?: string; // words after the amber part, e.g. "by Insta Web Works"
  text: string;
  button?: Link;
  trustText?: string; // after the rating, e.g. "on Zoho Marketplace · Free 30-min review · No obligation"
  note?: string; // small plain line under the button (no rating)
  link?: Link; // white text link instead of a button (404)
};

export type ServicesPage = {
  seo?: Seo;
  breadcrumb: string; // "Services"
  hero: PageHeroContent;
  areas: {
    heading: string;
    text: string;
    partnerLabel?: string; // small label on the partner strip; empty = hidden
    partnerText: string;
    partnerLink: Link;
  };
  whyUs: {
    heading: string;
    points: { title: string; text: string; textFallback?: string }[]; // text may use {extensions} {installs} {rating}
    ratingLabel: string; // after the rating, next to the partner badge
    caseLabel: string; // "Case study"
    caseSlug: string;
  };
  pricing: {
    heading: string;
    text: string;
    helpText: string; // "Not sure what you need?"
    helpLink: Link;
  };
  faq: {
    heading: string;
    ids: string[];
  };
};

export type ExtensionsPage = {
  seo?: Seo;
  breadcrumb: string; // "Extensions"
  hero: PageHeroContent; // shows the proof row (facts) instead of a trust line
  all: {
    id: string; // anchor for the hero button
    heading: string;
    groups: { category: ExtensionCategory; label: string }[];
  };
  compare: {
    heading: string;
    text: string;
    slugs: string[]; // storage extensions in the table
    customText: string;
    customLink: Link;
  };
};

export type CaseStudiesPage = {
  seo?: Seo;
  breadcrumb: string; // "Case Studies"
  hero: PageHeroContent;
  stories: {
    heading: string;
    featuredSlug: string; // shown as the wide card; the rest are small cards
  };
};

export type PartnersPage = {
  seo?: Seo;
  breadcrumb: string; // "For Zoho Partners"
  hero: PageHeroContent;
  build: { heading: string; text: string; items: { icon: IconName; title: string; text: string }[] };
  process: {
    heading: string;
    facts: { label: string; value?: string }[]; // empty value = hidden (e.g. unconfirmed rate)
    link: Link;
  };
  tools: { heading: string; text: string; slugs: string[] };
};

/** Form hero copy (Health Check, Contact). Trust line labels come from ServicesPage.pillarTemplate. */
export type FormHeroContent = {
  eyebrow?: string;
  heading: string;
  highlight: string;
  text: string;
  formTitle?: string; // step 1 card title; default = Site settings
  formNote?: string; // under the Continue button
};

export type HealthCheckPage = {
  seo?: Seo;
  hero: FormHeroContent;
  whatYouGet: { heading: string; text: string; items: { icon: IconName; title: string; text: string }[] };
  whoFor: { heading: string; statements: string[]; note: string };
  next: { heading: string };
  testimonialId: string;
  faq: { heading: string; ids: string[] };
};

export type AboutPage = {
  seo?: Seo;
  breadcrumb: string;
  hero: PageHeroContent;
  story: {
    label: string;
    heading: string;
    paragraphs: { text: string; textFallback?: string }[]; // text may use {founded}… via fillFacts keys
    beliefsLabel: string;
    beliefs: { title: string; text: string }[];
  };
  numbers: {
    heading: string;
    items: { value?: string; suffix?: string; label: string }[]; // empty value = hidden
    certificationsLabel: string;
    certifications: string[]; // only ones IWW holds; empty = line hidden
  };
  team: {
    heading: string;
    text: string;
    ids: string[]; // team members; only those with a name are shown
  };
  offices: { heading: string };
};

export type ContactPage = {
  seo?: Seo;
  breadcrumb: string;
  hero: FormHeroContent & { textFallback: string }; // text may use {response}
  reach: {
    heading: string;
    talkTitle: string;
    hours?: string; // unconfirmed = hidden
    supportLink?: Link; // existing clients; empty URL = hidden
    vendorText?: string; // "Selling services to us? Please email {email} instead."; hidden until the address exists
    vendorEmail?: string;
  };
  next: { heading: string };
  faq: { heading: string; ids: string[] };
};

// ---------- Repeatable types ----------
// Card fields (step 3.9). Page-specific fields are added when the page that uses them is built.

export type ServicePillar = {
  slug: string;
  title: string;
  icon: IconName;
  problem: string; // short question on the homepage, e.g. "Starting fresh or moving systems?"
  summary: string; // one line on the homepage card
  tag?: string; // highlights the card (homepage + Services hub) with this word in an amber pill, e.g. "New"; empty = plain
  bestFor: string; // "Best for: …" line on the Services hub card
  capabilities: string[]; // 3 short lines on the Services hub card
  exploreLinkLabel: string; // Services hub link, e.g. "Explore implementation →"
  seo?: Seo;
  /** Copy written by the build team, not from a mock: IWW must review it (backlog M11). */
  draft?: boolean;
  page: ServicePillarPage;
};

/** Pillar page copy (03-service-pillar). Shared labels live in ServicesPage.pillarTemplate. */
export type ServicePillarPage = {
  hero: {
    heading: string; // H1 before the amber word(s)
    highlight: string; // amber, e.g. "development"
    text: string; // may use {extensions}
    textFallback: string; // used while a fact in text is empty
  };
  formNeed: string; // preset "What do you need?" value; must be one of leadForm.needOptions
  whoFor: string[]; // 4 statements
  build: {
    heading: string;
    text: string;
    items: { icon: IconName; title: string; text: string }[]; // 4
  };
  proof?: {
    caseSlug: string; // hidden if the story has no confirmed title
    testimonialId: string; // hidden if the quote is not confirmed
  };
  pricing: {
    text: string; // "{price}" = price below
    price?: string; // unconfirmed = empty = pillarTemplate.pricingFallback is shown
  };
  faq: {
    heading: string;
    ids: string[]; // questions without an answer are hidden; no answers = no FAQ section
  };
};

export type ExtensionCategory = "file-storage" | "data-tools" | "developer-partner-tools";

export type Extension = {
  slug: string;
  name: string; // always "[Product] for Zoho CRM"
  category: ExtensionCategory;
  summary?: string; // one-line benefit; empty = hidden
  icon?: Image; // empty = initials tile (never invent a logo)
  initials: string; // shown on the tile when there is no icon
  price?: string; // e.g. "From $10/month"; empty = hidden (never invent)
  rating?: string; // Zoho Marketplace average, e.g. "4.5"; hidden unless ratingCount ≥ MIN_RATINGS
  ratingCount?: number; // number of ratings on the Zoho Marketplace
  marketplaceUrl?: string;
  comingSoon?: boolean;
  popular?: boolean; // "Most popular" badge on the homepage card; at most one extension (getExtensions)
  newArrival?: boolean; // "New arrival" badge on the homepage card; at most one extension (getExtensions)
  plans?: Plan[]; // extension page pricing cards
  planFeatures?: string[]; // listed in every plan card
  shortName?: string; // comparison table header, e.g. "WorkDrive"
  bestIfYouUse?: string; // comparison table, e.g. "Zoho WorkDrive"
  docsUrl?: string; // user manual / setup guide; empty = "Documentation" links hidden
  guides?: string; // blog category slug; its posts show as “Guides and articles”
  seo?: Seo;
  page?: ExtensionPageContent; // detail page sections; each empty section is hidden
};

/** Extension detail page (05-extension-detail). Shared labels: ExtensionsPage.detail. */
export type ExtensionPageContent = {
  hero?: {
    highlight?: string; // amber start of the H1; default = the name without " for Zoho CRM"
    text?: string; // default = summary
    trialLabel?: string; // coral button to the Marketplace listing, e.g. "Start free 10-day trial"
    note?: string; // small line under the button
    screenshot?: Image; // real screenshot only; empty = the hero has no right column
  };
  problems?: {
    heading: string;
    withoutLabel: string;
    withLabel: string;
    items: { problem: string; fix: string }[];
  };
  demo?: {
    heading: string; // shown with the video
    text: string;
    videoUrl?: string; // empty = no video; the steps get their own heading
    stepsHeading: string; // "Set up in 3 steps"
    steps: ProcessStep[];
  };
  features?: {
    heading: string;
    items: { icon: IconName; title: string; text: string }[];
  };
  pricing?: {
    heading: string;
    text: string;
    note: string; // under the button
    currency?: string; // unconfirmed = empty = "Prices in …" not shown
  };
  reviews?: {
    heading: string;
    ratingLabel: string; // after the rating
    ids: string[]; // testimonials; hidden until the review text is copied in
    allLinkLabel: string; // to the Marketplace listing
  };
  faq?: {
    heading: string;
    ids: string[];
  };
  customText?: string; // custom-work banner line; default in ExtensionsPage.detail
};

/** Extension plan card (05-extension-detail section 6). */
export type Plan = {
  id: string;
  label: string; // e.g. "Monthly"
  price?: string; // e.g. "$10"; empty = the plan is hidden
  period: string; // e.g. "/month"
  note?: string; // e.g. "Billed monthly · cancel anytime"
  badge?: string; // e.g. "Save 16%"
  highlight?: boolean; // indigo border; shown first on mobile
};

/** One step of a process timeline (pillar, Partners, Health Check, Contact). */
export type ProcessStep = {
  name: string;
  timing?: string; // unconfirmed (e.g. [[within 48 hours]]) = empty = not shown
  text: string;
};

/** 2-step lead form + success/booking state (hero mocks, D1, D2, docs/08 §6). */
export type LeadFormContent = {
  title: string; // default step 1 card title; a page can override it
  stepLabel: string; // "Step {n} of 2"
  // Step 1
  nameLabel: string;
  emailLabel: string;
  needLabel: string;
  needOptions: string[];
  /** Links can preset "What do you need?" with ?need=<key>, e.g. /contact/?need=partner. */
  needPresets: Record<string, string>;
  /** First, empty choice in every dropdown, e.g. "Choose one". */
  choosePrompt: string;
  continueLabel: string;
  // Step 2 (D1)
  backLabel: string;
  step2Title: string;
  companyLabel: string;
  zohoLabel: string;
  zohoOptions: string[];
  teamSizeLabel: string;
  teamSizeOptions: string[];
  timelineLabel: string;
  timelineOptions: string[];
  budgetLabel: string;
  budgetOptions: string[]; // empty = the budget field is hidden (ranges not confirmed)
  messageLabel: string;
  submitLabel: string;
  privacyNote: string;
  errors: {
    name: string;
    email: string;
    need: string;
    company: string;
    zoho: string;
    teamSize: string;
    timeline: string;
  };
  // Success + booking (D2). The calendar is a stand-in until Zoho Bookings (step 7.17).
  success: {
    title: string;
    text: string;
    prevMonthLabel: string;
    nextMonthLabel: string;
    slots: string[];
    timeZoneNote: string;
    confirmLabel: string;
    fallback: string; // may use {response} (facts.responseTime)
    fallbackNoFact: string; // used while the response time is unconfirmed
    booked: string; // "{date}" and "{time}" are filled in
  };
};

/** Price column (02-services-hub section 5, How we price). */
export type PriceTier = {
  id: string;
  title: string;
  price?: string; // unconfirmed = empty = no price shown
  text: string;
};

export type CaseStudy = {
  slug: string;
  client: string;
  title?: string; // unconfirmed headline = empty = the card is hidden
  summary?: string;
  logo?: Image;
  industry?: string; // label line, e.g. "Trades"
  service?: string; // label line, e.g. "Implement & Migrate"
  headlineResult?: string; // unconfirmed metric = empty = hidden
  screenshot?: Image; // featured card + story page; demo data, never a real client screen
  seo?: Seo;
  page?: CaseStudyPageContent; // story page sections; each empty section is hidden
};

/** Case study page (07-case-study-detail). Shared labels: CaseStudiesPage.detail. */
export type CaseStudyPageContent = {
  highlight?: string; // words of the title shown in amber, e.g. "streamlined quoting"
  services?: string[]; // hero + "At a glance"; default = [service]
  glance?: { label: string; value?: string }[]; // empty value = row hidden
  challenge?: { heading: string; paragraphs: string[] };
  solution?: {
    heading: string;
    items: { icon: IconName; title: string; text: string }[];
    tech: string[];
  };
  results?: {
    heading: string;
    items: { metric?: string; text: string }[]; // metric needs written client approval; empty = hidden
  };
  testimonialId?: string;
};

export type Testimonial = {
  id: string;
  quote?: string; // must be word-for-word; empty = the testimonial is hidden
  name?: string; // empty = hidden (e.g. an unconfirmed contact name)
  role?: string;
  company?: string;
  photo?: Image; // only an approved photo; otherwise initials are shown
  logo?: Image; // company logo (case study quote)
  stars?: number; // reviews: number of filled stars
  source?: string; // reviews: e.g. "Zoho Marketplace review · Jan 2026"
};

export type Faq = {
  id: string;
  question: string;
  answer?: string; // empty = the question is hidden
};

export type TeamMember = {
  id: string;
  name: string;
  role?: string;
  photo?: Image;
};

export type ClientLogo = {
  id: string;
  name: string;
  logo: Image;
};
