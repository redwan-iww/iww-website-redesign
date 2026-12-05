import { Icon } from "@/components/Icon/Icon";
import type { ExtensionPageContent } from "@/content/types";
import s from "./ProblemsFixes.module.css";

/**
 * Problems & fixes (05-extension-detail section 3): white, no boxes. Desktop: two columns
 * ("Without it" / "With …") with thin row lines. Mobile: problem above its fix, no headers.
 */
export function ProblemsFixes({ problems }: { problems: NonNullable<ExtensionPageContent["problems"]> }) {
  return (
    <section className="section" aria-labelledby="problems-heading">
      <div className="container">
        <h2 id="problems-heading" className={`section-head ${s.title}`}>
          {problems.heading}
        </h2>
        <div className={s.heads} aria-hidden="true">
          <span className={s.without}>{problems.withoutLabel}</span>
          <span className={s.with}>{problems.withLabel}</span>
        </div>
        <ul role="list" className={s.rows}>
          {problems.items.map((item) => (
            <li key={item.problem} className={s.row}>
              <p className={s.problem}>
                <span className="visually-hidden">{problems.withoutLabel}: </span>
                <span aria-hidden="true" className={s.dash}>
                  –
                </span>
                {item.problem}
              </p>
              <p className={s.fix}>
                <span className="visually-hidden">{problems.withLabel}: </span>
                <span className={s.check} aria-hidden="true">
                  <Icon name="check" size={14} />
                </span>
                {item.fix}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
