import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button/Button";
import { MobileMenu } from "@/components/MobileMenu/MobileMenu";
import { getFacts, getSiteSettings } from "@/sanity/content";
import s from "./Header.module.css";

/**
 * Sticky site header (mock 01-homepage section 1).
 * Mobile (< 768px): logo · small "Book" button · hamburger.
 * Desktop (≥ 768px): logo · 4 nav items · "Book a Free Health Check".
 */
export async function Header() {
  const [settings, facts] = await Promise.all([getSiteSettings(), getFacts()]);
  const { logo } = settings;

  return (
    <header className={s.header}>
      <div className={`container ${s.bar}`}>
        <Link href="/" className={s.logoLink} aria-label={settings.homeLinkLabel}>
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            loading="eager"
            className={s.logo}
          />
        </Link>

        <nav aria-label={settings.navLabel} className={s.nav}>
          <ul role="list" className={s.navList}>
            {settings.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={s.navLink}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={s.actions}>
          <Button href={settings.headerCta.href} className={s.desktopCta}>
            {settings.headerCta.label}
          </Button>
          <Button href={settings.mobileBookCta.href} size="sm" className={s.mobileCta}>
            {settings.mobileBookCta.label}
          </Button>
          <MobileMenu
            logo={logo}
            homeLinkLabel={settings.homeLinkLabel}
            menuLabel={settings.menuLabel}
            openLabel={settings.openMenuLabel}
            closeLabel={settings.closeMenuLabel}
            links={settings.mobileMenu.links}
            cta={settings.headerCta}
            rating={facts.marketplaceRating}
            ratingLabel={settings.mobileMenu.ratingLabel}
            email={settings.email}
            phone={settings.phone}
          />
        </div>
      </div>
    </header>
  );
}
