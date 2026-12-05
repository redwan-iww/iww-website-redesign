// Sanity connection settings, from env variables only (never committed; see .env.example).
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2026-12-01";

/** True once the project ID is set; until then the site keeps reading content/ (mock phase). */
export const sanityConfigured = projectId.length > 0;
