import { Icon } from "@/components/Icon/Icon";
import type { ServicePillarPage } from "@/sanity/types";
import s from "./WhatWeBuild.module.css";

/**
 * "What we build" (03-service-pillar section 4): #FAFAFA, centred H2 + line, then
 * 4 capabilities (icon, indigo title, grey text). Desktop: 4 columns. Mobile: rows, icon left.
 */
type Props = {
  build: ServicePillarPage["build"];
  background?: "white" | "alt";
  smallIcons?: boolean; // 40px desktop icons (Health Check "What you get")
};

export function WhatWeBuild({ build, background = "alt", smallIcons }: Props) {
  return (
    <section className={`section ${background === "alt" ? "section--alt" : ""}`} aria-labelledby="build-heading">
      <div className="container">
        <div className={s.head}>
          <h2 id="build-heading">{build.heading}</h2>
          <p className={s.lead}>{build.text}</p>
        </div>
        {/* 4 (or 8) items: 4 columns, as in the mock. 5 or 6: 3 columns (3 + 2), user decision 2026-12-08. */}
        <ul
          role="list"
          className={`${s.items} ${smallIcons ? s.small : ""} ${build.items.length % 4 !== 0 ? s.threeCols : ""}`}
        >
          {build.items.map((item) => (
            <li key={item.title} className={s.item}>
              <Icon name={item.icon} size={48} className={s.icon} />
              <h3 className={s.title}>{item.title}</h3>
              <p className={s.text}>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
