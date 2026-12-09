import { LegalPageView, legalMetadata } from "@/sections/legal/LegalPage";

export const generateMetadata = () => legalMetadata("privacy-policy");

export default function Page() {
  return <LegalPageView slug="privacy-policy" />;
}
