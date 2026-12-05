import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs/Breadcrumbs";
import { Icon } from "@/components/Icon/Icon";
import { TestimonialCard } from "@/components/TestimonialCard/TestimonialCard";
import { getCaseStudiesPage, getSiteSettings, getTestimonials } from "@/sanity/content";
import type { CaseStudy } from "@/sanity/types";
import s from "./CaseStudy.module.css";

/**
 * Case study page sections (07-case-study-detail). Every section hides itself
 * when its content is missing; unapproved results are never shown.
 */

function servicesOf(story: CaseStudy) {
  return story.page?.services ?? (story.service ? [story.service] : []);
}

/** Navy hero, left-aligned: breadcrumb, logo tile, label, H1 (amber highlight), line, 3 facts. */
export async function CaseHero({ story }: { story: CaseStudy }) {
  const [{ breadcrumb, detail: d }, settings] = await Promise.all([getCaseStudiesPage(), getSiteSettings()]);
  const mark = settings.triangleMark;
  const title = story.title ?? story.client;
  const hl = story.page?.highlight;
  const at = hl ? title.indexOf(hl) : -1;
  const services = servicesOf(story);
  const facts = [
    story.industry && { label: d.industryLabel, value: story.industry },
    services.length > 0 && { label: d.servicesLabel, value: services.join(", ") },
    story.headlineResult && { label: d.resultLabel, value: story.headlineResult },
  ].filter((f): f is { label: string; value: string } => Boolean(f));

  return (
    <section className={`section section--navy on-dark ${s.hero}`}>
      <div className={`container ${s.heroInner}`}>
        <Image src={mark.src} alt={mark.alt} width={mark.width} height={mark.height} className={s.mark} />
        <Breadcrumbs
          items={[
            { label: breadcrumb, href: "/case-studies/" },
            { label: story.client, href: `/case-studies/${story.slug}/` },
          ]}
        />
        {story.logo && (
          <span className={s.logoTile}>
            <Image
              src={story.logo.src}
              alt={`${story.logo.alt} logo`}
              width={story.logo.width}
              height={story.logo.height}
              className={s.heroLogo}
            />
          </span>
        )}
        <p className={s.heroEyebrow}>{[d.eyebrow, story.industry].filter(Boolean).join(" · ")}</p>
        <h1 className={s.heroTitle}>
          {at >= 0 && hl ? (
            <>
              {title.slice(0, at)}
              <span className={s.highlight}>{hl}</span>
              {title.slice(at + hl.length)}
            </>
          ) : (
            title
          )}
        </h1>
        {story.summary && <p className={s.heroText}>{story.summary}</p>}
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
      </div>
    </section>
  );
}

/** "At a glance" panel + the challenge. Mobile: challenge first, then the panel. */
export async function ClientChallenge({ story }: { story: CaseStudy }) {
  const { detail: d } = await getCaseStudiesPage();
  const glance = (story.page?.glance ?? []).filter((row) => row.value);
  const challenge = story.page?.challenge;
  if (!challenge && glance.length === 0) return null;

  return (
    <section className="section" aria-labelledby="challenge-heading">
      <div className={`container ${s.challengeGrid}`}>
        {challenge && (
          <div className={s.challenge}>
            <p className={s.eyebrow}>{d.challengeLabel}</p>
            <h2 id="challenge-heading" className={s.h2}>
              {challenge.heading}
            </h2>
            {challenge.paragraphs.map((p) => (
              <p key={p} className={s.body}>
                {p}
              </p>
            ))}
          </div>
        )}
        {glance.length > 0 && (
          <aside className={s.glance} aria-labelledby="glance-heading">
            <h2 id="glance-heading" className={s.glanceTitle}>
              {d.glanceTitle}
            </h2>
            <dl className={s.glanceList}>
              {glance.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        )}
      </div>
    </section>
  );
}

/** The solution: 4 items + demo screenshot, then "Tech used" pills. */
export async function WhatWeBuilt({ story }: { story: CaseStudy }) {
  const { detail: d } = await getCaseStudiesPage();
  const solution = story.page?.solution;
  if (!solution) return null;
  const shot = story.screenshot;

  return (
    <section className="section section--alt" aria-labelledby="solution-heading">
      <div className="container">
        <p className={s.eyebrow}>{d.solutionLabel}</p>
        <h2 id="solution-heading" className={s.h2}>
          {solution.heading}
        </h2>
        <div className={`${s.solutionGrid} ${shot ? s.withShot : ""}`}>
          <ul role="list" className={s.items}>
            {solution.items.map((item) => (
              <li key={item.title} className={s.item}>
                <Icon name={item.icon} size={28} className={s.itemIcon} />
                <h3 className={s.itemTitle}>{item.title}</h3>
                <p className={s.itemText}>{item.text}</p>
              </li>
            ))}
          </ul>
          {shot && <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} className={s.shot} />}
        </div>
        {solution.tech.length > 0 && (
          <div className={s.tech}>
            <h3 className={s.techLabel}>{d.techLabel}</h3>
            <ul role="list" className={s.pills}>
              {solution.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

/** Results: only metrics the client approved in writing; no approved metric = no section. */
export async function CaseResults({ story }: { story: CaseStudy }) {
  const { detail: d } = await getCaseStudiesPage();
  const results = story.page?.results;
  const items = (results?.items ?? []).filter((r) => r.metric);
  if (!results || items.length === 0) return null;

  return (
    <section className="section" aria-labelledby="results-heading">
      <div className="container">
        <p className={s.eyebrow}>{d.resultsLabel}</p>
        <h2 id="results-heading" className={s.h2}>
          {results.heading}
        </h2>
        <ul role="list" className={s.results}>
          {items.map((r) => (
            <li key={r.text} className={s.result}>
              <p className={s.metric}>{r.metric}</p>
              <p className={s.itemText}>{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Client quote (word for word, hidden if unconfirmed) + "← Back to all case studies". */
export async function CaseQuote({ story, background }: { story: CaseStudy; background: "alt" | "white" }) {
  const [{ detail: d }, testimonials] = await Promise.all([getCaseStudiesPage(), getTestimonials()]);
  const quote = testimonials.find((t) => t.id === story.page?.testimonialId);

  return (
    <section className={`section ${background === "alt" ? "section--alt" : ""}`} aria-label={story.client}>
      <div className={`container ${s.quoteInner}`}>
        {quote && <TestimonialCard testimonial={quote} />}
        <Link href={d.backLink.href} className={s.back}>
          {d.backLink.label}
        </Link>
      </div>
    </section>
  );
}
