import { Quote } from "lucide-react";
import { Picture } from "@/components/picture";
import { Section } from "@/components/section";
import { manager } from "@/content/site";

export function Manager() {
  return (
    <Section aria-labelledby="manager-title" className="bg-white">
      <figure className="grid overflow-hidden rounded-3xl border border-steel-200 bg-ink text-white md:grid-cols-[minmax(0,20rem)_1fr]">
        {/* the portrait has a white background, so it sits on a white panel */}
        <div className="flex justify-center bg-white pt-6 md:items-end">
          <Picture
            name={manager.image}
            alt={manager.alt}
            width={400}
            height={400}
            sizes="320px"
            className="h-auto w-64 md:w-full"
          />
        </div>
        <div className="flex flex-col justify-center bg-blueprint-light p-7 md:p-12">
          <Quote className="size-10 text-accent-400" aria-hidden="true" />
          <h2 id="manager-title" className="mt-4 text-sm font-bold text-accent-400">
            {manager.eyebrow}
          </h2>
          <blockquote className="mt-3 text-xl leading-loose font-medium md:text-2xl md:leading-loose">
            <p>{manager.quote}</p>
          </blockquote>
          <figcaption className="mt-6">
            <span className="block text-lg font-bold">{manager.name}</span>
            <span className="text-steel-300">{manager.role}</span>
          </figcaption>
        </div>
      </figure>
    </Section>
  );
}
