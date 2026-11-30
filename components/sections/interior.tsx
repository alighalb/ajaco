import { Check } from "lucide-react";
import { BrandIcon } from "@/components/brand-icon";
import { Picture } from "@/components/picture";
import { Section, SectionHeading } from "@/components/section";
import { ButtonLink } from "@/components/ui/button";
import { interior } from "@/content/site";
import { whatsappLink } from "@/lib/links";

export function Interior() {
  return (
    <Section aria-labelledby="interior-title" className="bg-white">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <figure className="relative overflow-hidden rounded-3xl border border-steel-200">
          <Picture
            name={interior.image}
            alt={interior.alt}
            width={640}
            height={426}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="h-auto w-full"
          />
          <figcaption className="absolute start-3 bottom-3 rounded-full bg-ink/80 px-3 py-1 text-sm font-medium text-white">
            {interior.caption}
          </figcaption>
        </figure>
        <div>
          <SectionHeading
            id="interior-title"
            eyebrow={interior.eyebrow}
            title={interior.title}
            subtitle={interior.text}
            className="mb-6 md:mb-6"
          />
          <ul className="mb-8 space-y-3">
            {interior.points.map((point) => (
              <li key={point} className="flex items-center gap-3 font-medium">
                <Check className="size-5 shrink-0 text-brand-600" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <ButtonLink href={whatsappLink(interior.message)} size="lg" className="w-full sm:w-auto">
            <BrandIcon name="whatsapp" />
            {interior.cta}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
