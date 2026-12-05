import type { ServicesPage } from "./types";

// Source: 02-services-hub/services-hub-prompts.md. SEO from docs/08 §7.
// Prices: content/pricing.ts (unconfirmed, hidden). FAQ: content/faqs.ts.
export const servicesPage: ServicesPage = {
  seo: {
    title: "Zoho CRM Services — Implementation, Customisation & Integration",
    description:
      "Implement, customise, integrate and support Zoho CRM with a certified Australian Zoho partner. Fixed-price proposals.",
  },
  breadcrumb: "Services",
  hero: {
    heading: "Zoho CRM services",
    highlight: "in Australia",
    text: "Implement, customise, integrate and support Zoho CRM with a Zoho Authorized Partner in Melbourne.",
    button: { label: "Book a Free Health Check", href: "/health-check/" },
    trustText: "on Zoho Marketplace · Free 30-min review · No obligation",
  },
  areas: {
    heading: "Find the right service",
    text: "Start with where you are today.",
    partnerText: "Are you a Zoho partner? We offer white-label development, extensions and Deluge work under your brand.",
    partnerLink: { label: "Partner with us →", href: "/partners/" },
  },
  whyUs: {
    heading: "Why businesses choose us",
    points: [
      { title: "Engineering, not templates", text: "Real code: Deluge, widgets, APIs and custom logic." },
      {
        title: "Proven products",
        text: "{extensions} Marketplace extensions, {installs} active installs, {rating} rating.",
        textFallback: "Our own Zoho Marketplace extensions, used by Zoho CRM teams.",
      },
      { title: "Australian accountability", text: "Melbourne HQ with our own in-house engineering team." },
    ],
    ratingLabel: "Zoho Marketplace rating",
    caseLabel: "Case study",
    caseSlug: "furlong-painting",
  },
  pricing: {
    heading: "How we price",
    text: "No surprises — you get a fixed quote before any work starts.",
    helpText: "Not sure what you need?",
    helpLink: { label: "Book a Free Health Check →", href: "/health-check/" },
  },
  faq: {
    heading: "Common questions",
    ids: ["services-cost", "services-duration", "outside-australia", "fix-other-partner", "ongoing-support"],
  },
  // Shared by the 4 pillar pages (03-service-pillar/service-pillar-prompts.md).
  pillarTemplate: {
    formNote: "Free 30-min review · No obligation",
    partnerText: "Zoho Authorized Partner",
    ratingLabel: "on Zoho Marketplace",
    whoForHeading: "Is this you?",
    whoForText: "Sound familiar? That’s exactly what we fix.",
    whoForLink: { label: "Book a free Health Check →", href: "#pillar-form" },
    proofHeading: "Results, not promises",
    caseLabel: "Case study",
    processHeading: "How a project works",
    // The mock's line is "… start from [[$X]] — fixed quote after a free call."; no price is confirmed yet.
    pricingFallback: "Every project gets a fixed quote after a free call.",
  },
};
