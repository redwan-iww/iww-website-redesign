import { defineCliConfig } from "sanity/cli";

// Sanity CLI (validate, deploy schema, dataset tools). Values come from .env.local.
export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  },
});
