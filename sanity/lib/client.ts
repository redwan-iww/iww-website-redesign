import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

/**
 * Published content, read from the live API rather than Sanity's CDN: the result is cached by
 * Next ("use cache") until the publish webhook clears it, and the CDN can still hold the old
 * answer for a while after a publish, which would then stay cached until the next publish.
 */
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  perspective: "published",
});

/** Drafts (Next.js draft mode, step 7.12): needs the Viewer token, never sent to the browser. */
export const previewClient = client.withConfig({
  useCdn: false,
  perspective: "drafts",
  token: process.env.SANITY_API_READ_TOKEN,
});
