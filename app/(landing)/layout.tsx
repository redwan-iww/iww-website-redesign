import { ClosingCta } from "@/components/ClosingCta/ClosingCta";
import { Footer } from "@/components/Footer/Footer";
import { FirstTouch } from "@/components/LeadForm/FirstTouch";
import { SkipLink } from "@/components/SkipLink/SkipLink";
import { MinimalHeader } from "@/components/MinimalHeader/MinimalHeader";

// Landing-page layout (Health Check): minimal header (no main nav) + page + closing CTA + footer.
// The closing CTA jumps to the page's hero form (09-health-check build notes).
export default function LandingLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SkipLink />
      <FirstTouch />
      <MinimalHeader />
      <main id="main">{children}</main>
      <ClosingCta buttonHref="#health-check-form" />
      <Footer />
    </>
  );
}
