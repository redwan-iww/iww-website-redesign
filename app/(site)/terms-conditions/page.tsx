import { LegalPageView, legalMetadata } from "@/sections/legal/LegalPage";

export const generateMetadata = () => legalMetadata("terms-conditions");

export default function Page() {
  return <LegalPageView slug="terms-conditions" />;
}
