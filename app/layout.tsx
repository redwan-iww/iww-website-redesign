import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";
import { poppins, poppinsItalic } from "@/styles/fonts";
import "@/styles/tokens.css";
import "@/styles/globals.css";
import "@/styles/layout.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Insta Web Works",
};

// Root layout: html/body, fonts, global styles. Shared by the site and the Studio (/studio),
// so page chrome (skip link, header, closing CTA, footer) comes from the (site) and (landing)
// layouts and from app/not-found.tsx.
export default function RootLayout({ children }: LayoutProps<"/">) {
  // data-scroll-behavior: Next turns smooth scrolling (globals.css) off while changing pages.
  return (
    <html lang="en-AU" data-scroll-behavior="smooth" className={`${poppins.variable} ${poppinsItalic.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
