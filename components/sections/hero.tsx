import { Check, Images } from "lucide-react";
import { BrandIcon } from "@/components/brand-icon";
import { HeroCarousel } from "@/components/sections/hero-carousel";
import { ButtonLink } from "@/components/ui/button";
import { hero } from "@/content/site";
import { whatsappLink } from "@/lib/links";

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-blueprint [mask-image:linear-gradient(to_bottom,black_40%,transparent)]"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pt-8 pb-12 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:pt-16 lg:pb-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-sm font-bold text-brand-700">
            <span aria-hidden="true" className="size-2 rounded-full bg-accent-400" />
            {hero.eyebrow}
          </p>
          <h1 id="hero-title" className="mt-5 text-4xl leading-tight font-bold sm:text-5xl xl:text-6xl xl:leading-tight">
            {hero.title} <span className="block text-brand-600">{hero.titleHighlight}</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-steel-700 md:text-xl">{hero.subtitle}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={whatsappLink()} size="lg">
              <BrandIcon name="whatsapp" />
              {hero.primaryCta}
            </ButtonLink>
            <ButtonLink href="#gallery" variant="outline" size="lg">
              <Images className="size-5" aria-hidden="true" />
              {hero.secondaryCta}
            </ButtonLink>
          </div>
        </div>

        <HeroCarousel />

        <ul className="grid gap-3 sm:grid-cols-3 lg:col-span-2">
          {hero.trust.map((item) => (
            <li key={item} className="flex items-center gap-3 rounded-2xl border border-steel-200 bg-white px-4 py-3.5 font-bold">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand-600 text-white">
                <Check className="size-5" aria-hidden="true" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
