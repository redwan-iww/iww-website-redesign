import { defineEnableDraftMode } from "next-sanity/draft-mode";
import { client } from "@/sanity/lib/client";

// Draft preview (step 7.12): Studio's Presentation tool calls this with a secret it creates,
// then shows the site with unpublished changes. Uses the Viewer token (server only).
export const { GET } = defineEnableDraftMode({
  client: client.withConfig({ token: process.env.SANITY_API_READ_TOKEN }),
});
