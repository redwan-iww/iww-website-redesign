/**
 * Shell text: fixed interface labels that repeat wherever a component or page template is
 * used. They live in code, next to the components (user decision 2026-12-07). What each page
 * actually says (headings, copy, facts, FAQs, quotes, prices, contact details) stays in Sanity.
 *
 * Wording is from the approved mocks; change it here, not in Sanity.
 */
export const SHELL = {
  /** Card and link labels (extension, case study, pillar, review cards). */
  cards: {
    viewDetails: "View details →",
    /** Second, quieter link on homepage extension cards (opens the listing in a new tab). */
    marketplaceShort: "Zoho Marketplace ↗",
    comingSoon: "Coming soon",
    /** Badge on the one extension ticked "popular" in Sanity (homepage card). */
    mostPopular: "Most popular",
    /** Badge on the one extension ticked "newArrival" in Sanity (homepage card; user decision 2026-12-12). */
    newArrival: "New arrival",
    readStory: "Read the full story →",
    /** Homepage "What we do": all 4 links; screen readers also hear the service name. */
    learnMore: "Learn more",
    notifyEmailLabel: "Your email",
    notifyButton: "Notify me",
    notifyThanks: "Thanks — we’ll email you when it’s ready.",
    notifyError: "Enter a valid email address.",
    /** Screen-reader text for review stars. */
    stars: (n: number) => `Rated ${n} out of 5`,
    /** After an extension's rating: "(27 ratings)"; the word is for screen readers on cards. */
    ratingsWord: "ratings",
  },

  /** Proof strip (homepage, Case studies hub) and the Extensions hero proof row. */
  proof: {
    extensionsLabel: "Marketplace extensions",
    installsLabel: "Marketplace installs",
    ratingLabel: "Zoho Marketplace rating",
    clientsLabel: "Trusted by growing businesses around the world",
  },

  /** Service pillar template (03-service-pillar), and the form heroes on Health Check / Contact. */
  pillar: {
    formNote: "Free 30-min review · No obligation",
    partnerText: "Zoho Authorized Partner",
    ratingLabel: "on Zoho Marketplace",
    whoForHeading: "Is this you?",
    whoForText: "Sound familiar? That’s exactly what we fix.",
    whoForLink: { label: "Book a free Health Check →", href: "#pillar-form" },
    proofHeading: "Results, not promises",
    caseLabel: "Case study",
    processHeading: "How a project works",
    /** Shown while a pillar's starting price is unconfirmed. */
    pricingFallback: "Every project gets a fixed quote after a free call.",
  },

  /** Extension detail template (05-extension-detail). */
  extension: {
    ratingLabel: "on Zoho Marketplace",
    docsLabel: "Documentation →",
    guideLabel: "Read the setup guide →",
    pricesInLabel: "Prices in",
    customTitle: "Want it tailored to your workflow?",
    /** Used when an extension has no custom-work line of its own (Sanity). */
    customText: "We built it, so we can extend it.",
    customLink: { label: "Talk to the developers →", href: "/contact/?need=extension" },
    relatedHeading: "Related extensions",
    guidesHeading: "Guides and articles",
    guidesAll: "See all in the blog →",
  },

  /** Storage comparison table on the Extensions hub. */
  compare: {
    labelsHeading: "Compare",
    bestForLabel: "Best if you use",
    priceLabel: "Price",
    ratingLabel: "Rating",
    /** Shown in a cell whose price or rating is unconfirmed. */
    emptyValue: "—",
  },

  /** Case study template (07-case-study-detail). */
  caseStudy: {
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

  /** Blog (hub, category pages, post template). */
  blog: {
    readArticle: "Read the article →",
    publishedLabel: "Published",
    updatedLabel: "Updated",
    topicsLabel: "Topics",
    backLink: { label: "← Back to the blog", href: "/blog/" },
    /** Dates as “March 3, 2026”. */
    date: (iso: string) => new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }),
  },
};
