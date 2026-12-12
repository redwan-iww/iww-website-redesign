import { fillFacts, getFacts, getSiteSettings } from "@/sanity/content";
import { LeadFormClient } from "./LeadFormClient";

type Props = {
  /** Anchor id, so "Book a Free Health Check →" links can jump to the form. */
  id?: string;
  /** Step 1 card title; defaults to Site settings (pages like Health Check use their own). */
  title?: string;
  /** Small grey line under the step 1 button, e.g. "Takes 30 seconds · No obligation". */
  step1Note?: string;
  /** Preset "What do you need?" answer (pillar pages); must be one of leadForm.needOptions. */
  need?: string;
  /** Smaller step 1 card (beside a long H1, e.g. pillar pages). */
  compact?: boolean;
  /** Hidden form_name field, so leads can be told apart by form (e.g. "health-check"). */
  formName: string;
  /** Cursor in the first field when the visitor arrives from one of our Book links (desktop). */
  focusOnArrival?: boolean;
};

/**
 * 2-step lead form card (server part): loads the content and passes it to the
 * interactive client part. Hidden fields and honeypot are in place (7.15); the Zoho submit
 * (7.16) and Zoho Bookings (7.17) are still to come, so nothing is sent yet.
 */
export async function LeadForm({ id, title, step1Note, need, compact, formName, focusOnArrival }: Props) {
  const [{ leadForm }, facts] = await Promise.all([getSiteSettings(), getFacts()]);
  const preset = need && leadForm.needOptions.includes(need) ? need : undefined;
  const fallback = fillFacts(leadForm.success.fallback, facts) ?? leadForm.success.fallbackNoFact;

  return (
    <LeadFormClient
      id={id ?? "lead-form"}
      content={leadForm}
      title={title ?? leadForm.title}
      step1Note={step1Note}
      need={preset}
      compact={compact}
      formName={formName}
      successFallback={fallback}
      focusOnArrival={focusOnArrival}
    />
  );
}
