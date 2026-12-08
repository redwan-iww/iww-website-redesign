import { defineField, defineType } from "sanity";
import { FACT_NOTE, iconItems, img, link, links, list, obj, ref, refs, seo, steps, str, strings, txt } from "./helpers";

/**
 * Singletons: Site settings, Facts and one document per page (plan §7).
 * Each has a fixed document id (see sanity/structure.ts), so there is only ever one.
 */

const pageHero = (name = "hero") =>
  obj(name, [
    str("eyebrow", { description: "Small amber label above the H1." }),
    str("heading", { required: true }),
    str("highlight", { description: "Amber word(s)." }),
    str("headingEnd", { description: "Words after the amber part." }),
    txt("text"),
    link("button"),
    str("trustText", { description: "After the rating, e.g. “on Zoho Marketplace · Free 30-min review”." }),
    str("note", { description: "Small line under the button." }),
    link("link", { description: "Text link instead of a button." }),
  ]);

const formHero = () =>
  obj("hero", [
    str("eyebrow"),
    str("heading", { required: true }),
    str("highlight"),
    txt("text", { description: "May use {response} (Facts → response time)." }),
    txt("textFallback", { description: "Used while a fact in the text is empty." }),
    str("formTitle"),
    str("formNote"),
  ]);

const faqBlock = () => obj("faq", [str("heading"), refs("items", "faq", { title: "Questions", description: "Questions without an answer are hidden." })]);

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  groups: [
    { name: "brand", title: "Brand", default: true },
    { name: "nav", title: "Navigation" },
    { name: "footer", title: "Footer & contact" },
    { name: "form", title: "Lead form" },
    { name: "labels", title: "Labels" },
  ],
  fields: [
    { ...img("logo", { required: true }), group: "brand" },
    { ...img("logoOnDark", { title: "Logo on dark", required: true }), group: "brand" },
    { ...img("partnerBadge", { required: true }), group: "brand" },
    // Decorative (screen readers skip it), so its alt text stays empty on purpose.
    defineField({
      name: "triangleMark",
      title: "Triangle mark (decorative)",
      type: "image",
      group: "brand",
      fields: [defineField({ name: "alt", type: "string", description: "Leave empty: the mark is decorative." })],
      validation: (r) => r.required(),
    }),
    { ...seo(), name: "defaultSeo", title: "Default SEO", group: "brand" },
    { ...links("nav"), group: "nav" },
    { ...link("headerCta", { title: "Header button" }), group: "nav" },
    { ...link("mobileBookCta", { title: "Mobile “Book” button" }), group: "nav" },
    { ...obj("mobileMenu", [links("links"), str("ratingLabel")]), group: "nav" },
    ...["homeLinkLabel", "skipLinkLabel", "navLabel", "menuLabel", "openMenuLabel", "closeMenuLabel", "breadcrumbLabel", "breadcrumbHome", "callUsLabel", "backToTopLabel"].map((n) => ({
      ...str(n),
      group: "labels",
    })),
    {
      ...obj("footer", [
        txt("tagline", { rows: 2 }),
        list("columns", [str("title"), links("links")], { preview: "title" }),
        str("contactTitle"),
        str("label"),
        str("copyright"),
        links("legalLinks"),
      ]),
      group: "footer",
    },
    { ...obj("closingCta", [str("heading"), str("text"), link("button"), str("ratingLabel")]), group: "footer" },
    {
      ...list("offices", [str("name", { required: true }), str("address", { required: true }), str("role"), img("map")], { preview: "name", description: "The first office is shown in the footer." }),
      group: "footer",
    },
    { ...str("email", { required: true }), group: "footer" },
    { ...str("phone", { description: "e.g. +61 422 398 067. " + FACT_NOTE }), group: "footer" },
    {
      ...defineField({
        name: "showPhone",
        title: "Show phone number on the site",
        type: "boolean",
        description: "Untick to hide the phone everywhere (footer, menu, Contact page) without deleting it.",
        initialValue: true,
      }),
      group: "footer",
    },
    {
      ...list(
        "social",
        [
          defineField({ name: "platform", type: "string", options: { list: ["linkedin", "youtube", "facebook"] } }),
          str("url"),
          str("label"),
        ],
        { preview: "platform" },
      ),
      group: "footer",
    },
    {
      ...obj("leadForm", [
        str("title"),
        str("stepLabel", { description: "“{n}” = step number." }),
        str("nameLabel"),
        str("emailLabel"),
        str("needLabel"),
        strings("needOptions"),
        str("choosePrompt", { description: "First, empty choice in every dropdown, e.g. “Choose one”." }),
        list("needPresets", [str("key", { description: "Used in links: /contact/?need=<key>" }), str("option")], { preview: "key" }),
        str("continueLabel"),
        str("backLabel"),
        str("step2Title"),
        str("companyLabel"),
        str("zohoLabel"),
        strings("zohoOptions"),
        str("teamSizeLabel"),
        strings("teamSizeOptions"),
        str("timelineLabel"),
        strings("timelineOptions"),
        str("budgetLabel"),
        strings("budgetOptions", { description: "Empty = the budget field is hidden." }),
        str("messageLabel"),
        str("submitLabel"),
        str("privacyNote"),
        obj("errors", ["name", "email", "need", "company", "zoho", "teamSize", "timeline"].map((n) => str(n))),
        obj(
          "success",
          ["title", "text", "prevMonthLabel", "nextMonthLabel", "timeZoneNote", "confirmLabel", "fallback", "fallbackNoFact", "booked"].map((n) => str(n) as ReturnType<typeof defineField>).concat(strings("slots")),
        ),
      ]),
      group: "form",
    },
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});

export const facts = defineType({
  name: "facts",
  title: "Facts",
  type: "document",
  description:
    FACT_NOTE +
    " Texts anywhere on the site use {extensions} and {installs} instead of typing the numbers. The extension count is not typed here: it is the number of extensions not marked “Coming soon”.",
  fields: [
    str("activeInstalls", {
      title: "Marketplace installs",
      description: "Total installs shown on the Zoho Marketplace, e.g. “1,800+”. Used wherever a text says {installs}. " + FACT_NOTE,
    }),
    str("marketplaceRating", { description: "e.g. “5.0”. " + FACT_NOTE }),
    str("clientsServed", { description: FACT_NOTE }),
    str("yearsInBusiness", { description: FACT_NOTE }),
    str("projectsDelivered", { description: FACT_NOTE }),
    str("responseTime", { description: "e.g. “1 business day”. " + FACT_NOTE }),
    str("partnerTier", { description: FACT_NOTE }),
    str("foundedYear", { description: FACT_NOTE }),
  ],
  preview: { prepare: () => ({ title: "Facts" }) },
});

export const homePage = defineType({
  name: "homePage",
  title: "Homepage",
  type: "document",
  fields: [
    obj("hero", [
      link("eyebrow", { description: "Optional pill above the headline, e.g. “New: AI agents for Zoho CRM →” linking to #home-ai (the top of the AI band). Empty = hidden." }),
      str("heading"),
      str("highlight"),
      txt("text", { description: "May use {extensions} and {installs} (from Facts)." }),
      txt("textFallback", { description: "Shown when a fact the text needs is empty." }),
      link("link"),
      str("reassurance"),
    ]),
    obj("whatWeDo", [str("heading"), txt("text")]),
    obj(
      "ai",
      [
        str("eyebrow", { description: "Small label above the heading, e.g. “New · AI for Zoho CRM”." }),
        str("heading"),
        str("highlight", { description: "Last words of the heading, in amber on their own line." }),
        txt("text"),
        iconItems("steps", { description: "How it works, in order (3 steps)." }),
        str("proof", { description: "Short line under the steps, with an amber check. Only real, delivered work." }),
        txt("supporting", { rows: 2, description: "Line under the proof, before the buttons. Empty = hidden." }),
        link("button", { description: "Main (coral) button: the Free Health Check." }),
        str("buttonNote", { description: "Small line under the main button." }),
        link("link", { description: "Second (outlined) button, e.g. to the AI for Zoho CRM page." }),
        strings("tags", { description: "Small line under the buttons, joined with “ · ”, e.g. Zoho CRM · AI Integration. Empty = hidden." }),
      ],
      { title: "AI for Zoho CRM", description: "Navy band after “What we do”. Empty heading = section hidden." },
    ),
    obj("extensions", [
      str("heading", { description: "“{installs}” = Facts → Marketplace installs." }),
      str("headingFallback"),
      txt("text"),
      str("allLinkLabel", { description: "“{count}” = number of extensions." }),
      refs("featured", "extension"),
      str("customText"),
      link("customLink"),
    ]),
    obj("featuredCase", [str("label"), ref("caseRef", "caseStudy", { title: "Case study" }), link("moreLink")]),
    obj("whyIww", [str("heading"), iconItems("items"), strings("process"), str("partnerLabel", { description: "Small label on the partner strip, e.g. “For Zoho partners”. Empty = hidden." }), txt("partnerText"), link("partnerLink")]),
    ref("testimonialRef", "testimonial", { title: "Testimonial" }),
    faqBlock(),
    seo(),
  ],
  preview: { prepare: () => ({ title: "Homepage" }) },
});

export const servicesPage = defineType({
  name: "servicesPage",
  title: "Services",
  type: "document",
  fields: [
    str("breadcrumb"),
    pageHero(),
    obj("areas", [str("heading"), str("text"), str("partnerLabel", { description: "Small label on the partner strip, e.g. “For Zoho partners”. Empty = hidden." }), txt("partnerText"), link("partnerLink")]),
    obj("whyUs", [
      str("heading"),
      list("points", [str("title"), txt("text"), txt("textFallback")], { preview: "title" }),
      str("ratingLabel"),
      str("caseLabel"),
      ref("caseRef", "caseStudy", { title: "Case study" }),
    ]),
    obj("pricing", [
      str("heading"),
      str("text"),
      list("tiers", [str("id"), str("title"), str("price", { description: FACT_NOTE }), txt("text")], { preview: "title" }),
      str("helpText"),
      link("helpLink"),
    ]),
    faqBlock(),
    obj("pillarTemplate", [steps("projectSteps", { title: "“How a project works” steps" })], {
      title: "Service pillar pages (shared)",
      description: "Fixed labels on the pillar pages are in the code (lib/shell.ts).",
    }),
    seo(),
  ],
  preview: { prepare: () => ({ title: "Services" }) },
});

export const extensionsPage = defineType({
  name: "extensionsPage",
  title: "Extensions",
  type: "document",
  fields: [
    str("breadcrumb"),
    pageHero(),
    obj("all", [
      str("id", { description: "Anchor for the hero button." }),
      str("heading"),
      list(
        "groups",
        [defineField({ name: "category", type: "string", options: { list: ["file-storage", "data-tools", "developer-partner-tools"] } }), str("label")],
        { preview: "label" },
      ),
    ]),
    obj("compare", [
      str("heading"),
      str("text"),
      refs("items", "extension", { title: "Extensions in the table" }),
      str("customText"),
      link("customLink"),
    ]),
    seo(),
  ],
  preview: { prepare: () => ({ title: "Extensions" }) },
});

export const caseStudiesPage = defineType({
  name: "caseStudiesPage",
  title: "Case studies",
  type: "document",
  fields: [
    str("breadcrumb"),
    pageHero(),
    obj("stories", [str("heading"), ref("featuredRef", "caseStudy", { title: "Featured story" })]),
    seo(),
  ],
  preview: { prepare: () => ({ title: "Case studies" }) },
});

export const partnersPage = defineType({
  name: "partnersPage",
  title: "For Zoho Partners",
  type: "document",
  fields: [
    str("breadcrumb"),
    pageHero(),
    obj("build", [str("heading"), str("text"), iconItems("items")]),
    obj("process", [
      str("heading"),
      steps("steps"),
      list("facts", [str("label"), str("value", { description: FACT_NOTE })], { preview: "label" }),
      link("link"),
    ]),
    obj("tools", [str("heading"), str("text"), refs("items", "extension", { title: "Extensions" })]),
    seo(),
  ],
  preview: { prepare: () => ({ title: "For Zoho Partners" }) },
});

export const healthCheckPage = defineType({
  name: "healthCheckPage",
  title: "Health Check",
  type: "document",
  fields: [
    formHero(),
    obj("whatYouGet", [str("heading"), str("text"), iconItems("items")]),
    obj("whoFor", [str("heading"), strings("statements"), str("note")]),
    obj("next", [str("heading"), steps("steps")]),
    ref("testimonialRef", "testimonial", { title: "Testimonial" }),
    faqBlock(),
    seo(),
  ],
  preview: { prepare: () => ({ title: "Health Check" }) },
});

export const aboutPage = defineType({
  name: "aboutPage",
  title: "About",
  type: "document",
  fields: [
    str("breadcrumb"),
    pageHero(),
    obj("story", [
      str("label"),
      str("heading"),
      list("paragraphs", [txt("text", { rows: 4, description: "May use {founded}." }), txt("textFallback", { rows: 4 })], { preview: "text" }),
      str("beliefsLabel"),
      list("beliefs", [str("title"), str("text")], { preview: "title" }),
    ]),
    obj("numbers", [
      str("heading"),
      list(
        "items",
        [
          defineField({
            name: "fact",
            type: "string",
            description: "Which Facts value to show (empty fact = hidden).",
            options: { list: ["yearsInBusiness", "projectsDelivered", "extensionCount", "activeInstalls", "clientsServed"] },
          }),
          str("suffix"),
          str("label"),
        ],
        { preview: "label" },
      ),
      str("certificationsLabel"),
      strings("certifications", { description: "Only certifications IWW actually holds." }),
    ]),
    obj("team", [str("heading"), str("text"), refs("members", "teamMember")]),
    obj("offices", [str("heading")]),
    seo(),
  ],
  preview: { prepare: () => ({ title: "About" }) },
});

export const contactPage = defineType({
  name: "contactPage",
  title: "Contact",
  type: "document",
  fields: [
    str("breadcrumb"),
    formHero(),
    obj("reach", [
      str("heading"),
      str("talkTitle"),
      str("hours", { description: FACT_NOTE }),
      link("supportLink"),
      str("vendorText", { description: "“{email}” = the vendor email below." }),
      str("vendorEmail", { description: FACT_NOTE }),
    ]),
    obj("next", [str("heading"), steps("steps")]),
    faqBlock(),
    seo(),
  ],
  preview: { prepare: () => ({ title: "Contact" }) },
});

export const singletonTypes = [
  siteSettings,
  facts,
  homePage,
  servicesPage,
  extensionsPage,
  caseStudiesPage,
  partnersPage,
  healthCheckPage,
  aboutPage,
  contactPage,
];

export const SINGLETONS: string[] = singletonTypes.map((t) => t.name);
