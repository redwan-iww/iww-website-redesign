import { ClosingCta } from "@/components/ClosingCta/ClosingCta";
import { Footer } from "@/components/Footer/Footer";
import { FirstTouch } from "@/components/LeadForm/FirstTouch";
import { BackToTop } from "@/components/BackToTop/BackToTop";
import { SkipLink } from "@/components/SkipLink/SkipLink";
import { Header } from "@/components/Header/Header";

// Landing-page layout (Health Check): full site header + page + closing CTA + footer.
// The mock had a minimal header without nav; the user chose the full header (2026-12-05).
// Every "Book a Free Health Check" button here jumps to the page's own form.
export default function LandingLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SkipLink />
      <FirstTouch />
      <Header ctaHref="#health-check-form" />
      <main id="main">{children}</main>
      <ClosingCta buttonHref="#health-check-form" />
      <Footer />
      <BackToTop />
    </>
  );
}
