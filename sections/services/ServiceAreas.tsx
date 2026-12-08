import Link from "next/link";
import { PillarCard } from "@/components/PillarCard/PillarCard";
import { getServicePillars, getServicesPage } from "@/sanity/content";
import s from "./ServiceAreas.module.css";

/** "Find the right service" (02-services-hub section 3): pillar cards in a 2-column grid (an odd last card runs full width) + partner line. */
export async function ServiceAreas() {
  const [{ areas }, pillars] = await Promise.all([getServicesPage(), getServicePillars()]);

  return (
    <section className="section" aria-labelledby="service-areas-heading">
      <div className="container">
        <div className={s.head}>
          <h2 id="service-areas-heading">{areas.heading}</h2>
          <p className={s.text}>{areas.text}</p>
        </div>
        <div className={s.grid}>
          {pillars.map((pillar) => (
            <PillarCard key={pillar.slug} pillar={pillar} />
          ))}
        </div>
        <div className={s.partner}>
          <span>{areas.partnerText}</span>{" "}
          <Link href={areas.partnerLink.href} className={s.partnerLink}>
            {areas.partnerLink.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
