import Image from "next/image";
import { Icon } from "@/components/Icon/Icon";
import type { IconName } from "@/components/Icon/icons";
import { getFacts, getSiteSettings } from "@/sanity/content";
import s from "./ProofBar.module.css";
import { SHELL } from "@/lib/shell";

/**
 * Proof bar (mock 01-homepage section 3, row 1): partner badge · extensions · installs · rating,
 * shown as a raised card over the hero curve (user 2026-12-11).
 * Plain static numbers from Facts; any empty fact hides its item (decision 4.4).
 */
export async function ProofBar() {
  const [settings, facts] = await Promise.all([getSiteSettings(), getFacts()]);
  const { partnerBadge: badge } = settings;
  const proof = SHELL.proof;

  const all: {
    key: string;
    value?: string;
    label: string;
    icon: IconName;
    star: boolean;
  }[] = [
    {
      key: "extensions",
      value: facts.extensionCount,
      label: proof.extensionsLabel,
      icon: "layers",
      star: false,
    },
    {
      key: "installs",
      value: facts.activeInstalls,
      label: proof.installsLabel,
      icon: "download",
      star: false,
    },
    {
      key: "rating",
      value: facts.marketplaceRating,
      label: proof.ratingLabel,
      icon: "star-filled",
      star: true,
    },
  ];
  const stats = all.filter((stat) => stat.value);

  return (
    <div className={s.card}>
      <ul role="list" className={s.bar}>
        <li className={s.badgeItem}>
          <Image
            src={badge.src}
            alt={badge.alt}
            width={badge.width}
            height={badge.height}
            className={s.badge}
          />
        </li>
        {stats.map((stat) => (
          <li
            key={stat.key}
            className={`${s.stat} ${stat.star ? s.ratingItem : ""}`}
          >
            <span className={`${s.iconTile} ${stat.star ? s.star : ""}`}>
              <Icon name={stat.icon} size={24} />
            </span>
            <span className={s.text}>
              <span className={s.value}>{stat.value}</span>
              <span className={s.label}>{stat.label}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
