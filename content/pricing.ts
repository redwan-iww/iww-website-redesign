import type { PriceTier } from "./types";

// Source: 02-services-hub section 5 (How we price). All three prices are [[placeholders]]
// in the mock, so they stay empty until IWW confirms them (docs/08 §11, backlog M10).
// Moves into the Services page document when that page is built (6.4).
export const servicePricing: PriceTier[] = [
  { id: "projects", title: "Projects", text: "Fixed price, scoped after your free Health Check." },
  { id: "support-plans", title: "Support plans", text: "Ongoing fixes, changes and help for your team." },
  { id: "hourly", title: "Hourly work", text: "Small changes and ad-hoc developer time." },
];
