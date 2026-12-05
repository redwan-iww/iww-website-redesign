import { getSiteSettings } from "@/sanity/content";

/** First link on every site page, for keyboard users (not shown in the Studio). */
export async function SkipLink() {
  const { skipLinkLabel } = await getSiteSettings();
  return (
    <a href="#main" className="skip-link">
      {skipLinkLabel}
    </a>
  );
}
