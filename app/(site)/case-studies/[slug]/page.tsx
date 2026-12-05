import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCaseStudies } from "@/sanity/content";
import {
  CaseHero,
  CaseQuote,
  CaseResults,
  ClientChallenge,
  WhatWeBuilt,
} from "@/sections/case-study/CaseStudySections";

// Only stories with a confirmed title get a page.
export async function generateStaticParams() {
  const stories = await getCaseStudies();
  return stories.map((st) => ({ slug: st.slug }));
}

async function getStory(slug: string) {
  return (await getCaseStudies()).find((st) => st.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const story = await getStory((await params).slug);
  return { title: story?.seo?.title ?? story?.title, description: story?.seo?.description ?? story?.summary };
}

// Case study template (07-case-study-detail), one page per story.
export default async function CaseStudyPage({ params }: PageProps<"/case-studies/[slug]">) {
  const story = await getStory((await params).slug);
  if (!story) notFound();
  // Backgrounds alternate white / off-white; the quote follows whichever section came last.
  const hasSolution = Boolean(story.page?.solution);
  const hasResults = Boolean(story.page?.results?.items.some((r) => r.metric));
  const quoteBg = hasResults || !hasSolution ? "alt" : "white";

  return (
    <>
      <CaseHero story={story} />
      <ClientChallenge story={story} />
      <WhatWeBuilt story={story} />
      <CaseResults story={story} />
      <CaseQuote story={story} background={quoteBg} />
    </>
  );
}
