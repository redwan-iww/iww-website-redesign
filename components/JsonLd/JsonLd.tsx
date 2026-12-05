import { jsonLdString } from "@/lib/seo";

/** Structured data for search engines (phase 8.3). Renders nothing visible. */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />;
}
