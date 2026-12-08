import { Icon } from "@/components/Icon/Icon";
import { getSiteSettings } from "@/sanity/content";
import s from "./BackToTop.module.css";

/**
 * "Back to top" button (user request 2026-12-08; not in the mocks). Every page, bottom-right.
 * A plain link to #main (like the skip link), so focus moves to the top too. No JavaScript:
 * it fades in after about one screen of scrolling with a CSS scroll-driven animation; browsers
 * without that support keep it hidden. Hidden if the label is empty in Sanity.
 */
export async function BackToTop() {
  const { backToTopLabel } = await getSiteSettings();
  if (!backToTopLabel) return null;
  return (
    <a href="#main" className={s.button} aria-label={backToTopLabel} title={backToTopLabel}>
      <Icon name="arrow-up" size={22} />
    </a>
  );
}
