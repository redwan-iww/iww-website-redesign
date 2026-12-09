import { defineArrayMember, defineField, defineType } from "sanity";
import { img, ref, refs, seo, str, txt } from "./helpers";

/**
 * Blog (moved from the old WordPress site, user's choice 2026-12-09). Posts keep their old
 * URLs (/blog/<slug>/) and their text word for word, so the body supports what the old posts
 * use: headings, lists, links (also in-page “#…” links), tables, FAQ dropdowns, callout boxes,
 * code, dividers and images.
 */

// Inline text: bold / italic / code, and links that may be relative or in-page (“#step-1”).
const textBlock = (styles: { title: string; value: string }[]) =>
  defineArrayMember({
    type: "block",
    styles,
    lists: [
      { title: "Bullet", value: "bullet" },
      { title: "Numbered", value: "number" },
    ],
    marks: {
      decorators: [
        { title: "Bold", value: "strong" },
        { title: "Italic", value: "em" },
        { title: "Code", value: "code" },
        { title: "Underline", value: "underline" },
        { title: "Strike", value: "strike-through" },
      ],
      annotations: [
        defineArrayMember({
          name: "link",
          type: "object",
          title: "Link",
          fields: [defineField({ name: "href", title: "URL", type: "string", description: "Full URL, /page/ or #anchor.", validation: (r) => r.required() })],
        }),
      ],
    },
  });

const STYLES = [
  { title: "Normal", value: "normal" },
  { title: "Heading 2", value: "h2" },
  { title: "Heading 3", value: "h3" },
  { title: "Heading 4", value: "h4" },
  { title: "Heading 5", value: "h5" },
  { title: "Quote", value: "blockquote" },
];

const table = defineArrayMember({
  name: "table",
  title: "Table",
  type: "object",
  fields: [
    defineField({ name: "header", title: "First row is a header", type: "boolean" }),
    defineField({
      name: "rows",
      type: "array",
      of: [
        defineArrayMember({
          name: "tableRow",
          type: "object",
          fields: [defineField({ name: "cells", type: "array", of: [defineArrayMember({ type: "string" })] })],
          preview: { select: { cells: "cells" }, prepare: ({ cells }) => ({ title: (cells ?? []).join(" | ") }) },
        }),
      ],
    }),
  ],
  preview: { select: { rows: "rows" }, prepare: ({ rows }) => ({ title: `Table (${rows?.length ?? 0} rows)`, subtitle: rows?.[0]?.cells?.join(" | ") }) },
});

const externalImage = defineArrayMember({
  name: "externalImage",
  title: "Image (from another site)",
  type: "object",
  fields: [
    defineField({ name: "url", type: "url", validation: (r) => r.required() }),
    defineField({ name: "alt", title: "Alt text", type: "string", validation: (r) => r.required() }),
  ],
  preview: { select: { title: "alt", subtitle: "url" } },
});

const codeBlock = defineArrayMember({
  name: "codeBlock",
  title: "Code",
  type: "object",
  fields: [defineField({ name: "code", type: "text", rows: 6 })],
  preview: { select: { title: "code" } },
});

const divider = defineArrayMember({
  name: "divider",
  title: "Divider",
  type: "object",
  fields: [defineField({ name: "note", type: "string", hidden: true })],
  preview: { prepare: () => ({ title: "— Divider —" }) },
});

const anchor = defineArrayMember({
  name: "anchor",
  title: "Anchor (link target)",
  type: "object",
  fields: [defineField({ name: "id", type: "string", description: "Links to “#id” scroll here (e.g. “step-1”).", validation: (r) => r.required() })],
  preview: { select: { id: "id" }, prepare: ({ id }) => ({ title: `# ${id}` }) },
});

const inner = [textBlock(STYLES), table, externalImage, codeBlock, divider, anchor];

const callout = defineArrayMember({
  name: "callout",
  title: "Callout box",
  type: "object",
  fields: [defineField({ name: "body", type: "array", of: inner })],
  preview: { prepare: () => ({ title: "Callout box" }) },
});

const details = defineArrayMember({
  name: "details",
  title: "Dropdown (question + answer)",
  type: "object",
  fields: [str("summary", { title: "Question / title", required: true }), defineField({ name: "body", title: "Answer", type: "array", of: inner })],
  preview: { select: { title: "summary" } },
});

export const blogBody = () =>
  defineField({ name: "body", type: "array", of: [...inner, callout, details, defineArrayMember({ type: "imageWithAlt" })] });

export const blogCategory = defineType({
  name: "blogCategory",
  title: "Blog category",
  type: "document",
  fields: [
    str("title", { required: true }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    ref("parent", "blogCategory", { description: "Optional. A sub-category's URL is /blog/category/<parent>/<slug>/." }),
    seo(),
  ],
  preview: { select: { title: "title", subtitle: "slug.current" } },
});

export const blogPost = defineType({
  name: "blogPost",
  title: "Blog post",
  type: "document",
  fields: [
    str("title", { required: true, description: "The post heading (H1)." }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required(), description: "URL: /blog/<slug>/" }),
    defineField({ name: "publishedAt", title: "Published", type: "datetime", validation: (r) => r.required() }),
    defineField({ name: "updatedAt", title: "Last updated", type: "datetime" }),
    txt("excerpt", { rows: 3, description: "Short summary on the blog cards." }),
    refs("categories", "blogCategory", { description: "The first one is shown on the card." }),
    img("mainImage", { title: "Featured image" }),
    blogBody(),
    seo(),
  ],
  orderings: [{ title: "Newest first", name: "publishedDesc", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "publishedAt", media: "mainImage" } },
});

export const blogPage = defineType({
  name: "blogPage",
  title: "Blog",
  type: "document",
  fields: [
    str("breadcrumb", { description: "“Blog”, in breadcrumbs." }),
    defineField({
      name: "hero",
      type: "object",
      fields: [str("eyebrow"), str("heading", { required: true }), str("highlight"), txt("text")],
    }),
    str("categoryEyebrow", { description: "Small label above a category page's heading, e.g. “Category”." }),
    seo(),
  ],
});

export const blogTypes = [blogCategory, blogPost];
