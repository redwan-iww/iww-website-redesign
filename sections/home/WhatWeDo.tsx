import { PillarCard } from "@/components/PillarCard/PillarCard";
import { getHomePage, getServicePillars } from "@/sanity/content";
import s from "./WhatWeDo.module.css";

/**
 * "What we do" (01-homepage section 4): #FAFAFA, centred heading + line,
 * the service pillars as cards (5 since AI was added; the highlighted one second) (no boxes). Mobile: stacked, 40px apart.
 */
export async function WhatWeDo() {
  const [{ whatWeDo }, all] = await Promise.all([getHomePage(), getServicePillars()]);
  // The highlighted (tagged) service sits second here (user decision 2026-12-08).
  const featured = all.find((p) => p.tag);
  const rest = all.filter((p) => p !== featured);
  const pillars = featured ? [rest[0], featured, ...rest.slice(1)] : all;

  return (
    <section className="section section--alt" aria-labelledby="what-we-do-heading">
      <div className="container">
        <div className={s.head}>
          <h2 id="what-we-do-heading">{whatWeDo.heading}</h2>
          <p className={s.text}>{whatWeDo.text}</p>
        </div>
        <div className={s.items} style={{ "--wwd-cols": pillars.length } as React.CSSProperties}>
          {pillars.map((pillar) => (
            <PillarCard key={pillar.slug} pillar={pillar} variant="plain" />
          ))}
        </div>
      </div>
    </section>
  );
}
