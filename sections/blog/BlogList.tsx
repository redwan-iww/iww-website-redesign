import { BlogCard } from "@/components/BlogCard/BlogCard";
import type { BlogCategory, BlogPost } from "@/sanity/types";

/** Grid of blog cards (hub and category pages): 1 column on mobile, 3 from 768px. */
export function BlogList({ posts, categories }: { posts: BlogPost[]; categories: BlogCategory[] }) {
  return (
    <section className="section section--alt">
      <div className="container">
        <ul role="list" className="grid grid--3">
          {posts.map((p) => (
            <li key={p.slug} style={{ display: "flex" }}>
              <BlogCard post={p} categories={categories} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
