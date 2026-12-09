import Image from "next/image";
import NextLink from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs/Breadcrumbs";
import { Button } from "@/components/Button/Button";
import { Icon } from "@/components/Icon/Icon";
import { getFacts, getSiteSettings } from "@/sanity/content";
import type { Link, PageHeroContent } from "@/sanity/types";
import s from "./PageHero.module.css";
import { SHELL } from "@/lib/shell";

/** "7+ Marketplace extensions · 500+ active installs · 5.0 ★ Zoho Marketplace rating"; empty facts are left out. */
async function ProofRow() {
  const facts = await getFacts();
  const proof = SHELL.proof;
  const items = [
    facts.extensionCount && { key: "ext", value: facts.extensionCount, label: proof.extensionsLabel },
    facts.activeInstalls && { key: "inst", value: facts.activeInstalls, label: proof.installsLabel },
    facts.marketplaceRating && { key: "rate", value: facts.marketplaceRating, label: proof.ratingLabel, star: true },
  ].filter((i): i is { key: string; value: string; label: string; star?: boolean } => Boolean(i));
  if (items.length === 0) return null;
  return (
    <ul role="list" className={s.proof}>
      {items.map((i) => (
        <li key={i.key} className={s.proofItem}>
          <strong>{i.value}</strong>
          {i.star && <Icon name="star-filled" size={22} className={s.star} />}
          <span>{i.label}</span>
        </li>
      ))}
    </ul>
  );
}

type Props = {
  hero: PageHeroContent;
  /** Breadcrumb trail after "Home"; the last one is the current page. None on the 404. */
  crumbs?: Link[];
  /** Show the proof row (extensions · installs · rating, from Facts) under the line (Extensions hub). */
  proof?: boolean;
};

/**
 * Inner-page hero (02-services-hub section 2 and similar): navy gradient with a gentle
 * curved bottom edge, triangle mark top-right, everything centred: breadcrumb, H1 with
 * an amber highlight, line, one coral button, small rating + trust line.
 */
export async function PageHero({ hero, crumbs, proof }: Props) {
  const [settings, facts] = await Promise.all([getSiteSettings(), getFacts()]);
  const mark = settings.triangleMark;
  // "on Zoho Marketplace · Free 30-min review · No obligation": on mobile the part after
  // the first "·" goes on its own line (Services hub build notes).
  const [trustFirst, ...trustRest] = (hero.trustText ?? "").split(" · ");

  return (
    <section className={`on-dark ${s.hero}`}>
      <div className={`container ${s.inner}`}>
        <Image src={mark.src} alt={mark.alt} width={mark.width} height={mark.height} className={s.mark} />
        {crumbs && <Breadcrumbs items={crumbs} align="center" />}
        {hero.eyebrow && <p className={s.eyebrow}>{hero.eyebrow}</p>}
        <h1 className={s.title}>
          {hero.heading}
          {hero.highlight && (
            <>
              {" "}
              <span className={s.highlight}>{hero.highlight}</span>
            </>
          )}
          {hero.headingEnd && <> {hero.headingEnd}</>}
        </h1>
        {hero.text && <p className={s.text}>{hero.text}</p>}
        {proof && <ProofRow />}
        {hero.button && (
          <Button href={hero.button.href} fullWidth="mobile" className={s.button}>
            {hero.button.label}
          </Button>
        )}
        {hero.note && <p className={s.note}>{hero.note}</p>}
        {hero.link && (
          <NextLink href={hero.link.href} className={s.textLink}>
            {hero.link.label}
          </NextLink>
        )}
        {hero.trustText && (
          <p className={s.trust}>
            {facts.marketplaceRating && (
              <>
                <span>{facts.marketplaceRating}</span>
                <Icon name="star-filled" size={20} className={s.star} />
              </>
            )}
            <span>{trustFirst}</span>
            {trustRest.length > 0 && (
              <>
                <span className={s.sep} aria-hidden="true">
                  ·
                </span>
                <span className={s.trustRest}>{trustRest.join(" · ")}</span>
              </>
            )}
          </p>
        )}
      </div>
    </section>
  );
}
