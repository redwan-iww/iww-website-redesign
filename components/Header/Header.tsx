import Image from "next/image";
import { Button } from "@/components/Button/Button";
import { MobileMenu } from "@/components/MobileMenu/MobileMenu";
import { getFacts, getSiteSettings } from "@/sanity/content";
import { HomeLink } from "./HomeLink";
import { NavLinks } from "./NavLinks";
import s from "./Header.module.css";

/**
 * Sticky site header (mock 01-homepage section 1).
 * Mobile (< 768px): logo · small "Book" button · hamburger.
 * Desktop (≥ 768px): logo · 4 nav items (current section marked) · "Book a Free Health Check".
 */
/** ctaHref: on the Health Check page the "Book" buttons jump to the form on that page. */
export async function Header({ ctaHref }: { ctaHref?: string } = {}) {
  const [settings, facts] = await Promise.all([getSiteSettings(), getFacts()]);
  const { logo } = settings;
  const cta = ctaHref ? { ...settings.headerCta, href: ctaHref } : settings.headerCta;

  return (
    <header className={s.header}>
      <div className={`container ${s.bar}`}>
        <HomeLink className={s.logoLink} aria-label={settings.homeLinkLabel}>
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            loading="eager"
            className={s.logo}
          />
        </HomeLink>

        <nav aria-label={settings.navLabel} className={s.nav}>
          <NavLinks items={settings.nav} />
        </nav>

        <div className={s.actions}>
          <Button href={cta.href} className={s.desktopCta}>
            {cta.label}
          </Button>
          <Button href={ctaHref ?? settings.mobileBookCta.href} size="sm" className={s.mobileCta}>
            {settings.mobileBookCta.label}
          </Button>
          <MobileMenu
            logo={logo}
            homeLinkLabel={settings.homeLinkLabel}
            menuLabel={settings.menuLabel}
            openLabel={settings.openMenuLabel}
            closeLabel={settings.closeMenuLabel}
            links={settings.mobileMenu.links}
            cta={cta}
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
