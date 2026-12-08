import Image from "next/image";
import Link from "next/link";
import { HomeLink } from "@/components/Header/HomeLink";
import { Icon } from "@/components/Icon/Icon";
import { getSiteSettings } from "@/sanity/content";
import type { FooterColumn } from "@/sanity/types";
import s from "./Footer.module.css";

function LinkList({ column }: { column: FooterColumn }) {
  return (
    <ul role="list" className={s.links}>
      {column.links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className={s.link}>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * Site footer (mock 01-homepage section 9, footer part).
 * Desktop: 4 columns (brand · Services · Company · Contact) + bottom line.
 * Mobile: brand block centred, Services and Company as "+" rows (native <details>,
 * no JavaScript), then Contact, social icons and the bottom line.
 */
export async function Footer() {
  const settings = await getSiteSettings();
  const { footer, logoOnDark: logo, partnerBadge: badge } = settings;
  const hq = settings.offices[0];

  return (
    <footer className={`on-dark ${s.footer}`}>
      <div className={`container ${s.grid}`}>
        <div className={s.brand}>
          <HomeLink aria-label={settings.homeLinkLabel} className={s.logoLink}>
            <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className={s.logo} />
          </HomeLink>
          <p className={s.tagline}>{footer.tagline}</p>
          <Image src={badge.src} alt={badge.alt} width={badge.width} height={badge.height} className={s.badge} />
        </div>

        <nav aria-label={footer.label} className={s.nav}>
          {footer.columns.map((column) => (
            <div key={column.title} className={s.column}>
              {/* Desktop: plain column */}
              <div className={s.desktopColumn}>
                <h3 className={s.heading}>{column.title}</h3>
                <LinkList column={column} />
              </div>
              {/* Mobile: collapsible row */}
              <details className={s.mobileColumn}>
                <summary className={s.summary}>
                  <span className={s.heading}>{column.title}</span>
                  <Icon name="plus" size={20} className={s.plus} />
                  <Icon name="minus" size={20} className={s.minus} />
                </summary>
                <LinkList column={column} />
              </details>
            </div>
          ))}
        </nav>

        <div className={s.contact}>
          <h3 className={s.heading}>{footer.contactTitle}</h3>
          <ul role="list" className={s.contactList}>
            {hq && (
              <li className={s.contactItem}>
                <Icon name="map-pin" size={20} className={s.contactIcon} />
                <span>{hq.address}</span>
              </li>
            )}
            <li className={s.contactItem}>
              <Icon name="mail" size={20} className={s.contactIcon} />
              <a href={`mailto:${settings.email}`} className={`${s.link} ${s.email}`}>
                {/* allow a line break after "@" in narrow columns */}
                {settings.email.split("@").map((part, i) => (
                  <span key={i}>
                    {part}
                    {i === 0 && (
                      <>
                        @<wbr />
                      </>
                    )}
                  </span>
                ))}
              </a>
            </li>
            {settings.phone && (
              <li className={s.contactItem}>
                <Icon name="phone" size={20} className={s.contactIcon} />
                <a href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`} className={s.link}>
                  {settings.phone}
                </a>
              </li>
            )}
          </ul>
          {settings.social.length > 0 && (
            <ul role="list" className={s.social}>
              {settings.social.map((item) => (
                <li key={item.platform}>
                  <a href={item.url} className={s.socialLink} target="_blank" rel="noopener noreferrer">
                    <Icon name={item.platform} size={28} label={item.label} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <p className={s.bottom}>
          <span>{footer.copyright}</span>
          {footer.legalLinks.map((link) => (
            <span key={link.href} className={s.bottomItem}>
              <span aria-hidden="true">·</span>
              <Link href={link.href} className={s.link}>
                {link.label}
              </Link>
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
