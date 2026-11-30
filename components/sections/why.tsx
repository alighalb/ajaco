import { Award, Leaf, Ruler, Wrench } from "lucide-react";
import { Section, SectionHeading } from "@/components/section";
import { flags, why } from "@/content/site";
import { isReady } from "@/lib/utils";

const icons = { award: Award, ruler: Ruler, leaf: Leaf, wrench: Wrench };

export function Why() {
  const stats = flags.stats ? why.stats.filter((stat) => isReady(stat.value)) : [];

  return (
    <Section aria-labelledby="why-title" className="bg-white">
      <SectionHeading id="why-title" eyebrow={why.eyebrow} title={why.title} />
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {why.features.map((feature) => {
          const Icon = icons[feature.icon];
          return (
            <li key={feature.title} className="rounded-3xl border border-steel-200 bg-paper p-6">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-600 text-accent-400">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-bold">{feature.title}</h3>
              <p className="mt-2 text-steel-600">{feature.text}</p>
            </li>
          );
        })}
      </ul>
      {stats.length > 0 && (
        <dl className="mt-10 grid grid-cols-2 gap-5">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse rounded-3xl bg-brand-600 p-6 text-center text-white">
              <dt className="mt-2 font-medium">{stat.label}</dt>
              <dd className="text-5xl font-bold text-accent-400">{stat.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </Section>
  );
}
