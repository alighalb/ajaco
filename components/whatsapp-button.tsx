import { BrandIcon } from "@/components/brand-icon";
import { floatingWhatsapp } from "@/content/site";
import { whatsappLink } from "@/lib/links";

/** Fixed at the inline end, which is bottom-left in RTL. */
export function WhatsappButton() {
  return (
    <aside className="fixed end-4 bottom-4 z-30 md:end-6 md:bottom-6">
      <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[#25d366] motion-safe:animate-ping-soft" />
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={floatingWhatsapp.label}
        className="relative grid size-14 place-items-center rounded-full bg-[#25d366] text-ink shadow-lg transition-transform hover:scale-105"
      >
        <BrandIcon name="whatsapp" className="size-8" />
      </a>
    </aside>
  );
}
