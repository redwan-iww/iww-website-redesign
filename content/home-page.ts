import type { HomePage } from "./types";

// Source: 01-homepage/homepage-simplified-prompts.md. SEO from docs/08 §7.
// Sections are added one step at a time (4.1–4.7).
export const homePage: HomePage = {
  seo: {
    title: "Zoho CRM Consultant & Developer Australia | Insta Web Works",
    description:
      "Certified Zoho Partner in Melbourne. Zoho CRM customisation, integration & automation, plus 7+ Marketplace extensions. Book a free Health Check.",
  },
  hero: {
    heading: "Zoho CRM, engineered around how your business",
    highlight: "actually works",
    text: "Zoho Authorized Partner in Melbourne. Real engineering, not templates — plus the Marketplace extensions 500+ businesses use.",
    link: { label: "Book a Free Health Check →", href: "#hero-form" },
    reassurance: "Free 30-min review · No obligation",
  },
  // Section 4. The 4 items come from the service pillars (content/service-pillars.ts).
  whatWeDo: {
    heading: "What we do",
    text: "Whatever’s holding your Zoho CRM back, we fix it.",
  },
  // Section 5. Cards come from content/extensions.ts. The custom-work link uses the
  // site-wide CTA wording (decision 2.3) instead of the mock's "Book a free consultation".
  extensions: {
    heading: "Built by us, used by {installs} businesses",
    headingFallback: "Built by us, used by Zoho CRM teams",
    text: "Our Zoho Marketplace extensions — the same engineering we bring to your project.",
    allLinkLabel: "See all {count} extensions →",
    featured: ["workdrive", "onedrive", "dropbox"],
    customText: "Need something custom? Talk to the developers who built these.",
    customLink: { label: "Book a Free Health Check →", href: "/health-check/" },
  },
  // Section 6. Story text comes from content/case-studies.ts. The result metric and the
  // demo screenshot are unconfirmed, so they stay hidden until added there.
  featuredCase: {
    label: "Case study",
    caseSlug: "furlong-painting",
    moreLink: { label: "More case studies →", href: "/case-studies/" },
  },
  // Section 7
  whyIww: {
    heading: "Why Insta Web Works",
    items: [
      { icon: "code", title: "Engineering, not templates", text: "Real code: Deluge, widgets, APIs and custom logic." },
      {
        icon: "layers",
        title: "Proven products",
        text: "{extensions} Marketplace extensions used by {installs} businesses.",
        textFallback: "Our own Marketplace extensions, used by Zoho CRM teams.",
      },
      { icon: "map-pin", title: "Australian accountability", text: "Melbourne HQ with our own in-house engineering team." },
    ],
    process: ["Free Health Check", "Fixed-price proposal", "Build & launch", "Ongoing support"],
    partnerText: "Zoho partner? We also offer white-label development.",
    partnerLink: { label: "Partner with us →", href: "/partners/" },
  },
  // Section 8 (quote word-for-word, content/testimonials.ts)
  testimonialId: "beri-arif-jubaer",
};
