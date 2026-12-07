import Image from "next/image";
import { Breadcrumbs } from "@/components/Breadcrumbs/Breadcrumbs";
import { Button } from "@/components/Button/Button";
import { ExtensionIcon } from "@/components/ExtensionCard/ExtensionCard";
import { RatingCount } from "@/components/RatingCount/RatingCount";
import { Icon } from "@/components/Icon/Icon";
import { getExtensionsPage, getSiteSettings } from "@/sanity/content";
import type { Extension } from "@/sanity/types";
import s from "./ExtensionHero.module.css";
import { SHELL } from "@/lib/shell";

const SUFFIX = " for Zoho CRM";

/**
 * Extension hero (05-extension-detail section 2): navy, curved bottom edge.
 * Left: breadcrumb, icon + H1 (product name in amber), line, proof row (rating · price),
 * coral trial button (to the Marketplace) + "Documentation →", small note.
 * Right: a real screenshot when there is one; otherwise the left column is the whole hero.
 */
export async function ExtensionHero({ extension: e }: { extension: Extension }) {
  const [{ breadcrumb }, settings] = await Promise.all([getExtensionsPage(), getSiteSettings()]);
  const detail = SHELL.extension;
  const hero = e.page?.hero ?? {};
  const mark = settings.triangleMark;
  const highlight = hero.highlight ?? (e.name.endsWith(SUFFIX) ? e.name.slice(0, -SUFFIX.length) : undefined);
  const rest = highlight && e.name.startsWith(highlight) ? e.name.slice(highlight.length) : undefined;
  const text = hero.text ?? e.summary;
  const proof = [
    e.rating && (
      <>
        <strong>{e.rating}</strong>
        <Icon name="star-filled" size={22} className={s.star} />
        {detail.ratingLabel}
        <RatingCount count={e.ratingCount} />
      </>
    ),
    e.price,
  ].filter(Boolean);
  const trial = hero.trialLabel && e.marketplaceUrl;
  const shot = hero.screenshot;

  return (
    <section className={`section section--navy on-dark ${s.hero}`}>
      <div className={`container ${s.grid} ${shot ? s.withShot : ""}`}>
        <Image src={mark.src} alt={mark.alt} width={mark.width} height={mark.height} className={s.mark} />

        <div className={s.copy}>
          <Breadcrumbs
            items={[
              { label: breadcrumb, href: "/extensions/" },
              { label: e.name, href: `/extensions/${e.slug}/` },
            ]}
          />
          <div className={s.titleRow}>
            <ExtensionIcon extension={e} className={s.icon} />
            <h1 className={s.title}>
              {rest !== undefined ? (
                <>
                  <span className={s.highlight}>{highlight}</span>
                  {rest}
                </>
              ) : (
                e.name
              )}
            </h1>
          </div>
          {text && <p className={s.text}>{text}</p>}
          {proof.length > 0 && (
            <ul role="list" className={s.proof}>
              {proof.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          )}
          {(trial || e.docsUrl) && (
            <div className={s.actions}>
              {trial && (
                <Button href={e.marketplaceUrl!} external fullWidth="mobile">
                  {hero.trialLabel}
                </Button>
              )}
              {e.docsUrl && (
                <a href={e.docsUrl} className={s.docs} target="_blank" rel="noopener noreferrer">
                  {detail.docsLabel}
                </a>
              )}
            </div>
          )}
          {trial && hero.note && <p className={s.note}>{hero.note}</p>}
        </div>

        {shot && (
          <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} className={s.shot} preload />
        )}
      </div>
    </section>
  );
}
