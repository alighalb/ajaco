import { Eye, Target, TrendingUp } from "lucide-react";
import { Picture } from "@/components/picture";
import { Section, SectionHeading } from "@/components/section";
import { about } from "@/content/site";

const icons = { eye: Eye, target: Target, trending: TrendingUp };

export function About() {
  return (
    <Section id="about" aria-labelledby="about-title">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <SectionHeading
          id="about-title"
          eyebrow={about.eyebrow}
          title={about.title}
          subtitle={about.text}
          className="mb-0 leading-relaxed md:mb-0"
        />
        <div className="overflow-hidden rounded-3xl shadow-xl shadow-brand-900/10">
          <Picture
            name={about.image}
            alt={about.alt}
            width={680}
            height={589}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="h-auto w-full"
          />
        </div>
      </div>

      <ul className="mt-10 grid gap-5 md:grid-cols-3">
        {about.cards.map((card) => {
          const Icon = icons[card.icon];
          return (
            <li key={card.title} className="rounded-3xl border border-steel-200 border-t-4 border-t-brand-600 bg-white p-6">
              <h3 className="flex items-center gap-3 text-xl font-bold">
                <Icon className="size-6 text-brand-600" aria-hidden="true" />
                {card.title}
              </h3>
              <p className="mt-3 leading-relaxed text-steel-600">{card.text}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
