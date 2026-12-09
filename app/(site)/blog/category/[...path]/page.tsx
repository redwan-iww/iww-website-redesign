import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { getBlogCategories, getBlogPage, getBlogPosts } from "@/sanity/content";
import { BlogList } from "@/sections/blog/BlogList";
import { PageHero } from "@/sections/PageHero";

// Category pages keep the old URLs: /blog/category/<slug>/ and /blog/category/<parent>/<slug>/.
// Only categories with posts get a page (the old site's empty ones redirect to /blog/).
export async function generateStaticParams() {
  const [cats, posts] = await Promise.all([getBlogCategories(), getBlogPosts()]);
  const params = cats
    .filter((c) => posts.some((p) => p.categories.includes(c.slug)))
    .map((c) => ({ path: c.path.replace(/^\/blog\/category\/|\/$/g, "").split("/") }));
  // Cache Components needs at least one entry; with no published category the placeholder renders a 404.
  return params.length ? params : [{ path: ["_none"] }];
}

async function find(path: string[]) {
  const [cats, posts] = await Promise.all([getBlogCategories(), getBlogPosts()]);
  const cat = cats.find((c) => c.path === `/blog/category/${path.join("/")}/`);
  const list = cat ? posts.filter((p) => p.categories.includes(cat.slug)) : [];
  return { cat, list, cats };
}

export async function generateMetadata({ params }: PageProps<"/blog/category/[...path]">): Promise<Metadata> {
  const { cat } = await find((await params).path);
  return pageMetadata({ seo: cat?.seo, path: cat?.path ?? "/blog/", title: cat && `${cat.title} | Insta Web Works Blog` });
}

export default async function BlogCategoryPage({ params }: PageProps<"/blog/category/[...path]">) {
  const { cat, list, cats } = await find((await params).path);
  const page = await getBlogPage();
  if (!cat || !list.length || !page.hero) notFound();
  return (
    <>
      <PageHero
        hero={{ eyebrow: page.categoryEyebrow, heading: cat.title, text: "" }}
        crumbs={[
          { label: page.breadcrumb, href: "/blog/" },
          { label: cat.title, href: cat.path },
        ]}
      />
      <BlogList posts={list} categories={cats} />
    </>
  );
}
