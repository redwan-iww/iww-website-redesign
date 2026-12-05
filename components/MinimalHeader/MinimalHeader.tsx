import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon/Icon";
import { getSiteSettings } from "@/sanity/content";
import type { Image as ImageType } from "@/sanity/types";
import s from "./MinimalHeader.module.css";

type ViewProps = {
  logo: ImageType;
  homeLinkLabel: string;
  callUsLabel: string;
  phone?: string;
};

/**
 * Minimal header for landing pages (mock 09-health-check section 1).
 * Logo + "Call us" phone link. No menu, no buttons.
 * Mobile: phone icon only (44px tap area). Desktop: icon + "Call us" + number.
 * The phone part is hidden while the number is unconfirmed (empty field).
 */
export function MinimalHeaderView({ logo, homeLinkLabel, callUsLabel, phone }: ViewProps) {
  return (
    <header className={s.header}>
      <div className={`container ${s.bar}`}>
        <Link href="/" className={s.logoLink} aria-label={homeLinkLabel}>
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            loading="eager"
            className={s.logo}
          />
        </Link>

        {phone && (
          <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className={s.call}>
            <Icon name="phone" size={24} className={s.icon} />
            <span className={s.label}>{callUsLabel}</span>
            <span className={s.number}>{phone}</span>
          </a>
        )}
      </div>
    </header>
  );
}

export async function MinimalHeader() {
  const settings = await getSiteSettings();
  return (
    <MinimalHeaderView
      logo={settings.logo}
      homeLinkLabel={settings.homeLinkLabel}
      callUsLabel={settings.callUsLabel}
      phone={settings.phone}
    />
  );
}
