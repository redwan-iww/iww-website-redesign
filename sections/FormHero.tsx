import Image from "next/image";
import { Breadcrumbs } from "@/components/Breadcrumbs/Breadcrumbs";
import { Icon } from "@/components/Icon/Icon";
import { LeadForm } from "@/components/LeadForm/LeadForm";
import { getFacts, getSiteSettings } from "@/sanity/content";
import type { Link } from "@/sanity/types";
import s from "./FormHero.module.css";

type Props = {
  crumbs?: Link[]; // after "Home"; none on landing pages
  eyebrow?: string; // small amber label above the H1
  heading: string; // H1 before the amber words
  highlight: string;
  text: string;
  trust: { partnerText: string; ratingLabel: string }; // "Zoho Authorized Partner · 5.0 ★ on Zoho Marketplace"
  form: { id: string; formName: string; title?: string; note?: string; need?: string; compact?: boolean; focusOnArrival?: boolean };
};

/**
 * Navy hero with the lead form (pillar pages 03, Health Check 09, Contact 11): curved
 * bottom edge. Left 58%: breadcrumb or label, H1 with amber words, line, trust line.
 * Right 42%: the 2-step form. Mobile: copy, then form.
 */
export async function FormHero({ crumbs, eyebrow, heading, highlight, text, trust, form }: Props) {
  const [settings, facts] = await Promise.all([getSiteSettings(), getFacts()]);
  const mark = settings.triangleMark;
  // Desktop: the heading's last word stays on the amber words' line ("& development").
  const words = heading.split(" ");
  const lastWord = words.pop();

  return (
    <section className={`section section--navy on-dark ${s.hero}`}>
      <div className={`container ${s.grid}`}>
        <Image src={mark.src} alt={mark.alt} width={mark.width} height={mark.height} className={s.mark} />

        <div className={s.copy}>
          {crumbs && <Breadcrumbs items={crumbs} />}
          {eyebrow && <p className={s.eyebrow}>{eyebrow}</p>}
          <h1 className={s.title}>
            {words.join(" ")}{" "}
            <span className={s.keep}>
              {lastWord} <span className={s.highlight}>{highlight}</span>
            </span>
          </h1>
          <p className={s.text}>{text}</p>
          <p className={s.trust}>
            {trust.partnerText}
            {facts.marketplaceRating && (
              <>
                {" · "}
                {facts.marketplaceRating}
                <Icon name="star-filled" size={18} className={s.star} />
                {trust.ratingLabel}
              </>
            )}
          </p>
        </div>

        <div className={s.form}>
          <LeadForm
            id={form.id}
            formName={form.formName}
            title={form.title}
            need={form.need}
            step1Note={form.note}
            compact={form.compact}
            focusOnArrival={form.focusOnArrival}
          />
        </div>
      </div>
    </section>
  );
}
