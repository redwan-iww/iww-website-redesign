import { Icon } from "@/components/Icon/Icon";
import type { Plan } from "@/content/types";
import s from "./PlanCards.module.css";

type Props = {
  plans: Plan[];
  /** Listed in every card under a thin line. */
  features?: string[];
};

/**
 * Extension plan cards (05-extension-detail section 6): Monthly + Yearly side by side.
 * The highlighted plan (Yearly) has an indigo border and comes first on mobile.
 * Plans without a confirmed price are not shown.
 */
export function PlanCards({ plans, features = [] }: Props) {
  const shown = plans.filter((plan) => plan.price);
  if (shown.length === 0) return null;

  return (
    <ul role="list" className={s.cards}>
      {shown.map((plan) => (
        <li key={plan.id} className={`card ${s.card} ${plan.highlight ? s.highlight : ""}`}>
          <p className={s.labelRow}>
            <span className={s.label}>{plan.label}</span>
            {plan.badge && <span className={s.badge}>{plan.badge}</span>}
          </p>
          <p className={s.price}>
            <span className={s.amount}>{plan.price}</span>
            <span className={s.period}>{plan.period}</span>
          </p>
          {plan.note && <p className={s.note}>{plan.note}</p>}
          {features.length > 0 && (
            <ul role="list" className={s.features}>
              {features.map((feature) => (
                <li key={feature}>
                  <Icon name="check" size={18} className={s.check} />
                  {feature}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}
