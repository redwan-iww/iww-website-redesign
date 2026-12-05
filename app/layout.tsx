import type { Metadata } from "next";
import { getSiteSettings } from "@/sanity/content";
import { poppins, poppinsItalic } from "@/styles/fonts";
import "@/styles/tokens.css";
import "@/styles/globals.css";
import "@/styles/layout.css";

export const metadata: Metadata = {
  title: "Insta Web Works",
};

// Root layout: html/body, fonts, global styles, skip link.
// Page chrome (header, closing CTA, footer) comes from the (site) and (landing) layouts
// and from app/not-found.tsx.
export default async function RootLayout({ children }: LayoutProps<"/">) {
  const settings = await getSiteSettings();
  return (
    <html lang="en-AU" className={`${poppins.variable} ${poppinsItalic.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          {settings.skipLinkLabel}
        </a>
        {children}
      </body>
    </html>
  );
}
