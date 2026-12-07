import Image from "next/image";
import { LeadForm } from "@/components/LeadForm/LeadForm";
import { fillFacts, getFacts, getHomePage, getSiteSettings } from "@/sanity/content";
import s from "./HomeHero.module.css";

/**
 * Homepage hero (01-homepage section 2): navy gradient with a curved bottom edge,
 * H1 + line + text link on the left, the lead form (step 1) on the right.
 * Mobile order: H1, line, form, reassurance line, link.
 */
export async function HomeHero() {
  const [{ hero }, settings, facts] = await Promise.all([getHomePage(), getSiteSettings(), getFacts()]);
  const text = fillFacts(hero.text, facts) ?? hero.textFallback;
  const mark = settings.triangleMark;

  return (
    <section className={`section section--navy on-dark ${s.hero}`}>
      <div className={`container ${s.grid}`}>
        <Image src={mark.src} alt={mark.alt} width={mark.width} height={mark.height} className={s.mark} />

        <div className={s.copy}>
          <h1 className={s.title}>
            {hero.heading} <span className={s.highlight}>{hero.highlight}</span>
          </h1>
          {text && <p className={s.text}>{text}</p>}
        </div>

        <div className={s.form}>
          <LeadForm id="hero-form" formName="homepage" />
        </div>

        <a href={hero.link.href} className={s.link}>
          {hero.link.label}
        </a>
        <p className={s.reassurance}>{hero.reassurance}</p>
      </div>
    </section>
  );
}
