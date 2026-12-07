import { sendGAEvent } from "@next/third-parties/google";

/**
 * Conversion events for GA4 (UX review #14). Nothing is sent unless NEXT_PUBLIC_GA_ID is set
 * (Vercel → Environment Variables); until then the site loads no analytics at all.
 *   form_start          first time a visitor clicks into a form
 *   form_step_1_complete step 1 passed (name, email, need)
 *   generate_lead       step 2 submitted by a person (honeypot catches are not counted)
 */
export function track(event: "form_start" | "form_step_1_complete" | "generate_lead", params: Record<string, string>) {
  if (!process.env.NEXT_PUBLIC_GA_ID) return;
  sendGAEvent("event", event, params);
}
