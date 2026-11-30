import { basePath } from "@/lib/env";
import { footer } from "@/content/site";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- SVG needs no optimisation
    <img
      src={`${basePath}/images/logo.svg`}
      alt={footer.company}
      width={295}
      height={201}
      className={cn("h-11 w-auto", className)}
    />
  );
}
