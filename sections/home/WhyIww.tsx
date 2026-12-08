import Link from "next/link";
import { Icon } from "@/components/Icon/Icon";
import { fillFacts, getFacts, getHomePage } from "@/sanity/content";
import { SHELL } from "@/lib/shell";
import s from "./WhyIww.module.css";

/**
 * "Why Insta Web Works" (01-homepage section 7). Face-lift (user decision 2026-12-08):
 * 3 reasons as cards (icon tile, ink title, grey line), then the project steps as a
 * numbered strip in a light indigo panel, then the partner line.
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
              <li key={item.title} className={`card ${s.item}`}>
                <span className={s.iconTile} aria-hidden="true">
                  <Icon name={item.icon} size={28} className={s.icon} />
                </span>
                <div className={s.body}>
                  <h3 className={s.itemTitle}>{item.title}</h3>
                  {text && <p className={s.itemText}>{text}</p>}
                </div>
              </li>
            );
          })}
        </ul>

        <div className={s.processPanel}>
          <p className={s.processLabel} id="why-iww-process">
            {SHELL.pillar.processHeading}
          </p>
          <ol className={s.process} aria-labelledby="why-iww-process">
            {whyIww.process.map((step) => (
              <li key={step} className={s.step}>
                {step}
              </li>
            ))}
          </ol>
        </div>

        {/* Partner strip (user decision 2026-12-08): a bordered card, not a "What we do" service. */}
        <div className={`card ${s.partner}`}>
          <span className={s.partnerIcon} aria-hidden="true">
            <Icon name="users" size={24} className={s.icon} />
          </span>
          <p className={s.partnerBody}>
            {whyIww.partnerLabel && <span className={s.partnerLabel}>{whyIww.partnerLabel}</span>}
            <span>{whyIww.partnerText}</span>
          </p>
          <Link href={whyIww.partnerLink.href} className={s.partnerLink}>
            {whyIww.partnerLink.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
