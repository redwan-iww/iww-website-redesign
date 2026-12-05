import type React from "react";
import Image from "next/image";
import { Icon } from "@/components/Icon/Icon";
import { fillFacts, getAboutPage, getFacts, getSiteSettings } from "@/sanity/content";
import s from "./About.module.css";

/** About page sections (10-about). Unconfirmed numbers, team and maps are hidden. */

/** Our story (left) + what we believe (right). Mobile: story first. */
export async function OurStory() {
  const [{ story }, facts] = await Promise.all([getAboutPage(), getFacts()]);
  return (
    <section className="section" aria-labelledby="story-heading">
      <div className={`container ${s.storyGrid}`}>
        <div>
          <p className={s.eyebrow}>{story.label}</p>
          <h2 id="story-heading" className={s.h2}>
            {story.heading}
          </h2>
          {story.paragraphs.map((p) => {
            const text = fillFacts(p.text, facts) ?? p.textFallback;
            return text ? (
              <p key={p.text} className={s.body}>
                {text}
              </p>
            ) : null;
          })}
        </div>
        <div>
          <h3 className={s.eyebrow}>{story.beliefsLabel}</h3>
          <ul role="list" className={s.beliefs}>
            {story.beliefs.map((b) => (
              <li key={b.title} className={s.belief}>
                <h4 className={s.beliefTitle}>{b.title}</h4>
                <p className={s.beliefText}>{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Numbers (confirmed only, static text) + partner badge + certifications. */
export async function Numbers() {
  const [{ numbers }, settings] = await Promise.all([getAboutPage(), getSiteSettings()]);
  const items = numbers.items.filter((n) => n.value);
  const badge = settings.partnerBadge;
  return (
    <section className="section section--alt" aria-labelledby="numbers-heading">
      <div className="container">
        <h2 id="numbers-heading" className="section-head">
          {numbers.heading}
        </h2>
        {items.length > 0 && (
          <dl className={s.numbers} style={{ "--cols": items.length } as React.CSSProperties}>
            {items.map((n) => (
              <div key={n.label} className={s.number}>
                <dt>{n.label}</dt>
                <dd>
                  {n.value}
                  {n.suffix}
                </dd>
              </div>
            ))}
          </dl>
        )}
        <div className={s.creds}>
          <Image src={badge.src} alt={badge.alt} width={badge.width} height={badge.height} className={s.badge} />
          {numbers.certifications.length > 0 && (
            <p className={s.certs}>
              <span className={s.certsLabel}>{numbers.certificationsLabel}</span> {numbers.certifications.join(" · ")}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

/** Offices: name, what happens there, address (+ static map when there is one). */
export async function Offices() {
  const [{ offices }, settings] = await Promise.all([getAboutPage(), getSiteSettings()]);
  return (
    <section className="section" aria-labelledby="offices-heading">
      <div className="container">
        <h2 id="offices-heading" className={s.officesTitle}>
          {offices.heading}
        </h2>
        <ul role="list" className={s.offices}>
          {settings.offices.map((o) => (
            <li key={o.name} className={s.office}>
              {o.map && <Image src={o.map.src} alt={o.map.alt} width={o.map.width} height={o.map.height} className={s.map} />}
              <h3 className={s.officeName}>{o.name}</h3>
              {o.role && <p className={s.officeRole}>{o.role}</p>}
              <p className={s.address}>
                <Icon name="map-pin" size={20} className={s.pin} />
                <span>{o.address}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
