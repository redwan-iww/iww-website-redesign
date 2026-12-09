import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { getBlogCategories, getBlogPage, getBlogPosts } from "@/sanity/content";
import { BlogList } from "@/sections/blog/BlogList";
import { PageHero } from "@/sections/PageHero";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getBlogPage();
  return pageMetadata({ seo, path: "/blog/" });
}

// Blog hub (not in the mocks; moved from the old site, user's choice 2026-12-09): all posts, newest first.
export default async function BlogHub() {
  const [page, posts, categories] = await Promise.all([getBlogPage(), getBlogPosts(), getBlogCategories()]);
  if (!page.hero) notFound(); // Blog page not published yet
  return (
    <>
      <PageHero hero={{ ...page.hero, text: page.hero.text ?? "" }} crumbs={[{ label: page.breadcrumb, href: "/blog/" }]} />
      <BlogList posts={posts} categories={categories} />
    </>
  );
}
