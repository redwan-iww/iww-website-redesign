import type { ProcessStep } from "./types";

// Timelines from the approved mocks. Timings shown as [[placeholders]] in the mocks are
// unconfirmed and stay empty (docs/08 §11). Each list moves into its page document
// when that page is built.

// 03-service-pillar section 6 (How a project works)
export const projectSteps: ProcessStep[] = [
  { name: "Free Health Check", timing: "30 minutes", text: "We review your CRM and what you need." },
  { name: "Fixed-price proposal", text: "Scope, timeline and a fixed price." }, // [[within 48 hours]]
  { name: "Build & launch", text: "We build, test and train your team." }, // [[typically 2–8 weeks]]
  { name: "Support & improve", timing: "Ongoing", text: "Optional support plan after launch." },
];

// 08-partners section 4 (How working with us works)
export const partnerSteps: ProcessStep[] = [
  { name: "Intro call & NDA", timing: "30 minutes", text: "We learn how you work and sign your NDA before any client details are shared." },
  { name: "Scope & quote", text: "A fixed price per project, or a block of hours at your partner rate." }, // [[within 48 hours]]
  { name: "We build, you deliver", timing: "Your brand, your client", text: "We work in your tools and your process. Your client only sees you." },
];

// 09-health-check section 5 (What happens next)
export const healthCheckSteps: ProcessStep[] = [
  { name: "Book a time", timing: "Right after the form", text: "Pick a 30-minute slot that suits you." },
  { name: "We review your CRM", timing: "30 minutes", text: "A senior consultant walks through your setup with you." },
  { name: "Get your report", text: "Clear next steps, whether you work with us or not." }, // [[within 2 business days]]
];

// 11-contact section 4 (What happens next)
export const contactSteps: ProcessStep[] = [
  { name: "We reply", text: "A real consultant gets back to you, not a bot." }, // [[within 1 business day]]
  { name: "Free 30-min call", timing: "At a time you choose", text: "We talk through your CRM and what you need." },
  { name: "Fixed-price proposal", text: "Scope, timeline and a fixed price. No obligation." }, // [[within 48 hours]]
];
