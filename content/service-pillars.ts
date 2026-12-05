import type { ServicePillar } from "./types";

// Card fields: 01-homepage section 4 (What we do) and 02-services-hub section 3 (Service areas).
// Page fields: 03-service-pillar. Only Customise & Develop is mocked; the other 3 pillars are
// DRAFT copy written from docs/08 §5.2 (the old services each pillar absorbs) for IWW to
// review (backlog M11). No facts, numbers or quotes are invented: FAQs without an answer
// stay hidden, prices stay empty.
// Slugs from plan §6 (live-URL decision pending: backlog M1).
export const servicePillars: ServicePillar[] = [
  {
    slug: "implement-migrate",
    title: "Implement & Migrate",
    icon: "monitor",
    problem: "Starting fresh or moving systems?",
    summary: "Set up Zoho CRM or move from your existing system.",
    bestFor: "Best for: new to Zoho CRM, or moving from spreadsheets, Salesforce or HubSpot.",
    capabilities: ["Zoho CRM setup", "Data migration", "Business process mapping"],
    learnLinkLabel: "Learn about implementation →",
    exploreLinkLabel: "Explore implementation →",
    seo: {
      title: "Zoho CRM Implementation & Migration | IWW",
      description:
        "Zoho CRM set up around how your business works, with your data moved across cleanly. Zoho Authorized Partner in Melbourne.",
    },
    draft: true,
    page: {
      hero: {
        heading: "Zoho CRM implementation &",
        highlight: "migration",
        text: "Zoho CRM set up around how you work, with your data moved across cleanly — by a Zoho Authorized Partner in Melbourne.",
        textFallback:
          "Zoho CRM set up around how you work, with your data moved across cleanly — by a Zoho Authorized Partner in Melbourne.",
      },
      formNeed: "Implementation",
      whoFor: [
        "You’re new to Zoho CRM and not sure where to start.",
        "Customer details live in spreadsheets, inboxes and people’s heads.",
        "You’re moving from Salesforce, HubSpot or another CRM.",
        "A past setup never matched how your team actually sells.",
      ],
      build: {
        heading: "What we set up",
        text: "Everything you need to go live — planned around how your business works.",
        items: [
          {
            icon: "clipboard-list",
            title: "Business process mapping",
            text: "We map how you sell and serve before anything is configured.",
          },
          {
            icon: "settings",
            title: "Zoho CRM setup",
            text: "Modules, fields, pipelines, roles and permissions set up for your team.",
          },
          {
            icon: "refresh-cw",
            title: "Data migration",
            text: "Contacts, deals and history moved from spreadsheets or your old CRM.",
          },
          {
            icon: "search",
            title: "Zoho consulting",
            text: "Straight advice on which Zoho apps and editions you actually need.",
          },
        ],
      },
      proof: { caseSlug: "furlong-painting", testimonialId: "beri-arif-jubaer" },
      pricing: { text: "Implementation projects start from {price} — fixed quote after a free call." },
      faq: {
        heading: "Implementation questions",
        ids: ["implement-duration", "implement-migrate-data", "implement-which-edition", "implement-training"],
      },
    },
  },
  {
    slug: "customise-develop",
    title: "Customise & Develop",
    icon: "code",
    problem: "Setup doesn’t fit your business?",
    summary: "Custom modules, Deluge, widgets and portals.",
    bestFor: "Best for: a CRM that doesn’t match how your team works.",
    capabilities: ["Custom modules & layouts", "Deluge development", "Widgets & client portals"],
    learnLinkLabel: "Learn about customisation →",
    exploreLinkLabel: "Explore customisation →",
    // docs/08 §7
    seo: {
      title: "Zoho CRM Customisation & Development | IWW",
      description:
        "Custom modules, Deluge, widgets and client portals for Zoho CRM, built by the team behind 7+ Marketplace extensions.",
    },
    page: {
      hero: {
        heading: "Zoho CRM customisation &",
        highlight: "development",
        text: "Custom modules, Deluge, widgets and client portals — built by the team behind {extensions} Zoho Marketplace extensions.",
        textFallback:
          "Custom modules, Deluge, widgets and client portals — built by the team behind our own Zoho Marketplace extensions.",
      },
      formNeed: "Customisation & Development",
      whoFor: [
        "Your sales process doesn’t fit Zoho’s standard modules.",
        "Staff keep side spreadsheets because the CRM can’t track what they need.",
        "Clients or partners need their own portal to see records and upload files.",
        "Another partner’s setup is half-finished, slow or broken.",
      ],
      build: {
        heading: "What we build",
        text: "Anything Zoho CRM’s platform allows — written by real developers.",
        items: [
          {
            icon: "layers",
            title: "Custom modules & layouts",
            text: "Modules, fields, layouts and blueprints shaped around how you work.",
          },
          {
            icon: "code",
            title: "Deluge development",
            text: "Custom functions, validation rules and automation logic.",
          },
          {
            icon: "monitor",
            title: "Custom widgets",
            text: "In-CRM widgets that show the right data where your team works.",
          },
          {
            icon: "users",
            title: "Client & partner portals",
            text: "Secure portals where customers view records and upload documents.",
          },
        ],
      },
      proof: { caseSlug: "furlong-painting", testimonialId: "beri-arif-jubaer" },
      pricing: { text: "Customisation projects start from {price} — fixed quote after a free call." }, // [[$X]]
      faq: {
        heading: "Customisation questions",
        ids: ["customise-what", "customise-updates", "customise-fix", "customise-code-owner", "customise-duration"],
      },
    },
  },
  {
    slug: "integrate-automate",
    title: "Integrate & Automate",
    icon: "link",
    problem: "Too much manual work?",
    summary: "Connect your tools and automate the busywork.",
    bestFor: "Best for: data spread across tools, and staff re-typing it.",
    capabilities: ["Microsoft 365, Google & Dropbox integrations", "Workflow automation", "Reports & dashboards"],
    learnLinkLabel: "Learn about integration →",
    exploreLinkLabel: "Explore integration →",
    seo: {
      title: "Zoho CRM Integration & Automation | IWW",
      description:
        "Connect Zoho CRM to Microsoft 365, Google, Dropbox and your other tools, and automate the busywork. Zoho Authorized Partner.",
    },
    draft: true,
    page: {
      hero: {
        heading: "Zoho CRM integration &",
        highlight: "automation",
        text: "Connect Zoho CRM to the tools you already use and automate the busywork — from the team behind {extensions} Zoho Marketplace extensions.",
        textFallback: "Connect Zoho CRM to the tools you already use and automate the busywork in between.",
      },
      formNeed: "Integration",
      whoFor: [
        "Staff copy the same details between Zoho CRM and other tools.",
        "Files and emails sit outside the CRM, so no one sees the full picture.",
        "Follow-ups and reminders depend on someone remembering.",
        "A simple report means exporting everything to a spreadsheet.",
      ],
      build: {
        heading: "What we connect and automate",
        text: "Your tools working together, so your team stops re-typing.",
        items: [
          {
            icon: "link",
            title: "System integrations",
            text: "Microsoft 365, Google Workspace, Dropbox and other tools, linked through their APIs.",
          },
          {
            icon: "refresh-cw",
            title: "Workflow automation",
            text: "Rules, blueprints and Deluge that move work along without manual steps.",
          },
          {
            icon: "folder-plus",
            title: "Files & documents",
            text: "Files linked to the right CRM records, in the storage you already use.",
          },
          {
            icon: "eye",
            title: "Reports & dashboards",
            text: "Reports and dashboards that show what’s working, without spreadsheets.",
          },
        ],
      },
      proof: { caseSlug: "beri", testimonialId: "furlong-director" },
      pricing: { text: "Integration projects start from {price} — fixed quote after a free call." },
      faq: {
        heading: "Integration questions",
        ids: ["integrate-which-tools", "integrate-custom-api", "integrate-extension-or-custom", "integrate-duration"],
      },
    },
  },
  {
    slug: "support-training",
    title: "Support & Training",
    icon: "users",
    problem: "Team not using it?",
    summary: "Ongoing support and practical training.",
    bestFor: "Best for: low CRM adoption, or no one to call when it breaks.",
    capabilities: ["Support & maintenance", "Team training", "User adoption plans"],
    learnLinkLabel: "Learn about support →",
    exploreLinkLabel: "Explore support →",
    seo: {
      title: "Zoho CRM Support & Training | IWW",
      description:
        "Ongoing Zoho CRM support and practical team training, so your CRM keeps working and your team actually uses it.",
    },
    draft: true,
    page: {
      hero: {
        heading: "Zoho CRM support &",
        highlight: "training",
        text: "Ongoing support and practical training, so your team actually uses Zoho CRM — and someone’s there when it breaks.",
        textFallback:
          "Ongoing support and practical training, so your team actually uses Zoho CRM — and someone’s there when it breaks.",
      },
      formNeed: "Other",
      whoFor: [
        "Your team has slipped back to spreadsheets and email.",
        "Something breaks and there’s no one to call.",
        "New staff learn the CRM by guessing.",
        "Zoho keeps adding features you never get to use.",
      ],
      build: {
        heading: "How we help",
        text: "Support and training that keep Zoho CRM working for your team.",
        items: [
          {
            icon: "settings",
            title: "Support & maintenance",
            text: "Fixes, small changes and check-ups from people who know your setup.",
          },
          {
            icon: "users",
            title: "Team training",
            text: "Practical sessions built around your own CRM and your team’s daily work.",
          },
          {
            icon: "check",
            title: "User adoption plans",
            text: "Clear steps and guides so the CRM becomes part of the daily routine.",
          },
          {
            icon: "refresh-cw",
            title: "Updates & improvements",
            text: "Your setup kept current as Zoho adds features and your business changes.",
          },
        ],
      },
      proof: { caseSlug: "furlong-painting", testimonialId: "beri-arif-jubaer" },
      pricing: { text: "Support plans start from {price} — fixed quote after a free call." },
      faq: {
        heading: "Support & training questions",
        ids: ["support-whats-included", "support-other-partner", "support-training-format", "support-contract"],
      },
    },
  },
];
