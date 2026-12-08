"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

/**
 * Logo link to the homepage (header, mobile menu, footer). On the homepage itself a link to "/"
 * does nothing in Next.js, so it scrolls back to the top instead (smooth via globals.css,
 * instant with reduced motion) and drops any #anchor from the address (user request 2026-12-08).
 */
export function HomeLink({ onClick, ...props }: Omit<ComponentProps<typeof Link>, "href">) {
  const pathname = usePathname();

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    if (pathname !== "/" || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    if (location.hash) history.replaceState(null, "", "/");
    // After the mobile menu (if open) has closed and unlocked scrolling.
    requestAnimationFrame(() => window.scrollTo({ top: 0 }));
  }

  return <Link href="/" {...props} onClick={handleClick} />;
}
