import { defineField, defineType } from "sanity";

/** Image with required alt text (plan §7: alt text on every image). */
export const imageWithAlt = defineType({
  name: "imageWithAlt",
  title: "Image",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Alt text",
      type: "string",
      description: "Describe the image for people who can't see it. Never a file name.",
      validation: (r) => r.required(),
    }),
  ],
});

export const link = defineType({
  name: "link",
  title: "Link",
  type: "object",
  fields: [
    defineField({
      name: "label",
      type: "string",
      description: "Buttons start with a verb. Never “Submit” or “Read more”.",
      validation: (r) => r.required(),
    }),
    defineField({ name: "href", title: "URL", type: "string", validation: (r) => r.required() }),
  ],
  preview: { select: { title: "label", subtitle: "href" } },
});

export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.max(60).warning("Keep the title to 60 characters or fewer.") }),
    defineField({
      name: "description",
      type: "text",
      rows: 2,
      description: "May use {extensions} and {installs} (from Facts) instead of typing the numbers.",
      validation: (r) => r.max(155).warning("Keep the description to 155 characters or fewer."),
    }),
    defineField({ name: "socialImage", title: "Social image", type: "imageWithAlt" }),
  ],
});

export const objectTypes = [imageWithAlt, link, seo];
