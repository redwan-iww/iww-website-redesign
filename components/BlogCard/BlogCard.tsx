import Image from "next/image";
import Link from "next/link";
import type { BlogCategory, BlogPost } from "@/sanity/types";
import { SHELL } from "@/lib/shell";
import s from "./BlogCard.module.css";

type Props = { post: BlogPost; categories: BlogCategory[] };

/** Blog card (hub and category pages): image, topic · date, title, excerpt, link. */
export function BlogCard({ post, categories }: Props) {
  const t = SHELL.blog;
  const topic = categories.find((c) => c.slug === post.categories[0]);
  const href = `/blog/${post.slug}/`;
  return (
    <article className={`card ${s.card}`}>
      {post.mainImage && (
        <Image
          src={post.mainImage.src}
          alt={post.mainImage.alt}
          width={post.mainImage.width}
          height={post.mainImage.height}
          sizes="(min-width: 768px) 360px, 100vw"
          className={s.image}
        />
      )}
      <div className={s.content}>
        <p className={s.meta}>
          {topic && <span>{topic.title}</span>}
          <time dateTime={post.publishedAt}>{t.date(post.publishedAt)}</time>
        </p>
        <h2 className={s.title}>
          <Link href={href} className={s.titleLink}>
            {post.title}
          </Link>
        </h2>
        {post.excerpt && <p className={s.excerpt}>{post.excerpt}</p>}
        <span className={s.link} aria-hidden="true">
          {t.readArticle}
        </span>
      </div>
    </article>
  );
}
