import { LegalPageView, legalMetadata } from "@/sections/legal/LegalPage";

export const generateMetadata = () => legalMetadata("general-privacy-policy");

export default function Page() {
  return <LegalPageView slug="general-privacy-policy" />;
}
