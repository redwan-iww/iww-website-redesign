"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HomeLink } from "@/components/Header/HomeLink";
import { isCurrentPath } from "@/components/Header/isCurrentPath";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/Button/Button";
import { Icon } from "@/components/Icon/Icon";
import type { Image as ImageType, Link as LinkType } from "@/sanity/types";
import s from "./MobileMenu.module.css";

type Props = {
  logo: ImageType;
  homeLinkLabel: string;
  menuLabel: string;
  openLabel: string;
  closeLabel: string;
  links: LinkType[];
  cta: LinkType;
  rating?: string;
  ratingLabel: string;
  email: string;
  phone?: string;
};

/**
 * Mobile menu (D3): hamburger button + full-screen menu, below 768px only.
 * Uses a modal <dialog>: Esc closes it, focus stays inside, the page behind is inert.
 */
export function MobileMenu(props: Props) {
  const { logo, links, cta, rating, phone } = props;
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const pathname = usePathname();

  const close = useCallback(() => setOpen(false), []);

  // Open / close the dialog, lock page scroll, move focus in (first link) and back out (hamburger).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
      firstLinkRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
    if (!open) {
      document.documentElement.style.overflow = "";
      if (wasOpen.current) toggleRef.current?.focus();
    }
    wasOpen.current = open;
  }, [open]);

  // Links close the menu on tap. Also close it if the window grows to the desktop layout.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = () => desktop.matches && close();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, [close]);

  const isCurrent = (href: string) => isCurrentPath(pathname, href);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        className={s.toggle}
        aria-label={props.openLabel}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
      >
        <Icon name="menu" size={28} />
      </button>

      <dialog
        id="mobile-menu"
        ref={dialogRef}
        className={s.dialog}
        aria-label={props.menuLabel}
        onClose={close}
      >
        <div className={s.panel}>
          <div className={s.top}>
            <HomeLink aria-label={props.homeLinkLabel} className={s.logoLink} onClick={close}>
              <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className={s.logo} />
            </HomeLink>
            <button type="button" className={s.close} aria-label={props.closeLabel} onClick={close}>
              <Icon name="x" size={24} />
            </button>
          </div>

          <div className={s.body}>
            <nav aria-label={props.menuLabel}>
              <ul role="list" className={s.links}>
                {links.map((link, i) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      ref={i === 0 ? firstLinkRef : undefined}
                      className={s.link}
                      aria-current={isCurrent(link.href) ? "page" : undefined}
                      onClick={close}
                    >
                      <span className={s.linkText}>{link.label}</span>
                      <Icon name="chevron-right" size={20} className={s.chevron} />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className={s.cta}>
              <Button href={cta.href} fullWidth="always">
                {cta.label}
              </Button>
              {rating && (
                <p className={s.rating}>
                  {rating}
                  <Icon name="star-filled" size={18} className={s.star} />
                  {props.ratingLabel}
                </p>
              )}
            </div>

            <p className={s.contact}>
              <a href={`mailto:${props.email}`}>{props.email}</a>
              {phone && <a href={`tel:${phone.replace(/\s+/g, "")}`}>{phone}</a>}
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
