import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon/Icon";
import { RatingCount } from "@/components/RatingCount/RatingCount";
import type { Extension } from "@/sanity/types";
import { NotifyForm } from "./NotifyForm";
import s from "./ExtensionCard.module.css";
import { SHELL } from "@/lib/shell";

type Props = {
  extension: Extension;
  /**
   * simple = homepage: icon · name · line · one link (Marketplace, or the extension's page).
   * full   = Extensions hub / related: icon or initials beside the name · line · price + rating ·
   *          "View details →" (coming soon: tag + "Notify me" email field).
   * related = full card with the icon above the name on desktop (extension page, related).
   */
  variant?: "simple" | "full" | "related";
};

/** 48px icon, or an initials tile when there is no real icon (never invent a logo). */
export function ExtensionIcon({ extension, className = "" }: { extension: Extension; className?: string }) {
  if (extension.icon) {
    const { src, alt, width, height } = extension.icon;
    return (
      <span className={`${s.iconBox} ${className}`}>
        <Image src={src} alt={alt} width={width} height={height} className={s.iconImg} />
      </span>
    );
  }
  return (
    <span className={`${s.iconBox} ${s.initials} ${className}`} aria-hidden="true">
      {extension.initials}
    </span>
  );
}

/** Price + Marketplace rating line ("US$20/month   ★ 4.5 (27)"); nothing when both are empty. */
function PriceRating({ extension }: { extension: Extension }) {
  if (!extension.price && !extension.rating) return null;
  return (
    <p className={s.meta}>
      <span>{extension.price}</span>
      {extension.rating && (
        <span className={s.rating}>
          <Icon name="star-filled" size={16} className={s.star} />
          {extension.rating}
          <RatingCount count={extension.ratingCount} short />
        </span>
      )}
    </p>
  );
}

export async function ExtensionCard({ extension, variant = "full" }: Props) {
  const cardLabels = SHELL.cards;
  const detailHref = `/extensions/${extension.slug}/`;

  if (variant === "simple") {
    const toMarketplace = Boolean(extension.marketplaceUrl);
    return (
      <article className={`card ${s.card} ${s.simple} ${extension.popular ? s.isPopular : ""}`}>
        {/* "Most popular": one extension at most (Sanity tick box; user decision 2026-12-08). */}
        {extension.popular && <p className={s.popular}>{cardLabels.mostPopular}</p>}
        <ExtensionIcon extension={extension} />
        <h3 className={s.name}>{extension.name}</h3>
        {extension.summary && <p className={s.summary}>{extension.summary}</p>}
        {/* Price + rating added by user decision 2026-12-07 (the mock had none on the homepage). */}
        {!extension.comingSoon && <PriceRating extension={extension} />}
        {toMarketplace ? (
          <a href={extension.marketplaceUrl} className={s.link} target="_blank" rel="noopener noreferrer">
            {cardLabels.viewOnMarketplace}
          </a>
        ) : (
          <Link href={detailHref} className={s.link}>
            {cardLabels.viewDetails}
          </Link>
        )}
      </article>
    );
  }

  return (
    <article className={`card ${s.card} ${s.full} ${variant === "related" ? s.related : ""}`}>
      <ExtensionIcon extension={extension} />
      <h3 className={s.name}>{extension.name}</h3>
      {extension.summary && <p className={s.summary}>{extension.summary}</p>}

      <div className={s.foot}>
        {extension.comingSoon ? (
          <span className={s.soon}>{cardLabels.comingSoon}</span>
        ) : (
          <PriceRating extension={extension} />
        )}
        {extension.comingSoon ? (
          <NotifyForm
            product={extension.name}
            labels={{
              email: cardLabels.notifyEmailLabel,
              button: cardLabels.notifyButton,
              thanks: cardLabels.notifyThanks,
              error: cardLabels.notifyError,
            }}
          />
        ) : (
          <Link href={detailHref} className={s.link}>
            {cardLabels.viewDetails}
          </Link>
        )}
      </div>
    </article>
  );
}
