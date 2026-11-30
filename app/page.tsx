import { JsonLd } from "@/components/json-ld";
import { About } from "@/components/sections/about";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { Footer } from "@/components/sections/footer";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { Interior } from "@/components/sections/interior";
import { Manager } from "@/components/sections/manager";
import { Navbar } from "@/components/sections/navbar";
import { Process } from "@/components/sections/process";
import { Products } from "@/components/sections/products";
import { Testimonials } from "@/components/sections/testimonials";
import { Why } from "@/components/sections/why";
import { WhatsappButton } from "@/components/whatsapp-button";
import { nav } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent-400 focus:px-4 focus:py-2 focus:font-bold"
      >
        {nav.skip}
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Products />
        <Process />
        <Interior />
        <Gallery />
        <Why />
        <About />
        <Manager />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <WhatsappButton />
      <JsonLd />
    </>
  );
}
