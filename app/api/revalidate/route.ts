import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

/**
 * Sanity publish webhook (step 7.11). Sanity calls this when a document is published,
 * unpublished or deleted; the signature is checked with SANITY_REVALIDATE_SECRET, then all
 * pages refresh (content is small, so one "sanity" cache tag covers everything).
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return NextResponse.json({ message: "Missing SANITY_REVALIDATE_SECRET" }, { status: 500 });

  const { isValidSignature, body } = await parseBody<{ _type?: string }>(req, secret, true);
  if (!isValidSignature) return NextResponse.json({ message: "Invalid signature" }, { status: 401 });

  revalidateTag("sanity", { expire: 0 });
  return NextResponse.json({ revalidated: true, type: body?._type ?? null });
}
