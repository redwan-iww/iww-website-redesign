import type { ExtensionsPage } from "./types";

// Source: 04-extensions-hub/extensions-hub-prompts.md. SEO from docs/08 §7.
// Cards: content/extensions.ts. Proof row numbers: content/facts.ts.
export const extensionsPage: ExtensionsPage = {
  seo: {
    title: "Zoho CRM Extensions — WorkDrive, OneDrive, Dropbox & more",
    description:
      "10 Zoho CRM extensions for file storage, data quality and developers. 500+ installs, 5.0★ on Zoho Marketplace.",
  },
  breadcrumb: "Extensions",
  hero: {
    heading: "Zoho CRM",
    highlight: "extensions",
    headingEnd: "by Insta Web Works",
    text: "File storage, data and developer tools for Zoho CRM — built and supported by our own engineers.",
    button: { label: "Browse all extensions", href: "#all-extensions" },
  },
  all: {
    id: "all-extensions",
    heading: "All extensions",
    groups: [
      { category: "file-storage", label: "File storage" },
      { category: "data-tools", label: "Data tools" },
      { category: "developer-partner-tools", label: "Developer & partner tools" },
    ],
  },
  compare: {
    heading: "Which storage extension is right for you?",
    text: "Pick the one that matches where your team already keeps its files.",
    slugs: ["workdrive", "sharepoint", "onedrive", "dropbox"],
    labelsHeading: "Compare",
    bestForLabel: "Best if you use",
    priceLabel: "Price",
    ratingLabel: "Rating",
    emptyValue: "—", // price or rating not confirmed yet (backlog M10)
    customText: "Need something custom? We built these — we can build yours.",
    // Build note: Contact with "What do you need?" preset to "Extension support" (done with page 11).
    customLink: { label: "Talk to the developers →", href: "/contact/?need=extension" },
  },
  // 05-extension-detail (shared by all 10 extension pages)
  detail: {
    ratingLabel: "on Zoho Marketplace",
    docsLabel: "Documentation →",
    guideLabel: "Read the setup guide →",
    pricesInLabel: "Prices in",
    customTitle: "Want it tailored to your workflow?",
    customText: "We built it, so we can extend it.",
    customLink: { label: "Talk to the developers →", href: "/contact/?need=extension" },
    relatedHeading: "Related extensions",
  },
};
