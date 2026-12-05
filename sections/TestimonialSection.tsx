import { TestimonialCard } from "@/components/TestimonialCard/TestimonialCard";
import { getTestimonials } from "@/sanity/content";

type Props = {
  /** Which testimonial to show; the section is hidden if it has no confirmed quote. */
  id: string;
  /** Background: off-white (homepage, case study) or white (Health Check). */
  background?: "alt" | "white";
};

/**
 * One large testimonial (01-homepage section 8; reused on Health Check and the
 * case study page): narrow, centred, no card.
 */
export async function TestimonialSection({ id, background = "alt" }: Props) {
  const testimonial = (await getTestimonials()).find((t) => t.id === id);
  if (!testimonial) return null;

  return (
    <section className={`section ${background === "alt" ? "section--alt" : ""}`}>
      <div className="container container--narrow">
        <TestimonialCard testimonial={testimonial} />
      </div>
    </section>
  );
}
