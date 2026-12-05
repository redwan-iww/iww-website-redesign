import type { AboutPage } from "./types";
import { facts } from "./facts";

// Source: 10-about/about-prompts.md. Story and beliefs are drafts from the approved mock:
// check with IWW (backlog M15). Founding year, years, projects, certifications and the team
// (names, photos) are unconfirmed: hidden.
export const aboutPage: AboutPage = {
  seo: {
    title: "About Insta Web Works | Zoho Authorized Partner, Melbourne",
    description:
      "A Zoho Authorized Partner with a Melbourne head office and our own engineering team in Chattogram. Real engineering, not templates.",
  },
  breadcrumb: "About",
  hero: {
    eyebrow: "About Insta Web Works",
    heading: "Real engineering,",
    highlight: "not templates",
    text: "A Zoho Authorized Partner with a Melbourne head office and our own engineering team in Chattogram.",
  },
  story: {
    label: "Our story",
    heading: "We build Zoho CRM the way your business works",
    paragraphs: [
      {
        // mock: "…started in Melbourne in [[year]] to help…"
        text: "Insta Web Works started in Melbourne in {founded} to help growing businesses get more out of Zoho CRM. Today our own engineering team in Chattogram builds custom modules, widgets, integrations and Marketplace extensions for clients in Australia and worldwide.",
        textFallback:
          "Insta Web Works started in Melbourne to help growing businesses get more out of Zoho CRM. Today our own engineering team in Chattogram builds custom modules, widgets, integrations and Marketplace extensions for clients in Australia and worldwide.",
      },
      {
        text: "We don’t install templates and walk away. We write real code, publish our own products, and support what we build.",
      },
    ],
    beliefsLabel: "What we believe",
    beliefs: [
      { title: "Fit the CRM to the business", text: "Not the other way round. Your process comes first." },
      { title: "Build it properly", text: "Clean Deluge, tested integrations and documentation you can keep." },
      { title: "Stay accountable", text: "Australian management, fixed-price proposals and ongoing support." },
    ],
  },
  numbers: {
    heading: "Insta Web Works in numbers",
    items: [
      { value: facts.yearsInBusiness, suffix: " years", label: "working with Zoho" },
      { value: facts.projectsDelivered, label: "projects delivered" },
      { value: facts.extensionCount, label: "Marketplace extensions" },
      { value: facts.activeInstalls, label: "active installs" },
    ],
    certificationsLabel: "Certifications",
    certifications: [], // [[certification 1]] · [[certification 2]]
  },
  team: {
    heading: "The people behind the work",
    text: "A Melbourne-led team of Zoho consultants and engineers.",
    ids: [], // 8 people in the mock; names, roles and photos need consent (backlog M15)
  },
  offices: { heading: "Where we work" },
};
