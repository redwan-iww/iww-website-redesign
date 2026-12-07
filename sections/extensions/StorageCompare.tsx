import type { ReactNode } from "react";
import Link from "next/link";
import { ExtensionIcon } from "@/components/ExtensionCard/ExtensionCard";
import { RatingCount } from "@/components/RatingCount/RatingCount";
import { Icon } from "@/components/Icon/Icon";
import { getExtensions, getExtensionsPage } from "@/sanity/content";
import type { Extension } from "@/sanity/types";
import s from "./StorageCompare.module.css";
import { SHELL } from "@/lib/shell";

/**
 * "Which storage extension is right for you?" (04-extensions-hub section 4): #FAFAFA.
 * Desktop: comparison table on a white panel (rows: best if you use, price, rating, link).
 * Mobile: one mini-card per product with the same rows. Unconfirmed values show a dash.
 */
export async function StorageCompare() {
  const [{ compare }, all] = await Promise.all([getExtensionsPage(), getExtensions()]);
  // Section copy from Sanity; the table labels are shell text.
  const c = { ...compare, ...SHELL.compare };
  const cardLabels = SHELL.cards;
  const items = c.slugs
    .map((slug) => all.find((e) => e.slug === slug))
    .filter((e): e is Extension => Boolean(e));
  if (items.length === 0) return null;

  const label = (e: Extension) => e.shortName ?? e.name;
  const rating = (e: Extension) =>
    e.rating ? (
      <span className={s.rating}>
        <Icon name="star-filled" size={20} className={s.star} />
        {e.rating}
        <RatingCount count={e.ratingCount} short />
      </span>
    ) : (
      c.emptyValue
    );
  const rows: { label: string; value: (e: Extension) => ReactNode }[] = [
    { label: c.bestForLabel, value: (e) => e.bestIfYouUse ?? c.emptyValue },
    { label: c.priceLabel, value: (e) => e.price ?? c.emptyValue },
    // No row of dashes: the Rating row only appears once an extension has a confirmed rating.
    ...(items.some((e) => e.rating) ? [{ label: c.ratingLabel, value: rating }] : []),
  ];
  const detailLink = (e: Extension) => (
    <Link href={`/extensions/${e.slug}/`} className={s.link}>
      {cardLabels.viewDetails}
      <span className="visually-hidden">: {e.name}</span>
    </Link>
  );

  return (
    <section className="section section--alt" aria-labelledby="compare-heading">
      <div className="container">
        <div className={s.head}>
          <h2 id="compare-heading">{c.heading}</h2>
          <p className={s.lead}>{c.text}</p>
        </div>

        {/* Desktop: table */}
        <div className={`desktop-only ${s.panel}`}>
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">
                  <span className="visually-hidden">{c.labelsHeading}</span>
                </th>
                {items.map((e) => (
                  <th key={e.slug} scope="col" className={s.product}>
                    <ExtensionIcon extension={e} className={s.icon} />
                    <span>{label(e)}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row" className={s.rowLabel}>
                    {row.label}
                  </th>
                  {items.map((e) => (
                    <td key={e.slug}>{row.value(e)}</td>
                  ))}
                </tr>
              ))}
              <tr>
                <td />
                {items.map((e) => (
                  <td key={e.slug}>{detailLink(e)}</td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Mobile: one card per product */}
        <ul role="list" className={`mobile-only ${s.cards}`}>
          {items.map((e) => (
            <li key={e.slug} className={`card ${s.card}`}>
              <h3 className={s.cardHead}>
                <ExtensionIcon extension={e} className={s.icon} />
                {label(e)}
              </h3>
              <dl className={s.list}>
                {rows.map((row) => (
                  <div key={row.label} className={s.row}>
                    <dt>{row.label}</dt>
                    <dd>{row.value(e)}</dd>
                  </div>
                ))}
              </dl>
              {detailLink(e)}
            </li>
          ))}
        </ul>

        <p className={s.custom}>
          <span>{c.customText}</span> <Link href={c.customLink.href}>{c.customLink.label}</Link>
        </p>
      </div>
    </section>
  );
}
