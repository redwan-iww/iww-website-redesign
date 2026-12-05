import { Icon } from "@/components/Icon/Icon";
import type { Faq } from "@/content/types";
import s from "./FaqAccordion.module.css";

type Props = {
  items: Faq[];
  /** Open the first question on load (as in every FAQ mock). Default true. */
  firstOpen?: boolean;
};

/**
 * FAQ accordion. Rows split by thin lines, question + indigo "+" / "−", answer below.
 * Built on native <details>/<summary>: keyboard- and screen-reader-friendly, no JavaScript.
 * FAQPage schema is added in step 8.3.
 */
export function FaqAccordion({ items, firstOpen = true }: Props) {
  if (items.length === 0) return null;

  return (
    <div className={s.list}>
      {items.map((faq, i) => (
        <details key={faq.id} className={s.item} open={firstOpen && i === 0}>
          <summary className={s.question}>
            <h3 className={s.questionText}>{faq.question}</h3>
            <Icon name="plus" size={24} className={s.plus} />
            <Icon name="minus" size={24} className={s.minus} />
          </summary>
          <p className={s.answer}>{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
