import { cn } from "@/lib/utils";

export function Section({ className, children, ...props }: React.ComponentProps<"section">) {
  return (
    <section className={cn("py-16 md:py-24", className)} {...props}>
      <div className="mx-auto max-w-6xl px-5 sm:px-6">{children}</div>
    </section>
  );
}

type HeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
};

export function SectionHeading({ id, eyebrow, title, subtitle, className }: HeadingProps) {
  return (
    <div className={cn("mb-10 max-w-2xl md:mb-14", className)}>
      <p className="mb-3 flex items-center gap-2 text-sm font-bold text-brand-600">
        <span aria-hidden="true" className="h-1.5 w-8 rounded-full bg-accent-400" />
        {eyebrow}
      </p>
      <h2 id={id} className="text-3xl leading-snug font-bold text-balance md:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-lg text-steel-600">{subtitle}</p>}
    </div>
  );
}
