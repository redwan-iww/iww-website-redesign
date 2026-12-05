import Image from "next/image";
import type { CSSProperties } from "react";
import { getClientLogos, getSiteSettings } from "@/sanity/content";
import s from "./ClientLogos.module.css";

/**
 * Client logo strip (mock 01-homepage section 3, row 2): label + greyscale logos.
 * Each logo is sized from its shape so wide and tall logos look balanced.
 * Mobile: one horizontally scrolling row. Desktop: one row, evenly spread.
 */
export async function ClientLogos() {
  const [settings, logos] = await Promise.all([getSiteSettings(), getClientLogos()]);
  if (logos.length === 0) return null;
  const label = settings.proof.clientsLabel;

  return (
    <div className={s.strip}>
      <p className={s.label} id="client-logos-label">
        {label}
      </p>
      {/* Focusable so keyboard users can scroll the row on mobile. */}
      <div className={s.scroller} role="region" aria-labelledby="client-logos-label" tabIndex={0}>
        <ul role="list" className={s.list}>
          {logos.map(({ id, logo }) => (
            <li key={id} className={s.item}>
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className={s.logo}
                style={{ "--ratio": logo.width / logo.height } as CSSProperties}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
