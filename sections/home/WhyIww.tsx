import Link from "next/link";
import { Icon } from "@/components/Icon/Icon";
import { fillFacts, getFacts, getHomePage } from "@/sanity/content";
import s from "./WhyIww.module.css";

/**
 * "Why Insta Web Works" (01-homepage section 7): white, no boxes.
 * 3 reasons, then how we work (step → step), then the partner line.
 */
export async function WhyIww() {
  const [{ whyIww }, facts] = await Promise.all([getHomePage(), getFacts()]);

  return (
    <section className="section" aria-labelledby="why-iww-heading">
      <div className="container">
        <h2 id="why-iww-heading" className={s.title}>
          {whyIww.heading}
        </h2>

        <ul role="list" className={s.items}>
          {whyIww.items.map((item) => {
            const text = fillFacts(item.text, facts) ?? item.textFallback;
            return (
              <li key={item.title} className={s.item}>
                <Icon name={item.icon} size={48} className={s.icon} />
                <div className={s.body}>
                  <h3 className={s.itemTitle}>{item.title}</h3>
                  {text && <p className={s.itemText}>{text}</p>}
                </div>
              </li>
            );
          })}
        </ul>

        <ol className={s.process}>
          {whyIww.process.map((step) => (
            <li key={step} className={s.step}>
              {step}
            </li>
          ))}
        </ol>

        <div className={s.partner}>
          <span>{whyIww.partnerText}</span>{" "}
          <Link href={whyIww.partnerLink.href} className={s.partnerLink}>
            {whyIww.partnerLink.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
