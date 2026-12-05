import { ClosingCta } from "@/components/ClosingCta/ClosingCta";
import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";

// Public site layout: header + page + closing CTA + footer (every page except Health Check).
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <ClosingCta />
      <Footer />
    </>
  );
}
