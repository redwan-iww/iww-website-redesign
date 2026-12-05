import type { SiteSettings } from "./types";

// Source: approved mocks 01-homepage sections 1 and 9 (+ homepage-simplified-prompts.md),
// decisions 2.1–2.3, docs/08 §7 and §9. Social URLs and legal page URLs from the live site.

export const siteSettings: SiteSettings = {
  // From the live site's instaweb.png (459×290, white text), trimmed; the dark copy
  // recolours only the white wordmark to ink. Replace with an official SVG when available.
  logo: { src: "/images/brand/iww-logo.png", alt: "Insta Web Works", width: 409, height: 248 },
  logoOnDark: { src: "/images/brand/iww-logo-white.png", alt: "Insta Web Works", width: 409, height: 248 },
  // Cropped from the mock asset zoho-authorized-partner.png.
  partnerBadge: { src: "/images/brand/zoho-authorized-partner.png", alt: "Zoho Authorized Partner", width: 307, height: 76 },
  homeLinkLabel: "Insta Web Works home",
  skipLinkLabel: "Skip to content",
  navLabel: "Main",
  menuLabel: "Menu",
  openMenuLabel: "Open menu",
  closeMenuLabel: "Close menu",
  breadcrumbLabel: "Breadcrumb",
  breadcrumbHome: "Home",
  callUsLabel: "Call us",
  nav: [
    { label: "Services", href: "/services/" },
    { label: "Extensions", href: "/extensions/" },
    { label: "Case Studies", href: "/case-studies/" },
    { label: "About", href: "/about/" },
  ],
  headerCta: { label: "Book a Free Health Check", href: "/health-check/" },
  mobileBookCta: { label: "Book", href: "/health-check/" },
  // Source: D3-mobile-menu/mobile-menu-prompts.md
  mobileMenu: {
    links: [
      { label: "Services", href: "/services/" },
      { label: "Extensions", href: "/extensions/" },
      { label: "Case Studies", href: "/case-studies/" },
      { label: "About", href: "/about/" },
      { label: "Contact", href: "/contact/" },
    ],
    ratingLabel: "on Zoho Marketplace",
  },
  footer: {
    tagline: "Zoho CRM consulting and development, Melbourne.",
    columns: [
      {
        title: "Services",
        links: [
          { label: "Implement & Migrate", href: "/services/implement-migrate/" },
          { label: "Customise & Develop", href: "/services/customise-develop/" },
          { label: "Integrate & Automate", href: "/services/integrate-automate/" },
          { label: "Support & Training", href: "/services/support-training/" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "Extensions", href: "/extensions/" },
          { label: "Case Studies", href: "/case-studies/" },
          { label: "About", href: "/about/" },
          { label: "Contact", href: "/contact/" },
        ],
      },
    ],
    contactTitle: "Contact",
    label: "Footer",
    copyright: "© 2026 Insta Web Works",
    legalLinks: [
      { label: "Privacy", href: "/privacy-policy/" },
      { label: "Terms", href: "/terms-conditions/" },
    ],
  },
  closingCta: {
    heading: "Ready to make Zoho CRM work for you?",
    text: "Book a free 30-minute Health Check. No obligation.",
    button: { label: "Book a Free Health Check", href: "/health-check/" },
    ratingLabel: "on Zoho Marketplace",
  },
  // Decorative (empty alt on purpose: it repeats the logo motif and carries no information).
  triangleMark: { src: "/images/brand/iww-triangle-mark.png", alt: "", width: 304, height: 296 },
  // Source: hero mocks (fields) and docs/08 §6 (dropdown options). Step 2 fields: phase 5.
  leadForm: {
    title: "Get your free CRM Health Check",
    stepLabel: "Step {n} of 2",
    nameLabel: "Full name",
    emailLabel: "Work email",
    needLabel: "What do you need?",
    needOptions: [
      "Implementation",
      "Customisation & Development",
      "Integration",
      "Extension support",
      "Partner – white-label",
      "Other",
    ],
    needPresets: { partner: "Partner – white-label", extension: "Extension support" },
    continueLabel: "Continue",
    // Step 2: D1-form-step-2 (prompt + build notes)
    backLabel: "Back",
    step2Title: "Almost done — tell us a bit more",
    companyLabel: "Company",
    zohoLabel: "Do you use Zoho CRM?",
    zohoOptions: ["Yes", "No", "Evaluating"],
    teamSizeLabel: "Team size",
    teamSizeOptions: ["1–5", "6–20", "21–50", "51–200", "200+"],
    timelineLabel: "Timeline",
    timelineOptions: ["ASAP", "1–3 months", "3–6 months", "Just exploring"],
    budgetLabel: "Budget range (optional)",
    budgetOptions: [], // [[placeholder ranges]] in the brief: hidden until IWW confirms them
    messageLabel: "Message (optional)",
    submitLabel: "Book my free Health Check",
    privacyNote: "We only use your details to arrange your Health Check.",
    errors: {
      name: "Please enter your name.",
      email: "Please enter a valid work email.",
      need: "Please choose what you need.",
      company: "Please enter your company name.",
      zoho: "Please choose one.",
      teamSize: "Please choose your team size.",
      timeline: "Please choose a timeline.",
    },
    // Success + booking: D2-form-success (prompt + build notes)
    success: {
      title: "Thanks — we’ve got your details",
      text: "Pick a time for your free 30-min Health Check.",
      prevMonthLabel: "Previous month",
      nextMonthLabel: "Next month",
      slots: ["9:30 am", "11:00 am", "2:00 pm", "3:30 pm"],
      timeZoneNote: "Times shown in Melbourne time (AEDT)",
      confirmLabel: "Confirm booking",
      fallback: "Not ready to book? We’ll email you within {response}.",
      fallbackNoFact: "Not ready to book? We’ll email you to arrange a time.",
      booked: "You’re booked for {date}, {time}. A calendar invite is on its way.",
    },
  },
  // Source: 01-homepage section 3 (Proof & clients)
  proof: {
    extensionsLabel: "Marketplace extensions",
    installsLabel: "active installs",
    ratingLabel: "Zoho Marketplace rating",
    clientsLabel: "Trusted by growing businesses across Australia & beyond",
  },
  // Source: 01-homepage section 5, 04-extensions-hub section 3, 06-case-studies-hub section 4
  cardLabels: {
    viewOnMarketplace: "View on Marketplace →",
    viewDetails: "View details →",
    comingSoon: "Coming soon",
    readStory: "Read the full story →",
    notifyEmailLabel: "Your email",
    notifyButton: "Notify me",
    notifyThanks: "Thanks — we’ll email you when it’s ready.",
    notifyError: "Enter a valid email address.",
    starsLabel: "Rated {n} out of 5",
  },
  offices: [
    {
      name: "Melbourne HQ",
      address: "12 Dimboola Rd, Broadmeadows VIC 3047",
      role: "Management, consulting and client meetings",
    },
    {
      name: "Chattogram engineering office",
      role: "Our in-house development and support team",
      address: "A K Tower, 3rd Floor, 599 Ramjoy Mahajon Lane, Khatungonj, Chattogram",
    },
  ],
  email: "admin@instawebworks.com.au",
  phone: undefined, // [[phone number]] not confirmed: hidden
  social: [
    { platform: "linkedin", url: "https://www.linkedin.com/company/insta-web-works/", label: "Insta Web Works on LinkedIn" },
    { platform: "youtube", url: "https://www.youtube.com/@easypluginz", label: "Insta Web Works on YouTube" },
    { platform: "facebook", url: "https://www.facebook.com/instawebworks/", label: "Insta Web Works on Facebook" },
  ],
  defaultSeo: {
    title: "Zoho CRM Consultant & Developer Australia | Insta Web Works",
    description:
      "Certified Zoho Partner in Melbourne. Zoho CRM customisation, integration & automation, plus 7+ Marketplace extensions. Book a free Health Check.",
  },
};
