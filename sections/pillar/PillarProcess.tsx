import { ProcessSteps } from "@/components/ProcessSteps/ProcessSteps";
import { getProcessSteps } from "@/sanity/content";
import type { ServicePillarPage } from "@/sanity/types";
import s from "./PillarProcess.module.css";
import { SHELL } from "@/lib/shell";

/**
 * "How a project works" (03-service-pillar section 6): #FAFAFA, timeline, then one
 * centred pricing line. The starting price is unconfirmed, so the fallback line shows.
 */
export async function PillarProcess({ pricing }: { pricing: ServicePillarPage["pricing"] }) {
  const t = SHELL.pillar;
  const steps = await getProcessSteps("project");
  const line = pricing.price ? pricing.text.replace("{price}", pricing.price) : t.pricingFallback;

  return (
    <section className="section section--alt" aria-labelledby="process-heading">
      <div className="container">
        <h2 id="process-heading" className="section-head">
          {t.processHeading}
        </h2>
        <ProcessSteps steps={steps} />
        <p className={s.pricing}>{line}</p>
      </div>
    </section>
  );
}
