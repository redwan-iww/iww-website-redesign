import type { ContactPage } from "./types";

// Source: 11-contact/contact-prompts.md. Phone, hours, reply time, support portal, vendor email
// and the consultant row are unconfirmed: hidden (backlog M7, M15). Timeline: content/process.ts.
export const contactPage: ContactPage = {
  seo: {
    title: "Contact Insta Web Works | Book a Free Zoho Consultation",
    description:
      "Tell us what you need and pick a time. Zoho Authorized Partner with offices in Melbourne and Chattogram.",
  },
  breadcrumb: "Contact",
  hero: {
    heading: "Book a free Zoho",
    highlight: "consultation",
    text: "Tell us what you need and pick a time. A real consultant replies within {response}.",
    textFallback: "Tell us what you need and pick a time.",
    formNote: "Free 30-min review · No obligation",
  },
  reach: {
    heading: "Other ways to reach us",
    talkTitle: "Talk to us",
    // hours: [[Mon–Fri, 9 am–5 pm AEST]]
    // supportLink: { label: "Existing client? Go to the support portal →", href: [[support portal URL]] }
    // vendorText: "Selling services to us? Please email {email} instead.", vendorEmail: [[vendors@…]]
  },
  next: { heading: "What happens next" },
  faq: {
    heading: "Before you book",
    ids: ["contact-reply-time", "contact-free-call", "contact-free", "outside-australia", "contact-existing-client"],
  },
};
