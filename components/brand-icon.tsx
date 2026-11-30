import { siFacebook, siInstagram, siWhatsapp } from "simple-icons";

const icons = { whatsapp: siWhatsapp, facebook: siFacebook, instagram: siInstagram };

export function BrandIcon({ name, className = "size-5" }: { name: keyof typeof icons; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className={className}>
      <path d={icons[name].path} />
    </svg>
  );
}
