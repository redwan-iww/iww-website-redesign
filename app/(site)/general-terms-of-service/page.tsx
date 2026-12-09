import { LegalPageView, legalMetadata } from "@/sections/legal/LegalPage";

export const generateMetadata = () => legalMetadata("general-terms-of-service");

export default function Page() {
  return <LegalPageView slug="general-terms-of-service" />;
}
