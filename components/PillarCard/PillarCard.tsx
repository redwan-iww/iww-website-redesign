import Link from "next/link";
import { Icon } from "@/components/Icon/Icon";
import type { ServicePillar } from "@/sanity/types";
import s from "./PillarCard.module.css";

type Props = {
  pillar: ServicePillar;
  /**
   * plain = homepage "What we do" item (no box): icon · problem · title · line · link.
   * card  = Services hub card (bordered): icon · title · "Best for" · 3 capabilities · link.
   */
  variant?: "plain" | "card";
  /** plain only: short shared link text ("Learn more →"); the pillar name is added for screen readers. */
  linkLabel?: string;
};

export function PillarCard({ pillar, variant = "card", linkLabel }: Props) {
  const href = `/services/${pillar.slug}/`;

  if (variant === "plain") {
    return (
      // Parts are direct children so the 4 columns can share rows on desktop (subgrid):
      // every title, line and link lines up even when a question wraps to 2 lines.
      <article className={s.plain}>
        <Icon name={pillar.icon} size={40} className={s.icon} />
        <p className={s.problem}>
          <em>{pillar.problem}</em>
        </p>
        <h3 className={s.title}>{pillar.title}</h3>
        <p className={s.text}>{pillar.summary}</p>
        <Link href={href} className={s.link}>
          {linkLabel ? (
            <>
              {linkLabel.replace(/\s*→\s*$/, "")}
              <span className="visually-hidden">: {pillar.title}</span>
              {/→\s*$/.test(linkLabel) && <span aria-hidden="true">&nbsp;→</span>}
            </>
          ) : (
            pillar.learnLinkLabel
          )}
        </Link>
      </article>
    );
  }

  return (
    <article className={`card ${s.card}`}>
      <Icon name={pillar.icon} size={40} className={s.icon} />
      <h3 className={s.title}>{pillar.title}</h3>
      <p className={s.bestFor}>
        <em>{pillar.bestFor}</em>
      </p>
      <ul className={s.capabilities}>
        {pillar.capabilities.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <Link href={href} className={s.link}>
        {pillar.exploreLinkLabel}
      </Link>
    </article>
  );
}
