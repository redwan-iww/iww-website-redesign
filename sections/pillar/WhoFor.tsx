import type { Link } from "@/content/types";
import s from "./WhoFor.module.css";

type Props = {
  heading: string;
  statements: string[];
  footer?: { text: string; link?: Link }; // line under the list (+ optional link)
  background?: "white" | "alt";
};

/**
 * "Is this you?" / "Is it for you?" (03-service-pillar section 3, 09-health-check section 4):
 * statements with indigo dots (2 × 2 on desktop, stacked on mobile), then an optional line.
 */
export function WhoFor({ heading, statements, footer, background = "white" }: Props) {
  return (
    <section className={`section ${background === "alt" ? "section--alt" : ""}`} aria-labelledby="who-for-heading">
      <div className="container">
        <h2 id="who-for-heading" className="section-head">
          {heading}
        </h2>
        <ul role="list" className={s.list}>
          {statements.map((statement) => (
            <li key={statement} className={s.item}>
              {statement}
            </li>
          ))}
        </ul>
        {footer && (
          <p className={`${s.cta} ${footer.link ? "" : s.plain}`}>
            <span>{footer.text}</span> {footer.link && <a href={footer.link.href}>{footer.link.label}</a>}
          </p>
        )}
      </div>
    </section>
  );
}
