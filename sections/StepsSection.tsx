import { ProcessSteps } from "@/components/ProcessSteps/ProcessSteps";
import { getProcessSteps, type ProcessName } from "@/sanity/content";

type Props = {
  heading: string;
  steps: ProcessName;
  background?: "white" | "alt";
};

/** "What happens next" (Health Check, Contact): centred H2 + the shared process timeline. */
export async function StepsSection({ heading, steps, background = "white" }: Props) {
  const items = await getProcessSteps(steps);
  if (items.length === 0) return null;
  return (
    <section className={`section ${background === "alt" ? "section--alt" : ""}`} aria-labelledby="steps-heading">
      <div className="container">
        <h2 id="steps-heading" className="section-head">
          {heading}
        </h2>
        <ProcessSteps steps={items} />
      </div>
    </section>
  );
}
