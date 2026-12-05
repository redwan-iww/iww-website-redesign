import type { Faq } from "./types";

// Source: FAQ sections in 02-services-hub, 03-service-pillar, 05-extension-detail,
// 09-health-check and 11-contact. The mocks only write out the FIRST answer of each list;
// the other answers are still to be written (empty = the question is hidden).
// Page content picks which FAQs it shows (by id) when each page is built.
export const faqs: Faq[] = [
  // Services hub ("Common questions")
  {
    id: "services-cost",
    question: "How much does Zoho CRM work cost?",
    // The mock's second sentence "Projects start from [[$X]]." waits for confirmed pricing (backlog M10).
    answer: "Most projects are fixed-price, quoted after a free Health Check.",
  },
  { id: "services-duration", question: "How long does a project take?" },
  { id: "outside-australia", question: "Do you work with businesses outside Australia?" },
  { id: "fix-other-partner", question: "Can you fix a setup another partner built?" },
  { id: "ongoing-support", question: "Do you offer ongoing support?" },

  // Service pillar: Customise & Develop ("Customisation questions")
  {
    id: "customise-what",
    question: "What can you build in Zoho CRM?",
    answer: "Custom modules, Deluge functions, widgets and client portals — anything Zoho CRM’s platform and APIs allow.",
  },
  { id: "customise-updates", question: "Will our customisations survive Zoho updates?" },
  { id: "customise-fix", question: "Can you fix customisations another partner built?" },
  { id: "customise-code-owner", question: "Who owns the code you write?" },
  { id: "customise-duration", question: "How long does a customisation project take?" },

  // Service pillars without a mock: DRAFT questions for IWW (backlog M11). No answers yet = hidden.
  // Implement & Migrate ("Implementation questions")
  { id: "implement-duration", question: "How long does a Zoho CRM implementation take?" },
  { id: "implement-migrate-data", question: "Can you move our data from another CRM or spreadsheets?" },
  { id: "implement-which-edition", question: "Which Zoho CRM edition do we need?" },
  { id: "implement-training", question: "Do you train our team before go-live?" },
  // Integrate & Automate ("Integration questions")
  { id: "integrate-which-tools", question: "Which tools can you connect to Zoho CRM?" },
  { id: "integrate-custom-api", question: "Can you connect a system that has its own API?" },
  { id: "integrate-extension-or-custom", question: "Should we use one of your extensions or a custom integration?" },
  { id: "integrate-duration", question: "How long does an integration project take?" },
  // Support & Training ("Support & training questions")
  { id: "support-whats-included", question: "What does ongoing support include?" },
  { id: "support-other-partner", question: "Can you support a setup another partner built?" },
  { id: "support-training-format", question: "Is training online or in person?" },
  { id: "support-contract", question: "Do we need a long-term contract?" },

  // Extension: WorkDrive for Zoho CRM ("WorkDrive for Zoho CRM questions")
  {
    id: "workdrive-custom-modules",
    question: "Does it work with custom modules?",
    answer: "Yes. It supports Leads, Contacts, Accounts, Deals and Campaigns, plus any custom module you add.",
  },
  {
    id: "workdrive-editions",
    question: "Which Zoho CRM editions are supported?",
    // Editions from the live WorkDrive page (instawebworks.com.au/workdrive-for-zoho-crm/).
    answer: "Standard, Professional, Enterprise, CRM Plus, Zoho One and Ultimate.",
  },
  { id: "workdrive-storage", question: "Where are my files stored, and who can see them?" },
  { id: "workdrive-trial", question: "What happens when the free trial ends?" },
  { id: "workdrive-cancel", question: "Can I cancel or switch plans anytime?" },

  // Health Check ("Health Check questions")
  {
    id: "healthcheck-free",
    question: "Is it really free?",
    answer: "Yes. No cost and no obligation — the report is yours to keep, whether you work with us or not.",
  },
  { id: "healthcheck-on-zoho", question: "Do I need to be on Zoho CRM already?" },
  { id: "healthcheck-prep", question: "What do you need from me before the call?" },
  { id: "healthcheck-sell", question: "Will you try to sell me something?" },
  { id: "healthcheck-team", question: "Can my whole team join the call?" },

  // Contact ("Before you book")
  {
    id: "contact-reply-time",
    question: "How quickly will you reply?",
    // Mock answer: "Within [[1 business day]]. Pick a time in the calendar after the form and you skip
    // the wait." The reply time is unconfirmed (docs/08 §11), so this stays hidden until it is.
  },
  { id: "contact-free-call", question: "What happens on the free call?" },
  {
    id: "contact-free",
    question: "Is the Health Check really free?",
    // Same answer as "Is it really free?" on the Health Check page (09-health-check mock).
    answer: "Yes. No cost and no obligation — the report is yours to keep, whether you work with us or not.",
  },
  { id: "contact-existing-client", question: "I’m an existing client — how do I get support?" },
];
