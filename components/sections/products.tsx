import { ArrowLeft } from "lucide-react";
import { Picture } from "@/components/picture";
import { Section, SectionHeading } from "@/components/section";
import { messages, products } from "@/content/site";
import { whatsappLink } from "@/lib/links";
import { cn } from "@/lib/utils";

export function Products() {
  return (
    <Section id="products" aria-labelledby="products-title" className="bg-white">
      <SectionHeading id="products-title" eyebrow={products.eyebrow} title={products.title} subtitle={products.subtitle} />

      {/* Bento grid: the featured product spans two columns and two rows on desktop */}
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.items.map((item) => {
          const featured = "featured" in item && item.featured;
          return (
            <li key={item.title} className={cn("flex", featured && "sm:col-span-2 lg:row-span-2")}>
              <article className="group relative flex w-full flex-col overflow-hidden rounded-3xl border border-steel-200 bg-paper transition hover:-translate-y-1 hover:border-brand-600 hover:shadow-xl hover:shadow-brand-900/10">
                <div
                  className={cn(
                    "relative overflow-hidden bg-steel-100",
                    featured ? "aspect-[16/10] lg:aspect-auto lg:min-h-96 lg:flex-1" : "aspect-[16/10]",
                  )}
                >
                  <Picture
                    name={item.image}
                    alt={item.alt}
                    fill
                    sizes={featured ? "(min-width: 1024px) 750px, 100vw" : "(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="flex flex-wrap items-baseline gap-x-3 text-xl font-bold">
                    {item.title}
                    {"english" in item && (
                      <span dir="ltr" lang="en" className="text-sm font-medium text-steel-600">
                        {item.english}
                      </span>
                    )}
                  </h3>
                  <p className="mt-1.5 text-steel-600">{item.text}</p>
                  {/* after:inset-0 makes the whole card tappable */}
                  <a
                    href={whatsappLink(messages.product(item.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 font-bold text-brand-700 after:absolute after:inset-0"
                  >
                    {products.cta}
                    <span className="sr-only">: {item.title}</span>
                    <ArrowLeft className="size-5 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </li>
          );
        })}

        {/* Sixth tile: the other cart types; fills the last bento cell */}
        <li className="flex sm:col-span-2 lg:col-span-1">
          <div className="on-dark flex w-full flex-col justify-center rounded-3xl bg-brand-600 bg-blueprint-light p-6 text-white">
            <h3 className="text-2xl font-bold">{products.moreTitle}</h3>
            <ul className="mt-5 flex flex-wrap gap-3">
              {products.more.map((item) => (
                <li key={item.label}>
                  <a
                    href={whatsappLink(messages.product(item.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center rounded-full border-2 border-white/40 px-5 font-medium transition-colors hover:border-accent-400 hover:bg-accent-400 hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </li>
      </ul>
    </Section>
  );
}
