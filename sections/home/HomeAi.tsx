import { Fragment } from "react";
import { Button } from "@/components/Button/Button";
import { Icon } from "@/components/Icon/Icon";
import { getHomePage } from "@/sanity/content";
import s from "./HomeAi.module.css";

/**
 * "AI for Zoho CRM" (homepage, after "What we do"; user decision 2026-12-08, not in the mock).
 * Navy band: eyebrow pill, H2 with an amber highlight, line, 3 steps (meeting → AI → CRM),
 * a proof line with an amber check, a supporting line, then the Free Health Check button, a second
 * (outlined) button and a small tags line. Steps are numbered 01, 02, 03 (CSS counter).
 * Mobile: steps stacked, icon left. Desktop: 3 columns joined by arrows.
 * Look from the user's reference image (2026-12-08), without its background shapes.
 * Only delivered AI work is described here (decisions.md). Hidden when the heading is empty.
 */
export async function HomeAi() {
  const { ai } = await getHomePage();
  if (!ai?.heading) return null;
  const steps = ai.steps ?? [];

  return (
    <section id="home-ai" className={`section section--navy on-dark ${s.band}`} aria-labelledby="home-ai-heading">
      <div className="container">
        <div className={s.head}>
          {ai.eyebrow && <p className={s.eyebrow}>{ai.eyebrow}</p>}
          <h2 id="home-ai-heading" className={s.title}>
            {ai.heading} {ai.highlight && <span className={s.highlight}>{ai.highlight}</span>}
          </h2>
          {ai.text && <p className={s.text}>{ai.text}</p>}
        </div>

        {steps.length > 0 && (
          <ol className={s.steps}>
            {steps.map((step) => (
              <li key={step.title} className={s.step}>
                <span className={s.iconBox}>
                  <Icon name={step.icon} size={30} />
                </span>
                <div>
                  <h3 className={s.stepTitle}>{step.title}</h3>
                  {step.text && <p className={s.stepText}>{step.text}</p>}
                </div>
              </li>
            ))}
          </ol>
        )}

        {ai.proof && (
          <p className={s.proof}>
            <Icon name="circle-check" size={24} className={s.proofIcon} />
            {ai.proof}
          </p>
        )}

        {ai.supporting && <p className={s.supporting}>{ai.supporting}</p>}

        {(ai.button || ai.link) && (
          <div className={s.actions}>
            {ai.button && (
              <div className={s.buttonWrap}>
                <Button href={ai.button.href} tone="dark" fullWidth="mobile">
                  {ai.button.label}
                </Button>
                {ai.buttonNote && <p className={s.note}>{ai.buttonNote}</p>}
              </div>
            )}
            {ai.link && (
              <Button href={ai.link.href} variant="secondary" tone="dark" fullWidth="mobile">
                {ai.link.label}
              </Button>
            )}
          </div>
        )}

        {ai.tags && ai.tags.length > 0 && (
          <p className={s.tags}>
            {ai.tags.map((tag, i) => (
              <Fragment key={tag}>
                {i > 0 && " · "}
                <span>{tag}</span>
              </Fragment>
            ))}
          </p>
        )}
      </div>
    </section>
  );
}
