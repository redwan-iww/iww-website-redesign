/**
 * Whether a nav link is the current section: exact match, or any page below it
 * (/services/customise-develop/ marks "Services"). The homepage link only matches "/".
 */
export function isCurrentPath(pathname: string | null, href: string) {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href.endsWith("/") ? href : `${href}/`);
}
