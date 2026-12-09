import Image from "next/image";
import NextLink from "next/link";
import { PortableText, type PortableTextComponents } from "next-sanity";
import { dataset, projectId } from "@/sanity/env";
import type { BlogPost } from "@/sanity/types";
import s from "./BlogBody.module.css";

type Body = BlogPost["body"];

/** cdn.sanity.io URL and size from an image asset reference ("image-<id>-<w>x<h>-<ext>"). */
function sanityImage(ref?: string) {
  const m = ref?.match(/^image-([a-f0-9]+)-(\d+)x(\d+)-(\w+)$/);
  if (!m) return undefined;
  return { src: `https://cdn.sanity.io/images/${projectId}/${dataset}/${m[1]}-${m[2]}x${m[3]}.${m[4]}`, width: +m[2], height: +m[3] };
}

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h2: ({ children }) => <h2>{children}</h2>,
    h3: ({ children }) => <h3>{children}</h3>,
    h4: ({ children }) => <h4>{children}</h4>,
    h5: ({ children }) => <h5>{children}</h5>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
  marks: {
    link: ({ value, children }) => {
      const href: string = value?.href ?? "";
      if (href.startsWith("/")) return <NextLink href={href}>{children}</NextLink>;
      const external = /^https?:\/\//.test(href) && !/^https?:\/\/(www\.)?instawebworks\.com\.au/.test(href);
      return (
        <a href={href} {...(external ? { rel: "noopener" } : {})}>
          {children}
        </a>
      );
    },
    code: ({ children }) => <code>{children}</code>,
    underline: ({ children }) => <u>{children}</u>,
    "strike-through": ({ children }) => <s>{children}</s>,
  },
  types: {
    anchor: ({ value }) => <span id={value.id} className={s.anchor} />,
    divider: () => <hr />,
    codeBlock: ({ value }) => (
      <pre>
        <code>{value.code}</code>
      </pre>
    ),
    table: ({ value }) => {
      const rows: { _key: string; cells?: string[] }[] = value.rows ?? [];
      const [head, ...rest] = value.header ? rows : [undefined, ...rows];
      return (
        <div className={s.tableWrap} tabIndex={0} role="region" aria-label={head?.cells?.join(", ") ?? "Table"}>
          <table>
            {head && (
              <thead>
                <tr>
                  {head.cells?.map((c, i) => (
                    <th key={i} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {rest.map((r) =>
                r ? (
                  <tr key={r._key}>
                    {r.cells?.map((c, i) => (
                      <td key={i}>{c}</td>
                    ))}
                  </tr>
                ) : null,
              )}
            </tbody>
          </table>
        </div>
      );
    },
    // Images the old posts showed from other sites, kept as they were (plain <img>: no remote config needed).
    externalImage: ({ value }) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={value.url} alt={value.alt ?? ""} loading="lazy" className={s.image} />
    ),
    imageWithAlt: ({ value }) => {
      const img = sanityImage(value.asset?._ref);
      return img ? <Image src={img.src} width={img.width} height={img.height} alt={value.alt ?? ""} className={s.image} /> : null;
    },
    callout: ({ value }) => (
      <div className={s.callout}>
        <PortableText value={value.body ?? []} components={components} />
      </div>
    ),
    details: ({ value }) => (
      <details className={s.details}>
        <summary>{value.summary}</summary>
        <div className={s.detailsBody}>
          <PortableText value={value.body ?? []} components={components} />
        </div>
      </details>
    ),
  },
};

/** A blog post's text (moved word for word from the old site), in a narrow readable column. */
export function BlogBody({ value }: { value: Body }) {
  return (
    <div className={s.body} data-blog-body>
      <PortableText value={value} components={components} />
    </div>
  );
}
