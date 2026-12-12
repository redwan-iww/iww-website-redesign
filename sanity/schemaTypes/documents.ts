import { defineArrayMember, defineField, defineType } from "sanity";
import { FACT_NOTE, bool, iconField, iconItems, img, list, obj, ref, refs, seo, steps, str, strings, txt } from "./helpers";

/** Repeatable documents (plan §7). */

const slug = (source = "title") =>
  defineField({ name: "slug", type: "slug", options: { source }, validation: (r) => r.required() });

export const servicePillar = defineType({
  name: "servicePillar",
  title: "Service pillar",
  type: "document",
  fields: [
    str("title", { required: true }),
    slug(),
    iconField(),
    str("problem", { description: "Short question on the homepage card." }),
    str("summary", { description: "One line on the homepage card." }),
    str("tag", { description: "Highlights this service on the homepage and Services page: tinted box + this word in an amber pill, e.g. “New”. Use on one service at most. Empty = not highlighted." }),
    str("bestFor", { title: "Best for", description: "“Best for: …” line on the Services hub card." }),
    strings("capabilities", { description: "3 short lines on the Services hub card." }),
    str("exploreLinkLabel", { title: "Services hub link label" }),
    bool("draft", { description: "Copy written by the build team; IWW still needs to review it." }),
    obj("page", [
      obj("hero", [str("heading", { required: true }), str("highlight", { description: "Amber word(s) at the end of the H1." }), txt("text", { description: "May use {extensions}." }), txt("textFallback")]),
      str("formNeed", { description: "Preset “What do you need?” answer (one of the form's options)." }),
      strings("whoFor", { title: "“Is this you?” statements" }),
      obj("build", [str("heading"), str("text"), iconItems("items")]),
      obj("proof", [
        ref("caseRef", "caseStudy", { title: "Case study" }),
        ref("testimonialRef", "testimonial", { title: "Quote" }),
      ]),
      obj("pricing", [str("text", { description: "“{price}” is replaced by the price below." }), str("price", { description: FACT_NOTE })]),
      obj("faq", [str("heading"), refs("items", "faq", { title: "Questions" })]),
    ]),
    seo(),
  ],
  preview: { select: { title: "title", subtitle: "slug.current" } },
});

const plan = list(
  "plans",
  [
    str("id", { required: true }),
    str("label", { required: true }),
    str("price", { description: FACT_NOTE }),
    str("period"),
    str("note"),
    str("badge"),
    bool("highlight", { description: "Indigo border; shown first on mobile." }),
  ],
  { preview: "label" },
);

export const extension = defineType({
  name: "extension",
  title: "Extension",
  type: "document",
  fields: [
    str("name", { required: true, description: "Always “[Product] for Zoho CRM”." }),
    slug("name"),
    defineField({ name: "order", type: "number", description: "Position in lists (1 = first)." }),
    defineField({
      name: "category",
      type: "string",
      options: { list: ["file-storage", "data-tools", "developer-partner-tools"] },
      validation: (r) => r.required(),
    }),
    str("summary", { description: "One-line benefit. Empty = hidden." }),
    img("icon", { description: "Real Marketplace logo only. Empty = initials tile." }),
    str("initials", { required: true }),
    str("price", { description: FACT_NOTE }),
    str("rating", { title: "Marketplace rating", description: "Average shown on the Zoho Marketplace, e.g. “4.5”. " + FACT_NOTE }),
    defineField({
      name: "ratingCount",
      title: "Number of Marketplace ratings",
      type: "number",
      description: "The number in brackets next to the stars on the Marketplace. The rating is shown on the site only with 3 or more ratings.",
      validation: (r) => r.min(0).integer(),
    }),
    str("marketplaceUrl", { title: "Zoho Marketplace URL" }),
    str("docsUrl", { title: "Documentation URL" }),
    ref("guides", "blogCategory", { title: "Guides (blog category)", description: "Posts in this blog category are listed on the extension page as “Guides and articles”. Empty = no guides section." }),
    bool("comingSoon"),
    bool("newArrival", {
      title: "Show “New arrival” badge",
      description: "Homepage card badge for the newest extension on the Zoho Marketplace. If several are ticked, only the first in order shows it.",
    }),
    bool("popular", {
      title: "Show “Most popular” badge",
      description: "Homepage card badge. Only for the extension with the most Marketplace installs; if several are ticked, only the first in order shows it.",
    }),
    plan,
    strings("planFeatures"),
    str("shortName", { description: "Comparison table header, e.g. “WorkDrive”." }),
    str("bestIfYouUse"),
    obj("page", [
      obj("hero", [str("highlight"), txt("text"), str("trialLabel"), str("note"), img("screenshot")]),
      obj("problems", [str("heading"), str("withoutLabel"), str("withLabel"), list("items", [str("problem"), str("fix")], { preview: "problem" })]),
      obj("demo", [str("heading"), str("text"), str("videoUrl"), str("stepsHeading"), steps("steps")]),
      obj("features", [str("heading"), iconItems("items")]),
      obj("pricing", [str("heading"), str("text"), str("note"), str("currency", { description: FACT_NOTE })]),
      obj("reviews", [str("heading"), str("ratingLabel"), refs("items", "testimonial", { title: "Reviews" }), str("allLinkLabel")]),
      obj("faq", [str("heading"), refs("items", "faq", { title: "Questions" })]),
      txt("customText", { title: "Custom-work banner line" }),
    ]),
    seo(),
  ],
  preview: { select: { title: "name", subtitle: "category", media: "icon" } },
});

export const caseStudy = defineType({
  name: "caseStudy",
  title: "Case study",
  type: "document",
  fields: [
    str("client", { required: true }),
    slug("client"),
    defineField({ name: "order", type: "number", description: "Position in lists (1 = first)." }),
    str("title", { description: "Story headline. Empty = the story is hidden everywhere." }),
    txt("summary"),
    img("logo"),
    str("industry"),
    str("service"),
    str("headlineResult", { description: "Needs the client's written approval. " + FACT_NOTE }),
    img("screenshot", { description: "Demo data only — never a real client screen." }),
    obj("page", [
      str("highlight", { description: "Words of the title shown in amber." }),
      strings("services"),
      list("glance", [str("label"), str("value", { description: FACT_NOTE })], { title: "At a glance", preview: "label" }),
      obj("challenge", [str("heading"), defineField({ name: "paragraphs", type: "array", of: [defineArrayMember({ type: "text", rows: 4 })] })]),
      obj("solution", [str("heading"), iconItems("items"), strings("tech")]),
      obj("results", [
        str("heading"),
        list("items", [str("metric", { description: "Written client approval needed. " + FACT_NOTE }), str("text")], { preview: "text" }),
      ]),
      ref("testimonialRef", "testimonial", { title: "Client quote" }),
    ]),
    seo(),
  ],
  preview: { select: { title: "client", subtitle: "title", media: "logo" } },
});

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial / review",
  type: "document",
  fields: [
    txt("quote", { description: "Word for word. Empty = hidden." }),
    str("name"),
    str("role"),
    str("company"),
    img("photo", { description: "Approved photo only." }),
    img("logo"),
    defineField({ name: "stars", type: "number", validation: (r) => r.min(0).max(5) }),
    str("source", { description: "Reviews, e.g. “Zoho Marketplace review · Jan 2026”." }),
  ],
  preview: { select: { title: "name", subtitle: "quote" } },
});

export const faq = defineType({
  name: "faq",
  title: "FAQ",
  type: "document",
  fields: [str("question", { required: true }), txt("answer", { rows: 4, description: "Empty = the question is hidden." })],
  preview: { select: { title: "question", subtitle: "answer" } },
});

export const teamMember = defineType({
  name: "teamMember",
  title: "Team member",
  type: "document",
  fields: [str("name", { required: true }), str("role"), img("photo", { description: "Only with the person's consent." })],
  preview: { select: { title: "name", subtitle: "role", media: "photo" } },
});

export const clientLogo = defineType({
  name: "clientLogo",
  title: "Client logo",
  type: "document",
  fields: [str("name", { required: true }), img("logo", { required: true }), defineField({ name: "order", type: "number" })],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", media: "logo" } },
});

/** Privacy Policy and Terms (footer links). Plain text pages: headings, paragraphs, bullet lists and links. */
export const legalPage = defineType({
  name: "legalPage",
  title: "Legal page",
  type: "document",
  fields: [
    str("title", { required: true, description: "The page heading (H1), e.g. “Privacy Policy”." }),
    defineField({
      name: "slug",
      type: "slug",
      description: "Fixed URLs: /privacy-policy/ and /terms-conditions/ (footer), /general-privacy-policy/ and /general-terms-of-service/ (the extensions’ policies, linked from the Zoho Marketplace). Only these four slugs have a page.",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "body",
      type: "array",
      description: "Copy the legal text word for word. Use “Heading 2” for section headings.",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading 2", value: "h2" },
            { title: "Heading 3", value: "h3" },
          ],
          lists: [{ title: "Bullet", value: "bullet" }],
        }),
      ],
    }),
    seo(),
  ],
  preview: { select: { title: "title", subtitle: "slug.current" } },
});

export const documentTypes = [servicePillar, extension, caseStudy, testimonial, faq, teamMember, clientLogo, legalPage];
