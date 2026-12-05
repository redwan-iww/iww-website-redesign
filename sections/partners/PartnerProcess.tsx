import Link from "next/link";
import { ProcessSteps } from "@/components/ProcessSteps/ProcessSteps";
import { getPartnersPage, getProcessSteps } from "@/sanity/content";
import s from "./Partners.module.css";

/**
 * How working with us works (08-partners section 4): #FAFAFA, 3-step timeline,
 * a row of short facts (unconfirmed ones hidden), then a text link to the form.
 */
export async function PartnerProcess() {
  const [{ process: p }, steps] = await Promise.all([getPartnersPage(), getProcessSteps("partner")]);
  const facts = p.facts.filter((f) => f.value);

  return (
    <section className="section section--alt" aria-labelledby="partner-process-heading">
      <div className={`container ${s.processInner}`}>
        <h2 id="partner-process-heading" className="section-head">
          {p.heading}
        </h2>
        <ProcessSteps steps={steps} />
        {facts.length > 0 && (
          <dl className={s.facts}>
            {facts.map((f) => (
              <div key={f.label} className={s.fact}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <Link href={p.link.href} className={s.link}>
          {p.link.label}
        </Link>
      </div>
    </section>
  );
}
