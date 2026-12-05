import { Icon } from "@/components/Icon/Icon";
import type { IconName } from "@/components/Icon/icons";
import s from "./FeatureGrid.module.css";

type Props = {
  features: { heading: string; text?: string; items: { icon: IconName; title: string; text: string }[] };
  background?: "white" | "alt";
};

/**
 * Feature grid (05-extension-detail "Key features", 08-partners "What we build"): left-aligned
 * H2 (+ optional line), 3 × 2 grid with no boxes (icon, title, line). Mobile: icon on the left.
 */
export function FeatureGrid({ features, background = "white" }: Props) {
  return (
    <section className={`section ${background === "alt" ? "section--alt" : ""}`} aria-labelledby="features-heading">
      <div className="container">
        <h2 id="features-heading" className={s.title}>
          {features.heading}
        </h2>
        {features.text && <p className={s.lead}>{features.text}</p>}
        <ul role="list" className={s.grid}>
          {features.items.map((item) => (
            <li key={item.title} className={s.item}>
              <Icon name={item.icon} size={32} className={s.icon} />
              <h3 className={s.name}>{item.title}</h3>
              <p className={s.text}>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
