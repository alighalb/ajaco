import { Section, SectionHeading } from "@/components/section";
import { flags, testimonials } from "@/content/site";

/** Hidden until real reviews are added and flags.testimonials is true. */
export function Testimonials() {
  if (!flags.testimonials || testimonials.items.length === 0) return null;

  return (
    <Section aria-labelledby="testimonials-title">
      <SectionHeading id="testimonials-title" eyebrow={testimonials.eyebrow} title={testimonials.title} />
      <ul className="grid gap-5 md:grid-cols-3">
        {testimonials.items.map((item) => (
          <li key={item.name}>
            <figure className="h-full rounded-3xl border border-steel-200 bg-white p-6">
              <blockquote className="leading-relaxed">{item.quote}</blockquote>
              <figcaption className="mt-4">
                <span className="block font-bold">{item.name}</span>
                <span className="text-sm text-steel-600">{item.project}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
