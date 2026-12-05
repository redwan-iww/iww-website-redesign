import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCta } from "@/components/ClosingCta/ClosingCta";
import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { Icon } from "@/components/Icon/Icon";
import type { IconName } from "@/components/Icon/icons";
import { SkipLink } from "@/components/SkipLink/SkipLink";
import { PageHero } from "@/sections/PageHero";
import s from "./not-found.module.css";

// 404 for any unknown URL (returns HTTP 404, not indexed). Lives at the app root, so it adds
// the site chrome itself. Text is fixed in code: the one exception to "content from Sanity"
// (CLAUDE.md). Source: 12-404/404-prompts.md.
export const metadata: Metadata = {
  title: "Page not found | Insta Web Works",
  robots: { index: false },
};

const HERO = {
  eyebrow: "Error 404",
  heading: "We can’t find",
  highlight: "that page",
  text: "It may have moved, or the link may be out of date. Try one of the pages below, or head back home.",
  link: { label: "← Back to the homepage", href: "/" },
};

const POPULAR: { icon: IconName; title: string; text: string; link: string; href: string }[] = [
  { icon: "monitor", title: "Services", text: "Implementation, customisation, integration and support.", link: "See services →", href: "/services/" },
  { icon: "layers", title: "Extensions", text: "10 Zoho CRM extensions, built by our own team.", link: "Browse extensions →", href: "/extensions/" },
  { icon: "bar-chart-3", title: "Case studies", text: "How businesses run better on Zoho CRM.", link: "Read the stories →", href: "/case-studies/" },
  { icon: "users", title: "About us", text: "The team, our story and our offices.", link: "Meet the team →", href: "/about/" },
];

export default function NotFound() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main">
        <PageHero hero={HERO} />
        <section className="section" aria-labelledby="popular-heading">
          <div className="container">
            <h2 id="popular-heading" className="section-head">
              Popular pages
            </h2>
            <ul role="list" className={s.grid}>
              {POPULAR.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className={`card ${s.card}`}>
                    <Icon name={p.icon} size={28} className={s.icon} />
                    <span className={s.title}>{p.title}</span>
                    <span className={s.text}>{p.text}</span>
                    <span className={s.link}>{p.link}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <ClosingCta />
      <Footer />
    </>
  );
}
