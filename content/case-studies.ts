import type { CaseStudy } from "./types";

// Source: 06-case-studies-hub section 4 and 01-homepage section 6.
// Result metrics, BERI's industry, Study Village's service and headline are unconfirmed
// (need client approval, docs/08 §11): empty = hidden. A story without a title is not shown.
export const caseStudies: CaseStudy[] = [
  {
    slug: "furlong-painting",
    client: "Furlong Painting",
    title: "How Furlong Painting streamlined quoting with Zoho CRM",
    summary: "Custom Zoho CRM implementation and automation for a growing painting business.",
    logo: { src: "/images/clients/furlong-painting-colour.png", alt: "Furlong Painting", width: 986, height: 217 },
    industry: "Trades",
    service: "Implement & Migrate",
    // Demo dashboard with sample data ("Demo Company"), cropped from the approved homepage
    // mock. Not Furlong's real system. Replace with a real demo screenshot (backlog R7).
    screenshot: {
      src: "/images/case-studies/demo-crm-dashboard.png",
      alt: "Demo Zoho CRM dashboard with sample data: leads, deals, activities, deal pipeline and leads by source",
      width: 590,
      height: 392,
    },
    seo: {
      title: "Furlong Painting: Faster Quoting with Zoho CRM | IWW",
      description: "How Furlong Painting streamlined quoting and job tracking with a custom Zoho CRM implementation and automation.",
    },
    // 07-case-study-detail. Challenge and solution copy are drafts from the approved mock:
    // check with IWW and the client before launch (backlog M14).
    page: {
      highlight: "streamlined quoting",
      services: ["Implement & Migrate", "Integrate & Automate"],
      glance: [
        { label: "Client", value: "Furlong Painting" },
        { label: "Industry", value: "Trades (painting)" },
        { label: "Location" }, // [[location]]
        { label: "Team size" }, // [[team size]]
        { label: "Services", value: "Implement & Migrate, Integrate & Automate" },
        { label: "Zoho apps", value: "Zoho CRM" }, // + [[other Zoho apps]]
      ],
      challenge: {
        heading: "Growing fast, with quoting and jobs in separate places",
        paragraphs: [
          "As Furlong Painting grew, quotes, job details and progress updates lived in different places. Every new job meant re-typing the same information, and quotes took longer to get out than the team wanted.",
          "Managers had no single view of where each job stood, so reporting meant chasing people and building spreadsheets by hand.",
        ],
      },
      solution: {
        heading: "What we built",
        items: [
          // mock: "…in a few clicks, using [[price list / templates]]." (unconfirmed part left out)
          { icon: "clipboard-list", title: "Quoting inside Zoho CRM", text: "Quotes are built from the deal in a few clicks." },
          { icon: "layers", title: "A custom Jobs module", text: "Every job is tracked from accepted quote to completion, in one place." },
          { icon: "settings", title: "Workflow automation", text: "Follow-ups, job stages and team notifications update automatically." },
          { icon: "bar-chart-3", title: "Live reporting", text: "Dashboards show quotes, wins and jobs in progress at a glance." },
        ],
        tech: ["Zoho CRM", "Custom modules", "Deluge", "Workflow rules", "Dashboards"], // + [[other tools]]
      },
      results: {
        heading: "What changed for Furlong Painting",
        items: [
          { text: "From first visit to quote sent." }, // [[X% faster quoting]]
          { text: "Less re-typing between quotes, jobs and reports." }, // [[X hours saved per week]]
          { text: "One view of every job, for the whole team." }, // [[X% of jobs tracked in CRM]]
        ],
      },
      testimonialId: "furlong-director",
    },
  },
  {
    slug: "beri",
    client: "BERI",
    title: "How BERI shaped Zoho CRM around its business processes",
    logo: { src: "/images/clients/beri.png", alt: "BERI", width: 170, height: 38 },
    service: "Customise & Develop",
  },
  {
    slug: "study-village",
    client: "Study Village",
    logo: { src: "/images/clients/study-village.png", alt: "Study Village", width: 120, height: 78 },
    industry: "Education",
  },
];
