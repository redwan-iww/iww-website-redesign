import { PillarCard } from "@/components/PillarCard/PillarCard";
import { getHomePage, getServicePillars } from "@/sanity/content";
import s from "./WhatWeDo.module.css";

/**
 * "What we do" (01-homepage section 4): #FAFAFA, centred heading + line,
 * the service pillars as cards (5 since AI was added; AI second, highlighted) (no boxes). Mobile: stacked, 40px apart.
 */
export async function WhatWeDo() {
  const [{ whatWeDo }, pillars] = await Promise.all([getHomePage(), getServicePillars()]);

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
