import { Section, SectionHeading } from "@/components/section";
import { Accordion } from "@/components/ui/accordion";
import { faq } from "@/content/site";

export function Faq() {
  return (
    <Section aria-labelledby="faq-title">
      <div className="grid gap-4 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
        <SectionHeading id="faq-title" eyebrow={faq.eyebrow} title={faq.title} />
        <Accordion items={faq.items} />
      </div>
    </Section>
  );
}
