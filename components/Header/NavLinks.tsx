"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Link as LinkType } from "@/sanity/types";
import { isCurrentPath } from "./isCurrentPath";
import s from "./Header.module.css";

/** Desktop nav items; the current section is marked (indigo + thin amber underline). */
export function NavLinks({ items }: { items: LinkType[] }) {
  const pathname = usePathname();
  return (
    <ul role="list" className={s.navList}>
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className={s.navLink}
            aria-current={isCurrentPath(pathname, item.href) ? "page" : undefined}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
