import { GoogleAnalytics } from "@next/third-parties/google";

/**
 * GA4, loaded after the page is interactive (speed stays 90+). Only on site pages, never in
 * /studio (backlog M17). Off until NEXT_PUBLIC_GA_ID is set in Vercel.
 */
export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID;
  return id ? <GoogleAnalytics gaId={id} /> : null;
}
