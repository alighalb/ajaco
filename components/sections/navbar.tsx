"use client";

import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { BrandIcon } from "@/components/brand-icon";
import { Logo } from "@/components/logo";
import { ButtonLink } from "@/components/ui/button";
import { messages, nav } from "@/content/site";
import { whatsappLink } from "@/lib/links";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer if the viewport grows into the desktop layout.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = () => desktop.matches && setOpen(false);
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const quoteLink = whatsappLink(messages.quote);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors",
        scrolled ? "border-steel-200 bg-white/85 backdrop-blur-md" : "border-transparent bg-paper",
      )}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-3 px-5 sm:px-6">
        <a href="#home" aria-label={nav.homeLabel} className="shrink-0">
          <Logo />
        </a>

        <nav aria-label={nav.menuTitle} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-lg px-3 py-2 font-medium text-steel-700 transition-colors hover:bg-brand-50 hover:text-brand-700"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href={quoteLink} className="px-4 text-sm sm:text-base">
            {nav.cta}
          </ButtonLink>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger
              className="grid size-11 place-items-center rounded-xl border-2 border-ink/10 bg-white lg:hidden"
              aria-label={nav.openMenu}
            >
              <Menu className="size-6" aria-hidden="true" />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/50 data-[state=open]:animate-fade-in" />
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed inset-y-0 end-0 z-50 flex w-[min(20rem,85vw)] flex-col gap-6 overflow-y-auto bg-paper p-5 shadow-2xl data-[state=open]:animate-drawer-in"
              >
                <div className="flex items-center justify-between">
                  <Dialog.Title className="text-lg font-bold">{nav.menuTitle}</Dialog.Title>
                  <Dialog.Close
                    className="grid size-11 place-items-center rounded-xl border-2 border-ink/10 bg-white"
                    aria-label={nav.closeMenu}
                  >
                    <X className="size-6" aria-hidden="true" />
                  </Dialog.Close>
                </div>
                <ul className="flex flex-col">
                  {nav.links.map((link) => (
                    <li key={link.href} className="border-b border-steel-200">
                      <a href={link.href} onClick={() => setOpen(false)} className="block py-3.5 text-lg font-medium">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <ButtonLink href={quoteLink} size="lg">
                  <BrandIcon name="whatsapp" />
                  {nav.cta}
                </ButtonLink>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
