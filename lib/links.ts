import { contact, messages } from "@/content/site";

export function whatsappLink(message: string = messages.general) {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const phoneLink = `tel:${contact.phoneInternational}`;
