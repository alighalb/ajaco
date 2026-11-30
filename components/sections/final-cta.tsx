import { Phone } from "lucide-react";
import { BrandIcon } from "@/components/brand-icon";
import { ButtonLink } from "@/components/ui/button";
import { contact, finalCta } from "@/content/site";
import { phoneLink, whatsappLink } from "@/lib/links";

export function FinalCta() {
  return (
    <section id="contact" aria-labelledby="cta-title" className="on-dark bg-brand-600 text-white">
      <div className="bg-blueprint-light">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center md:py-24">
          <h2 id="cta-title" className="text-4xl leading-snug font-bold md:text-5xl md:leading-snug">
            {finalCta.title}
          </h2>
          <p className="mt-4 text-xl">{finalCta.text}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={whatsappLink()} size="lg">
              <BrandIcon name="whatsapp" />
              {finalCta.whatsapp}
            </ButtonLink>
            <ButtonLink href={phoneLink} variant="outlineLight" size="lg">
              <Phone className="size-5" aria-hidden="true" />
              {finalCta.call}
            </ButtonLink>
          </div>
          <p className="mt-6 text-2xl font-bold">
            <bdi dir="ltr">{contact.phoneDisplay}</bdi>
          </p>
        </div>
      </div>
    </section>
  );
}
