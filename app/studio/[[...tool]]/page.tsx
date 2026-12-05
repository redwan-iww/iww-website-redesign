import { NextStudio } from "next-sanity/studio";
import config from "../../../sanity.config";

// Sanity Studio at /studio (step 7.2). Content editors log in with their Sanity account.
export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
