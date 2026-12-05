// DEV ONLY — design-token test page. Remove before launch (steps 9.7).
// Text here is hard-coded on purpose: it is a developer check, not site content.
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs/Breadcrumbs";
import { Button } from "@/components/Button/Button";
import { CaseStudyCard } from "@/components/CaseStudyCard/CaseStudyCard";
import { ExtensionCard } from "@/components/ExtensionCard/ExtensionCard";
import { FaqAccordion } from "@/components/FaqAccordion/FaqAccordion";
import { PillarCard } from "@/components/PillarCard/PillarCard";
import { ProcessSteps } from "@/components/ProcessSteps/ProcessSteps";
import { PlanCards } from "@/components/Pricing/PlanCards";
import { PricingColumns } from "@/components/Pricing/PricingColumns";
import { TestimonialCard } from "@/components/TestimonialCard/TestimonialCard";
import { ClientLogos } from "@/components/ClientLogos/ClientLogos";
import { ProofBar } from "@/components/ProofBar/ProofBar";
import { Icon } from "@/components/Icon/Icon";
import { MinimalHeaderView } from "@/components/MinimalHeader/MinimalHeader";
import {
  getCaseStudies,
  getExtensions,
  getFaqs,
  getProcessSteps,
  getServicePillars,
  getServicePricing,
  getSiteSettings,
  getTestimonials,
} from "@/sanity/content";
import { icons, type IconName } from "@/components/Icon/icons";
import s from "./tokens.module.css";

export const metadata: Metadata = {
  title: "Design tokens (dev)",
  robots: { index: false, follow: false },
};

const colours: [string, string][] = [
  ["--color-indigo", "#383B98"],
  ["--color-coral", "#F15A5A"],
  ["--color-coral-600", "#C93B37"],
  ["--color-amber", "#FDBD5C"],
  ["--color-navy", "#2C3197"],
  ["--color-ink", "#060611"],
  ["--color-grey", "#656565"],
  ["--color-white", "#FFFFFF"],
  ["--color-surface-alt", "#FAFAFA"],
  ["--color-fill", "#EEEEF2"],
  ["--color-fill-indigo", "#EEEEF7"],
  ["--color-border", "#ECECF2"],
  ["--color-border-strong", "#E5E5EA"],
  ["--color-text-on-dark-muted", "#D4D5E3"],
  ["--color-footer-link", "#A0A0B0"],
  ["--color-placeholder", "#FDE68A"],
];

const roles: [string, string, string, string][] = [
  ["--text-h1-home", "36 / 56", "Zoho CRM, engineered around your business", "bold"],
  ["--text-h1", "34 / 48", "Zoho CRM services in Australia", "bold"],
  ["--text-h2", "28 / 40", "What we do", "bold"],
  ["--text-h2-cta", "28 / 44", "Ready to make Zoho CRM work for you?", "bold"],
  ["--text-result", "32 / 48", "60% faster quoting", "bold"],
  ["--text-h3", "20 / 20", "Implement & Migrate", "semibold"],
  ["--text-stat", "20 / 22", "500+", "bold"],
  ["--text-lead", "18 / 18", "Whatever’s holding your Zoho CRM back, we fix it.", "regular"],
  ["--text-body", "16 / 16", "Set up Zoho CRM or move from your existing system.", "regular"],
  ["--text-link", "16 / 15", "Learn about implementation →", "semibold"],
  ["--text-small", "14 / 14", "Free 30-min review · No obligation", "regular"],
  ["--text-label", "13 / 13", "OUR STORY", "semibold"],
];

const spaces = [4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 72, 80, 96, 112, 128];
const radii = ["--radius-tag", "--radius-button", "--radius-panel", "--radius-card"];
const shadows = ["--shadow-sm", "--shadow-md"];
const iconNames = Object.keys(icons) as IconName[];

export default async function TokensPage() {
  const [settings, pillars, extensions, stories, testimonials] = await Promise.all([
    getSiteSettings(),
    getServicePillars(),
    getExtensions(),
    getCaseStudies(),
    getTestimonials(),
  ]);
  const [projectSteps, healthSteps] = await Promise.all([getProcessSteps("project"), getProcessSteps("healthCheck")]);
  const pricing = await getServicePricing();
  const pricingDemo = pricing.map((t, i) => ({ ...t, price: ["[[From $X]]", "[[From $X/month]]", "[[$X/hour]]"][i] }));
  const workdrive = extensions[0];
  const faqDemo = await getFaqs(["services-cost", "customise-what", "workdrive-custom-modules", "healthcheck-free", "services-duration"]);
  const reviewDemo = ["Mark Leeder", "Brian Dilks", "Joe Hargrave"].map((name) => ({
    id: name,
    quote: "[[review text]]",
    name,
    stars: 5,
    source: "Zoho Marketplace review · Jan 2026",
  }));
  return (
    <main>
      <section className="section">
        <div className="container">
          <h1>Design tokens</h1>
          <p className={s.note}>
            Dev check for steps 2.1–2.6. Resize across 768px: type sizes, gutters and section
            padding switch between mobile and desktop.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className={s.h2}>Buttons (step 3.1)</h2>
          <p className={s.note}>On light. Hover a primary button: amber + indigo text.</p>
          <div className={s.buttons}>
            <Button href="#buttons">Book a Free Health Check</Button>
            <Button href="#buttons" variant="secondary">View extensions</Button>
            <Button href="#buttons" size="sm">Book</Button>
            <Button type="button">Continue</Button>
          </div>
          <p className={s.note}>Full width below 768px, normal width from 768px (fullWidth=&quot;mobile&quot;).</p>
          <Button href="#buttons" fullWidth="mobile">Book a Free Health Check</Button>

          <h3 className={s.h3}>Coral choice for the primary fill</h3>
          <div className={s.buttons}>
            <div className={s.compare}>
              <Button href="#buttons">Book a Free Health Check</Button>
              <span className={s.hex}>Used: --color-coral-600 #C93B37 · 5.0:1 with white (passes AA)</span>
            </div>
            <div className={s.compare} style={{ ["--button-primary-bg" as string]: "var(--color-coral)" }}>
              <Button href="#buttons">Book a Free Health Check</Button>
              <span className={s.hex}>Mock: --color-coral #F15A5A · 3.6:1 with white (fails AA for 16px text)</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className={s.h2}>Minimal header with a phone (step 3.4)</h2>
          <p className={s.note}>Preview only: the real header hides this part until the phone number is confirmed.</p>
        </div>
        <MinimalHeaderView
          logo={settings.logo}
          homeLinkLabel={settings.homeLinkLabel}
          callUsLabel={settings.callUsLabel}
          phone="[[phone number]]"
        />
      </section>

      <section className="section section--alt" id="process-preview">
        <div className="container">
          <div className="section-head">
            <h2>How a project works</h2>
            <p className={s.note}>Step 3.12: 4 steps (pillar). Unconfirmed timings are left out.</p>
          </div>
          <ProcessSteps steps={projectSteps} />
          <div className={s.gap48} />
          <div className="section-head">
            <h2>What happens next</h2>
            <p className={s.note}>3 steps (Health Check)</p>
          </div>
          <ProcessSteps steps={healthSteps} />
        </div>
      </section>

      <section className="section" id="pricing-preview">
        <div className="container">
          <div className="section-head">
            <h2>How we price</h2>
            <p className={s.note}>Step 3.11: real content (prices unconfirmed, so none shown)</p>
          </div>
          <PricingColumns tiers={pricing} />
          <p className={s.note}>Preview with the mock placeholder prices:</p>
          <PricingColumns tiers={pricingDemo} />
        </div>
      </section>

      <section className="section section--alt" id="plans-preview">
        <div className="container">
          <div className="section-head">
            <h2>Simple pricing</h2>
            <p className={s.note}>Step 3.11: WorkDrive for Zoho CRM plans (Yearly first on mobile)</p>
          </div>
          <PlanCards plans={workdrive.plans ?? []} features={workdrive.planFeatures} />
        </div>
      </section>

      <section className="section section--alt" id="faq-preview">
        <div className="container container--narrow">
          <div className="section-head">
            <h2>Common questions</h2>
            <p className={s.note}>Step 3.10 preview: the 4 FAQs with a written answer (questions without one are hidden).</p>
          </div>
          <FaqAccordion items={faqDemo} />
        </div>
      </section>

      <section className="section section--alt" id="cards-preview">
        <div className="container">
          <h2 className={s.h2}>Cards (step 3.9)</h2>
          <h3 className={s.h3}>Service pillar: plain (homepage “What we do”)</h3>
          <div className="grid grid--4">
            {pillars.map((p) => (
              <PillarCard key={p.slug} pillar={p} variant="plain" />
            ))}
          </div>
          <h3 className={s.h3}>Service pillar: card (Services hub)</h3>
          <div className="grid grid--2">
            {pillars.map((p) => (
              <PillarCard key={p.slug} pillar={p} />
            ))}
          </div>
          <h3 className={s.h3}>Extension: simple (homepage)</h3>
          <div className="grid grid--3">
            {extensions.slice(0, 4).filter((e) => e.icon).map((e) => (
              <ExtensionCard key={e.slug} extension={e} variant="simple" />
            ))}
          </div>
          <h3 className={s.h3}>Extension: full (Extensions hub), all 10</h3>
          <div className="grid grid--4">
            {extensions.map((e) => (
              <ExtensionCard key={e.slug} extension={e} />
            ))}
          </div>
          <h3 className={s.h3}>Case study: featured + card (Study Village hidden: no confirmed headline)</h3>
          <CaseStudyCard story={stories[0]} variant="featured" />
          <div className={s.gap48} />
          <div className="grid grid--2">
            {stories.slice(1).map((st) => (
              <CaseStudyCard key={st.slug} story={st} />
            ))}
          </div>
          <h3 className={s.h3}>Testimonial: large quote (BERI, then Furlong with logo; name not confirmed)</h3>
          {testimonials.map((t) => (
            <div key={t.id} className={s.quoteDemo}>
              <TestimonialCard testimonial={t} />
            </div>
          ))}
          <h3 className={s.h3}>Testimonial: review card (preview text, real reviews not copied in yet)</h3>
          <div className="grid grid--3">
            {reviewDemo.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} variant="review" />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="proof-preview">
        <div className="container">
          <h2 className={s.h2}>Proof bar + client logos (step 3.8)</h2>
          <ProofBar />
          <div className={s.gap48} />
          <ClientLogos />
        </div>
      </section>

      <section className="section section--navy on-dark">
        <div className="container">
          <h2 className={s.h2}>Breadcrumbs (step 3.7)</h2>
          <p className={s.muted}>Hub page (centred):</p>
          <Breadcrumbs align="center" items={[{ label: "Services", href: "/services/" }]} />
          <p className={s.muted}>Detail page (left):</p>
          <Breadcrumbs
            items={[
              { label: "Services", href: "/services/" },
              { label: "Customise & Develop", href: "/services/customise-develop/" },
            ]}
          />
          <p className={s.muted}>Long trail wrapping on mobile:</p>
          <Breadcrumbs
            items={[
              { label: "Extensions", href: "/extensions/" },
              { label: "WorkDrive for Zoho CRM", href: "/extensions/workdrive/" },
            ]}
          />
        </div>
      </section>

      <section className="section section--navy on-dark">
        <div className="container">
          <h2 className={s.h2}>Buttons on dark</h2>
          <div className={s.buttons}>
            <Button href="#buttons">Book a Free Health Check</Button>
            <Button href="#buttons" variant="secondary" tone="dark">View extensions</Button>
            <div style={{ ["--button-primary-bg" as string]: "var(--color-coral)" }}>
              <Button href="#buttons">Mock coral #F15A5A</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className={s.h2}>Colours</h2>
          <div className={s.swatches}>
            {colours.map(([name, hex]) => (
              <div key={name} className={s.swatch}>
                <div className={s.chip} style={{ background: `var(${name})` }} />
                <code>{name}</code>
                <span className={s.hex}>{hex}</span>
              </div>
            ))}
            <div className={s.swatch}>
              <div className={s.chip} style={{ background: "var(--gradient-navy)" }} />
              <code>--gradient-navy</code>
              <span className={s.hex}>#2C3197 → #060611</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className={s.h2}>Type (role sizes, mobile / desktop px)</h2>
          <div className={s.typeList}>
            {roles.map(([name, sizes, sample, weight]) => (
              <div key={name} className={s.typeRow}>
                <div className={s.typeMeta}>
                  <code>{name}</code>
                  <span className={s.hex}>{sizes}</span>
                </div>
                <p className={s.typeSample} style={{ fontSize: `var(${name})`, fontWeight: `var(--font-weight-${weight})` }}>
                  {sample}
                </p>
              </div>
            ))}
          </div>
          <h3 className={s.h3}>Weights and italic</h3>
          <p className={s.weights}>
            <span style={{ fontWeight: "var(--font-weight-regular)" }}>Regular 400</span>
            <span style={{ fontWeight: "var(--font-weight-medium)" }}>Medium 500</span>
            <span style={{ fontWeight: "var(--font-weight-semibold)" }}>Semibold 600</span>
            <span style={{ fontWeight: "var(--font-weight-bold)" }}>Bold 700</span>
            <em>Italic 400: Best for: new to Zoho CRM</em>
          </p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className={s.h2}>Icons ({iconNames.length})</h2>
          <div className={s.icons}>
            {iconNames.map((name) => (
              <div key={name} className={s.iconCell}>
                <Icon name={name} size={32} />
                <code>{name}</code>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className={s.h2}>Spacing</h2>
          <div className={s.spaces}>
            {spaces.map((n) => (
              <div key={n} className={s.spaceRow}>
                <code>--space-{n}</code>
                <div className={s.spaceBar} style={{ width: `var(--space-${n})` }} />
              </div>
            ))}
          </div>

          <h2 className={s.h2}>Radius and shadow</h2>
          <div className={s.shapes}>
            {radii.map((r) => (
              <div key={r} className={s.shape} style={{ borderRadius: `var(${r})` }}>
                <code>{r}</code>
              </div>
            ))}
            {shadows.map((sh) => (
              <div key={sh} className={s.shape} style={{ boxShadow: `var(${sh})`, border: "none" }}>
                <code>{sh}</code>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className={s.h2}>Layout helpers</h2>
          <p className={s.note}>.grid.grid--3: 1 column below 768px, 3 from 768px.</p>
          <div className="grid grid--3">
            {[1, 2, 3].map((n) => (
              <div key={n} className={s.box}>Card {n}</div>
            ))}
          </div>
          <p className={s.note}>.grid-12 with .span-7 + .span-5 (hero text + form).</p>
          <div className="grid-12">
            <div className={`span-7 ${s.box}`}>span-7</div>
            <div className={`span-5 ${s.box}`}>span-5</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <h2 className={s.h2}>Links and focus (press Tab)</h2>
          <p>
            Body text with an <a href="#light">inline link</a> (underlined). A standalone link has no
            underline until hover. The focus ring is indigo here.
          </p>
        </div>
      </section>

      <section className="section section--navy on-dark">
        <div className="container container--narrow">
          <h2 className={s.h2}>On dark (.section--navy .on-dark)</h2>
          <p className={s.muted}>
            Light-grey line under a heading, with a <a href="#dark">link</a>. The focus ring is
            amber here.
          </p>
        </div>
      </section>
    </main>
  );
}
