import type { PartnersPage } from "./types";

// Source: 08-partners/partners-prompts.md. SEO from docs/08 §7. Timeline: content/process.ts.
// The partner rate ([[$/hr]]) is unconfirmed: hidden from the hero line and the facts row.
export const partnersPage: PartnersPage = {
  seo: {
    title: "White-Label Zoho Development for Partners | IWW",
    description: "Extra Zoho developers for partners: widgets, extensions, Deluge and migrations under your brand.",
  },
  breadcrumb: "For Zoho Partners",
  hero: {
    eyebrow: "For Zoho partners & agencies",
    heading: "White-label Zoho development",
    highlight: "for partners",
    text: "Need extra Zoho developers? Our Melbourne-led engineering team builds under your brand, so you can take on more work.",
    button: { label: "Book a partner intro call", href: "/contact/?need=partner" },
    note: "Your brand · NDA as standard", // + " · Rates from [[$/hr]]" once confirmed
  },
  build: {
    heading: "What we build for partners",
    text: "Hand us the work you don’t have capacity for. We deliver it as part of your team.",
    items: [
      { icon: "users", title: "Overflow development", text: "Extra Zoho developers when your own team is fully booked." },
      { icon: "monitor", title: "Widgets & client portals", text: "Custom widgets and portals built to your client’s spec." },
      { icon: "layers", title: "Marketplace extensions", text: "Extensions built, published and supported for you." },
      { icon: "code", title: "Deluge development", text: "Functions, workflows and integrations in Deluge." },
      { icon: "download", title: "Data migrations", text: "Clean moves from spreadsheets and other CRMs into Zoho." },
      { icon: "link", title: "Integrations & APIs", text: "Connect Zoho with the other tools your clients use." },
    ],
  },
  process: {
    heading: "How working with us works",
    facts: [
      { label: "Branding", value: "White-label, under your name" },
      { label: "Confidentiality", value: "NDA as standard" },
      { label: "Rates" }, // [[$/hr]]
    ],
    link: { label: "Book a partner intro call →", href: "/contact/?need=partner" },
  },
  tools: {
    heading: "Tools we built for Zoho partners",
    text: "We use them on our own projects — and so can you.",
    slugs: ["store-tracker", "deluge-code-backup"],
  },
};
