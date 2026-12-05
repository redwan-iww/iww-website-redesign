import { draftMode } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";

// Leave draft preview and go back to the published site.
export async function GET(req: NextRequest) {
  (await draftMode()).disable();
  return NextResponse.redirect(new URL("/", req.url));
}
