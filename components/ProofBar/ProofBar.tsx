import Image from "next/image";
import { Icon } from "@/components/Icon/Icon";
import { getFacts, getSiteSettings } from "@/sanity/content";
import s from "./ProofBar.module.css";
import { SHELL } from "@/lib/shell";

/**
 * Proof bar (mock 01-homepage section 3, row 1): partner badge · extensions · installs · rating.
 * Plain static numbers from Facts; any empty fact hides its item (decision 4.4).
 * Mobile (as in the mobile mock): badge row, then 2 stats side by side, then the rating row.
 * Desktop: one row, evenly spread.
 */
export async function ProofBar() {
  const [settings, facts] = await Promise.all([getSiteSettings(), getFacts()]);
  const { partnerBadge: badge } = settings;
  const proof = SHELL.proof;

  const stats = [
    { key: "extensions", value: facts.extensionCount, label: proof.extensionsLabel, star: false },
    { key: "installs", value: facts.activeInstalls, label: proof.installsLabel, star: false },
    { key: "rating", value: facts.marketplaceRating, label: proof.ratingLabel, star: true },
  ].filter((stat) => stat.value);

  return (
    <ul role="list" className={s.bar}>
      <li className={s.badgeItem}>
        <Image src={badge.src} alt={badge.alt} width={badge.width} height={badge.height} className={s.badge} />
      </li>
      {stats.map((stat) => (
        <li key={stat.key} className={`${s.stat} ${stat.star ? s.ratingItem : ""}`}>
          <span className={s.value}>
            {stat.value}
            {stat.star && <Icon name="star-filled" size={24} className={s.star} />}
          </span>
          <span className={s.label}>{stat.label}</span>
        </li>
      ))}
    </ul>
  );
}
