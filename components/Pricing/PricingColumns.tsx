import type { PriceTier } from "@/content/types";
import s from "./PricingColumns.module.css";

/**
 * "How we price" (02-services-hub section 5): 3 columns, no boxes, thin dividers.
 * A tier without a confirmed price still shows its title and line (never an invented price).
 */
export function PricingColumns({ tiers }: { tiers: PriceTier[] }) {
  return (
    <ul role="list" className={s.columns}>
      {tiers.map((tier) => (
        <li key={tier.id} className={s.column}>
          <h3 className={s.title}>{tier.title}</h3>
          {tier.price && <p className={s.price}>{tier.price}</p>}
          <p className={s.text}>{tier.text}</p>
        </li>
      ))}
    </ul>
  );
}
