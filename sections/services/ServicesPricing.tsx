import Link from "next/link";
import { PricingColumns } from "@/components/Pricing/PricingColumns";
import { getServicePricing, getServicesPage } from "@/sanity/content";
import s from "./ServicesPricing.module.css";

/** "How we price" (02-services-hub section 5): 3 columns + "Not sure what you need?" link. */
export async function ServicesPricing() {
  const [{ pricing }, tiers] = await Promise.all([getServicesPage(), getServicePricing()]);

  return (
    <section className="section" aria-labelledby="pricing-heading">
      <div className="container">
        <div className={s.head}>
          <h2 id="pricing-heading">{pricing.heading}</h2>
          <p className={s.text}>{pricing.text}</p>
        </div>
        <PricingColumns tiers={tiers} />
        <div className={s.help}>
          <span>{pricing.helpText}</span>{" "}
          <Link href={pricing.helpLink.href} className={s.helpLink}>
            {pricing.helpLink.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
