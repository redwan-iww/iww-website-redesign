import { Button } from "@/components/Button/Button";
import { PlanCards } from "@/components/Pricing/PlanCards";
import { getExtensionsPage } from "@/sanity/content";
import type { Extension, ExtensionPageContent } from "@/sanity/types";
import s from "./ExtensionPricing.module.css";

type Props = {
  extension: Extension;
  pricing: NonNullable<ExtensionPageContent["pricing"]>;
};

/**
 * Pricing (05-extension-detail section 6): #FAFAFA, H2 + line, plan cards, one coral trial
 * button + small line. Hidden when no plan has a confirmed price.
 */
export async function ExtensionPricing({ extension: e, pricing }: Props) {
  const { detail } = await getExtensionsPage();
  if (!e.plans?.some((p) => p.price)) return null;
  const trial = e.page?.hero?.trialLabel && e.marketplaceUrl;
  const note = [pricing.note, pricing.currency && `${detail.pricesInLabel} ${pricing.currency}`]
    .filter(Boolean)
    .join(" · ");

  return (
    <section className="section section--alt" aria-labelledby="pricing-heading">
      <div className="container">
        <div className={s.head}>
          <h2 id="pricing-heading">{pricing.heading}</h2>
          <p className={s.lead}>{pricing.text}</p>
        </div>
        <PlanCards plans={e.plans} features={e.planFeatures} />
        {trial && (
          <div className={s.cta}>
            <Button href={e.marketplaceUrl!} external fullWidth="mobile">
              {e.page!.hero!.trialLabel}
            </Button>
            {note && <p className={s.note}>{note}</p>}
          </div>
        )}
      </div>
    </section>
  );
}
