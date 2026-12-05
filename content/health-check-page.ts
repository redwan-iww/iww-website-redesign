import type { HealthCheckPage } from "./types";

// Source: 09-health-check/health-check-prompts.md. SEO from docs/08 §7.
// Timeline: content/process.ts (report turnaround unconfirmed = hidden).
// The consultant row ([[consultant name]], [[approved photo]]) is left out until confirmed (backlog M15).
export const healthCheckPage: HealthCheckPage = {
  seo: {
    title: "Free Zoho CRM Health Check | Insta Web Works",
    description:
      "A free 30-minute review of your Zoho CRM: automation gaps, data quality and integrations. No obligation.",
  },
  hero: {
    eyebrow: "Free · 30 minutes · No obligation",
    heading: "Free Zoho CRM",
    highlight: "Health Check",
    text: "A senior consultant reviews your Zoho CRM with you, then sends a short report on what to fix first.",
    formTitle: "Book your free Health Check",
    formNote: "Takes 30 seconds · No obligation",
  },
  whatYouGet: {
    heading: "What you get",
    text: "A 30-minute review of your Zoho CRM, plus a short written report covering:",
    items: [
      { icon: "layers", title: "Unused features", text: "Paid-for features your team isn’t using yet." },
      { icon: "settings", title: "Automation opportunities", text: "Manual steps we can automate with workflows or Deluge." },
      { icon: "bar-chart-3", title: "Data quality", text: "Duplicates, gaps and messy fields that slow your team down." },
      { icon: "link", title: "Integration gaps", text: "Tools that should talk to your CRM but don’t." },
    ],
  },
  whoFor: {
    heading: "Is it for you?",
    statements: [
      "You’re on Zoho CRM, but it feels harder than it should.",
      "Your team works around the CRM instead of in it.",
      "You suspect you’re paying for features nobody uses.",
      "You’re planning changes and want a second opinion first.",
    ],
    note: "Not on Zoho CRM yet? Book anyway — we’ll review your current setup instead.",
  },
  next: { heading: "What happens next" },
  testimonialId: "beri-arif-jubaer",
  faq: {
    heading: "Health Check questions",
    ids: ["healthcheck-free", "healthcheck-on-zoho", "healthcheck-prep", "healthcheck-sell", "healthcheck-team"],
  },
};
