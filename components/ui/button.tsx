import { cn } from "@/lib/utils";

const variants = {
  accent: "bg-accent-400 text-ink hover:bg-accent-300 shadow-sm",
  brand: "bg-brand-600 text-white hover:bg-brand-700",
  outline: "border-2 border-ink/15 bg-white text-ink hover:border-brand-600 hover:text-brand-700",
  outlineLight: "border-2 border-white/60 text-white hover:bg-white/10",
};

const sizes = {
  md: "min-h-11 px-5 text-base",
  lg: "min-h-13 px-7 text-lg",
};

type Props = React.ComponentProps<"a"> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

/** Link styled as a button. External links open in a new tab. */
export function ButtonLink({ variant = "accent", size = "md", className, href = "#", ...props }: Props) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-bold transition-colors",
        variants[variant],
        sizes[size],
        className,
      )}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    />
  );
}
