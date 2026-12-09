import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { blogPostingSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { SHELL } from "@/lib/shell";
import { getBlogCategories, getBlogPage, getBlogPosts } from "@/sanity/content";
import { BlogBody } from "@/sections/blog/BlogBody";
import { PageHero } from "@/sections/PageHero";
import s from "./post.module.css";

// Cache Components needs at least one entry; with no published post the placeholder renders a 404.
export async function generateStaticParams() {
  const slugs = (await getBlogPosts()).map((p) => ({ slug: p.slug }));
  return slugs.length ? slugs : [{ slug: "_none" }];
}

async function getPost(slug: string) {
  return (await getBlogPosts()).find((p) => p.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await getPost((await params).slug);
  return pageMetadata({
    seo: post?.seo,
    path: `/blog/${post?.slug}/`,
    title: post?.title && `${post.title} | Insta Web Works`,
    description: post?.excerpt,
    image: post?.mainImage,
  });
}

// Blog post template (not in the mocks; moved from the old site word for word, user's choice 2026-12-09).
export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const [page, cats] = await Promise.all([getBlogPage(), getBlogCategories()]);
  if (!page.hero) notFound();
  const t = SHELL.blog;
  const topics = post.categories.map((slug) => cats.find((c) => c.slug === slug)).filter((c) => c !== undefined);
  const path = `/blog/${post.slug}/`;
  return (
    <>
      <JsonLd data={blogPostingSchema(post, path)} />
      <PageHero
        hero={{
          eyebrow: topics[0]?.title,
          heading: post.title,
          text: "",
          note: `${t.publishedLabel} ${t.date(post.publishedAt)}`,
        }}
        crumbs={[
          { label: page.breadcrumb, href: "/blog/" },
          { label: post.title, href: path },
        ]}
      />
      <article className="section">
        <div className="container container--narrow">
          {post.mainImage && (
            <Image
              src={post.mainImage.src}
              alt={post.mainImage.alt}
              width={post.mainImage.width}
              height={post.mainImage.height}
              sizes="(min-width: 768px) 880px, 100vw"
              priority
              className={s.mainImage}
            />
          )}
          <BlogBody value={post.body} />
          {topics.length > 0 && (
            <div className={s.topics}>
              <h2 className={s.topicsLabel}>{t.topicsLabel}</h2>
              <ul role="list" className={s.topicList}>
                {topics.map((c) => (
                  <li key={c.slug}>
                    <Link href={c.path} className={s.topic}>
                      {c.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <Link href={t.backLink.href} className={s.back}>
            {t.backLink.label}
          </Link>
        </div>
      </article>
    </>
  );
}
