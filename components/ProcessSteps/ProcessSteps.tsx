import type { CSSProperties } from "react";
import type { ProcessStep } from "@/content/types";
import s from "./ProcessSteps.module.css";

/**
 * Process timeline ("How a project works", "What happens next"): thin indigo line,
 * small dots, no numbered circles, no cards.
 * Desktop: horizontal, the line runs from the first dot to the last; each dot sits
 * above the left edge of its step. Mobile: vertical, line on the left.
 */
export function ProcessSteps({ steps }: { steps: ProcessStep[] }) {
  return (
    <ol className={s.steps} style={{ "--steps": steps.length } as CSSProperties}>
      {steps.map((step) => (
        <li key={step.name} className={s.step}>
          <h3 className={s.name}>{step.name}</h3>
          {step.timing && <p className={s.timing}>{step.timing}</p>}
          <p className={s.text}>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
