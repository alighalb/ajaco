import { contact, seo } from "@/content/site";
import { siteUrl } from "@/lib/env";
import { isReady } from "@/lib/utils";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: seo.siteName,
    alternateName: "AJA Company",
    description: seo.description,
    url: `${siteUrl}/`,
    logo: `${siteUrl}/images/logo.svg`,
    image: `${siteUrl}/images/og.jpg`,
    telephone: contact.phoneInternational,
    // TODO: the address is added automatically once contact.address / contact.city are filled in.
    address: {
      "@type": "PostalAddress",
      addressCountry: "IQ",
      ...(isReady(contact.address) && { streetAddress: contact.address }),
      ...(isReady(contact.city) && { addressLocality: contact.city }),
    },
    ...(isReady(contact.email) && { email: contact.email }),
    sameAs: [contact.facebook, contact.instagram],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
