import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

/** Published content, served from Sanity's CDN. */
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: "published",
});

/** Drafts (Next.js draft mode, step 7.12): needs the Viewer token, never sent to the browser. */
export const previewClient = client.withConfig({
  useCdn: false,
  perspective: "drafts",
  token: process.env.SANITY_API_READ_TOKEN,
});
