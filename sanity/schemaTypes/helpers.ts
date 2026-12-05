import { defineArrayMember, defineField } from "sanity";
import { icons } from "../../components/Icon/icons";

/**
 * Small helpers so the schema stays readable. Field names match content/types.ts exactly,
 * so queries return the same shapes the components already use.
 */

type Opts = { title?: string; description?: string; required?: boolean; rows?: number; hidden?: boolean };

const rule = (required?: boolean) => (required ? (r: { required: () => unknown }) => r.required() : undefined);

export const str = (name: string, o: Opts = {}) =>
  defineField({ name, title: o.title, description: o.description, type: "string", validation: rule(o.required) as never });

export const txt = (name: string, o: Opts = {}) =>
  defineField({
    name,
    title: o.title,
    description: o.description,
    type: "text",
    rows: o.rows ?? 3,
    validation: rule(o.required) as never,
  });

export const bool = (name: string, o: Opts = {}) => defineField({ name, title: o.title, description: o.description, type: "boolean" });

export const strings = (name: string, o: Opts = {}) =>
  defineField({ name, title: o.title, description: o.description, type: "array", of: [defineArrayMember({ type: "string" })] });

export const link = (name: string, o: Opts = {}) =>
  defineField({ name, title: o.title, description: o.description, type: "link", validation: rule(o.required) as never });

export const links = (name: string, o: Opts = {}) =>
  defineField({ name, title: o.title, description: o.description, type: "array", of: [defineArrayMember({ type: "link" })] });

export const img = (name: string, o: Opts = {}) =>
  defineField({ name, title: o.title, description: o.description, type: "imageWithAlt", validation: rule(o.required) as never });

export const seo = () => defineField({ name: "seo", title: "SEO", type: "seo" });

export const obj = (name: string, fields: ReturnType<typeof defineField>[], o: Opts = {}) =>
  defineField({ name, title: o.title, description: o.description, type: "object", fields, options: { collapsible: true } });

export const list = (name: string, fields: ReturnType<typeof defineField>[], o: Opts & { preview?: string } = {}) =>
  defineField({
    name,
    title: o.title,
    description: o.description,
    type: "array",
    of: [defineArrayMember({ type: "object", fields, preview: o.preview ? { select: { title: o.preview } } : undefined })],
  });

/** References to other documents (picked from a list in Studio). */
export const refs = (name: string, to: string | string[], o: Opts = {}) =>
  defineField({
    name,
    title: o.title,
    description: o.description,
    type: "array",
    of: [defineArrayMember({ type: "reference", to: [to].flat().map((type) => ({ type })) })],
  });

export const ref = (name: string, to: string | string[], o: Opts = {}) =>
  defineField({
    name,
    title: o.title,
    description: o.description,
    type: "reference",
    to: [to].flat().map((type) => ({ type })),
    validation: rule(o.required) as never,
  });

export const iconField = () =>
  defineField({
    name: "icon",
    type: "string",
    options: { list: Object.keys(icons).sort() },
    validation: (r) => r.required(),
  });

/** Icon + title + one line (feature grids, capabilities, "What we built"). */
export const iconItems = (name: string, o: Opts = {}) =>
  list(name, [iconField(), str("title", { required: true }), txt("text", { rows: 2 }), txt("textFallback", { rows: 2, description: "Used while a fact in the text is empty." })], {
    ...o,
    preview: "title",
  });

export const steps = (name: string, o: Opts = {}) =>
  list(
    name,
    [
      str("name", { required: true }),
      str("timing", { description: "Leave empty until confirmed (it is hidden when empty)." }),
      txt("text", { rows: 2 }),
    ],
    { ...o, preview: "name" },
  );

export const FACT_NOTE = "Unconfirmed = leave empty. An empty field hides that item on the site. Never enter a guess.";
