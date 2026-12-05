import type { CaseStudiesPage } from "./types";

// Source: 06-case-studies-hub/case-studies-hub-prompts.md. Stories: content/case-studies.ts.
// Filters (industry pills + service dropdown) are left out until there are 6+ stories
// (build note; backlog R8).
export const caseStudiesPage: CaseStudiesPage = {
  seo: {
    title: "Zoho CRM Case Studies | Insta Web Works",
    description:
      "How trades, education and service businesses run better on Zoho CRM — set up and built by our own engineers.",
  },
  breadcrumb: "Case Studies",
  hero: {
    heading: "Zoho CRM results for",
    highlight: "real businesses",
    text: "How trades, education and service businesses run better on Zoho CRM — set up and built by our own engineers.",
  },
  stories: {
    heading: "Client stories",
    featuredSlug: "furlong-painting",
  },
  // 07-case-study-detail (shared by every story page)
  detail: {
    eyebrow: "Case study",
    industryLabel: "Industry",
    servicesLabel: "Services",
    resultLabel: "Headline result",
    glanceTitle: "At a glance",
    challengeLabel: "The challenge",
    solutionLabel: "The solution",
    techLabel: "Tech used",
    resultsLabel: "The results",
    backLink: { label: "← Back to all case studies", href: "/case-studies/" },
  },
};
