import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { BrandIcon } from "@/components/brand-icon";
import { Logo } from "@/components/logo";
import { contact, footer, nav } from "@/content/site";
import { phoneLink, whatsappLink } from "@/lib/links";
import { isReady } from "@/lib/utils";

const linkClass = "inline-flex min-h-9 items-center gap-3 text-steel-200 hover:text-accent-400";

export function Footer() {
  const place = [contact.address, contact.city].filter(isReady).join("، ");
  const social = [
    { name: "whatsapp", label: footer.whatsapp, href: whatsappLink() },
    { name: "facebook", label: footer.facebook, href: contact.facebook },
    { name: "instagram", label: footer.instagram, href: contact.instagram },
  ] as const;

  return (
    // extra bottom padding keeps the floating WhatsApp button off the copyright line
    <footer className="on-dark bg-ink pb-24 text-white md:pb-10">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <span className="inline-block rounded-2xl bg-white p-3">
            <Logo className="h-14" />
          </span>
          <p className="mt-4 max-w-xs leading-relaxed text-steel-300">{footer.line}</p>
          <h2 className="sr-only">{footer.followTitle}</h2>
          <ul className="mt-5 flex gap-3">
            {social.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="grid size-11 place-items-center rounded-xl bg-white/10 hover:bg-accent-400 hover:text-ink"
                >
                  <BrandIcon name={item.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label={footer.linksTitle}>
          <h2 className="mb-3 text-lg font-bold">{footer.linksTitle}</h2>
          <ul>
            {nav.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-3 text-lg font-bold">{footer.contactTitle}</h2>
          <ul>
            <li>
              <a href={phoneLink} className={linkClass}>
                <Phone className="size-5" aria-hidden="true" />
                <bdi dir="ltr">{contact.phoneDisplay}</bdi>
              </a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <BrandIcon name="whatsapp" />
                {footer.whatsapp}
              </a>
            </li>
            {isReady(contact.email) && (
              <li>
                <a href={`mailto:${contact.email}`} className={linkClass}>
                  <Mail className="size-5" aria-hidden="true" />
                  <bdi dir="ltr">{contact.email}</bdi>
                </a>
              </li>
            )}
            {place && (
              <li className={linkClass}>
                <MapPin className="size-5" aria-hidden="true" />
                {place}
              </li>
            )}
            {isReady(contact.workingHours) && (
              <li className={linkClass}>
                <Clock className="size-5" aria-hidden="true" />
                {contact.workingHours}
              </li>
            )}
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 px-5 pt-6 text-center text-sm text-steel-300">
        © {new Date().getFullYear()} {footer.company}. {footer.rights}.
      </p>
    </footer>
  );
}
