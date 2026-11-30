"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { BrandIcon } from "@/components/brand-icon";
import { Picture } from "@/components/picture";
import { Section, SectionHeading } from "@/components/section";
import { ButtonLink } from "@/components/ui/button";
import { gallery, messages, type GalleryCategory, type GalleryKind } from "@/content/site";
import { whatsappLink } from "@/lib/links";
import { cn } from "@/lib/utils";

type Filter = "all" | GalleryCategory;

const badgeStyles: Record<GalleryKind, string> = {
  built: "bg-accent-400 text-ink",
  design: "bg-brand-600 text-white",
  sample: "bg-white text-ink",
};

function Badge({ kind }: { kind: GalleryKind }) {
  return (
    <span className={cn("rounded-full px-3 py-1 text-xs font-bold shadow", badgeStyles[kind])}>
      {gallery.kindLabels[kind]}
    </span>
  );
}

const arrowClass = "grid size-12 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25";

export function Gallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const items = gallery.items.filter((item) => filter === "all" || item.category === filter);
  const current = openIndex === null ? null : items[openIndex];
  const step = (delta: number) =>
    setOpenIndex((i) => (i === null ? i : (i + delta + items.length) % items.length));

  const filters: { id: Filter; label: string }[] = [{ id: "all", label: gallery.all }, ...gallery.categories];

  return (
    <Section id="gallery" aria-labelledby="gallery-title">
      <SectionHeading id="gallery-title" eyebrow={gallery.eyebrow} title={gallery.title} subtitle={gallery.subtitle} />

      <div role="group" aria-label={gallery.filtersLabel} className="mb-6 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={cn(
              "min-h-11 rounded-full border-2 px-5 font-bold transition-colors",
              filter === f.id
                ? "border-brand-600 bg-brand-600 text-white"
                : "border-steel-200 bg-white text-steel-700 hover:border-brand-600",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ul className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
        {items.map((item, i) => (
          <li key={item.image}>
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              className="group block w-full overflow-hidden rounded-2xl border border-steel-200 bg-white text-start transition hover:border-brand-600 hover:shadow-lg"
            >
              <span className="relative block aspect-[4/3] overflow-hidden bg-steel-100">
                <Picture
                  name={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 280px, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute start-2 top-2">
                  <Badge kind={item.kind} />
                </span>
                <span
                  aria-hidden="true"
                  className="absolute end-2 bottom-2 grid size-9 place-items-center rounded-full bg-ink/70 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <Expand className="size-4" />
                </span>
              </span>
              <span className="block px-3 py-3 text-sm font-bold md:text-base">
                {item.title}
                <span className="sr-only"> - {gallery.open}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog.Root open={current !== null} onOpenChange={(open) => !open && setOpenIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/95 data-[state=open]:animate-fade-in" />
          <Dialog.Content
            aria-describedby={undefined}
            onKeyDown={(event) => {
              // RTL: the left arrow moves forward.
              if (event.key === "ArrowLeft") step(1);
              if (event.key === "ArrowRight") step(-1);
            }}
            className="on-dark fixed inset-0 z-50 mx-auto flex max-w-5xl flex-col justify-center gap-4 p-4"
          >
            {current && (
              <>
                <div className="flex items-center justify-between gap-3 text-white">
                  <div className="flex items-center gap-3">
                    <Badge kind={current.kind} />
                    <Dialog.Title className="text-lg font-bold">{current.title}</Dialog.Title>
                  </div>
                  <Dialog.Close className={arrowClass} aria-label={gallery.close}>
                    <X className="size-6" aria-hidden="true" />
                  </Dialog.Close>
                </div>
                <div className="relative h-[60dvh]">
                  <Picture
                    key={current.image}
                    name={current.image}
                    alt={current.title}
                    fill
                    sizes="(min-width: 1024px) 1000px, 100vw"
                    className="object-contain"
                  />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <button type="button" onClick={() => step(-1)} className={arrowClass} aria-label={gallery.previous}>
                    <ChevronRight className="size-6" aria-hidden="true" />
                  </button>
                  <ButtonLink href={whatsappLink(messages.product(current.title))}>
                    <BrandIcon name="whatsapp" />
                    {gallery.askAbout}
                  </ButtonLink>
                  <button type="button" onClick={() => step(1)} className={arrowClass} aria-label={gallery.next}>
                    <ChevronLeft className="size-6" aria-hidden="true" />
                  </button>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </Section>
  );
}
