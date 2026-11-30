import { DraftingCompass, Factory, Headset, PenTool, ShieldCheck, Wrench } from "lucide-react";
import { Section, SectionHeading } from "@/components/section";
import { howWeWork } from "@/content/site";

const icons = [PenTool, DraftingCompass, Factory, Wrench, Headset];

export function Process() {
  return (
    <Section id="process" aria-labelledby="process-title" className="bg-blueprint">
      <SectionHeading id="process-title" eyebrow={howWeWork.eyebrow} title={howWeWork.title} subtitle={howWeWork.subtitle} />

      {/* Vertical timeline on mobile, horizontal on desktop (flows right to left) */}
      <ol className="grid lg:grid-cols-5 lg:gap-4">
        {howWeWork.steps.map((step, i) => {
          const Icon = icons[i];
          const last = i === howWeWork.steps.length - 1;
          return (
            <li key={step.title} className="relative flex gap-4 pb-8 last:pb-0 lg:flex-col lg:pb-0">
              {!last && (
                <span
                  aria-hidden="true"
                  className="absolute start-7 top-14 bottom-0 w-0.5 bg-brand-200 lg:start-14 lg:-end-4 lg:top-7 lg:bottom-auto lg:h-0.5 lg:w-auto"
                />
              )}
              <span
                className={`relative grid size-14 shrink-0 place-items-center rounded-2xl ${
                  last ? "bg-accent-400 text-ink" : "bg-brand-600 text-white"
                }`}
              >
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <div>
                <p aria-hidden="true" className="text-4xl leading-none font-bold text-brand-600/25">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-xl font-bold">{step.title}</h3>
                <p className="mt-1.5 text-steel-600">{step.text}</p>
                {last && (
                  <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-accent-400 px-3.5 py-1.5 text-sm font-bold">
                    <ShieldCheck className="size-4" aria-hidden="true" />
                    {howWeWork.badge}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
