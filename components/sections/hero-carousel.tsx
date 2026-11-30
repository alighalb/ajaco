"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Picture } from "@/components/picture";
import { hero } from "@/content/site";
import { cn } from "@/lib/utils";

const INTERVAL = 5000;

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  // Only the first slide is in the initial HTML; the rest load once the page is interactive.
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const start = () => {
      setReady(true);
      setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    };
    if (document.readyState === "complete") {
      start();
      return;
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  useEffect(() => {
    if (!playing || hovered) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % hero.slides.length), INTERVAL);
    return () => window.clearTimeout(timer);
  }, [index, playing, hovered]);

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={hero.carouselLabel}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-steel-200 bg-steel-100 shadow-xl shadow-brand-900/10">
        {hero.slides.map((slide, i) =>
          i === 0 || ready ? (
            <Picture
              key={slide.image}
              name={slide.image}
              alt={slide.alt}
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              preload={i === 0}
              fetchPriority={i === 0 ? "high" : "auto"}
              aria-hidden={i !== index}
              className={cn("object-cover transition-opacity duration-700", i === index ? "opacity-100" : "opacity-0")}
            />
          ) : null,
        )}
      </div>

      <div className="mt-3 flex items-center justify-center gap-1">
        {hero.slides.map((slide, i) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => {
              setReady(true);
              setPlaying(false);
              setIndex(i);
            }}
            aria-label={`${hero.showSlide} ${i + 1}`}
            aria-current={i === index}
            className="grid size-8 place-items-center rounded-full"
          >
            <span
              className={cn("h-2.5 rounded-full transition-all", i === index ? "w-7 bg-brand-600" : "w-2.5 bg-steel-300")}
            />
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          aria-label={playing ? hero.pause : hero.play}
          className="ms-2 grid size-8 place-items-center rounded-full text-steel-600 hover:bg-steel-100"
        >
          {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
