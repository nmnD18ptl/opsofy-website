import { isTodo, site } from "@/config/site";

/** Fallback for primary CTAs while the real booking link / WhatsApp number are TODO. */
export const CONTACT_FALLBACK = "/contact";

export const defaultWhatsAppMessage = `Hi ${site.brandName}, I'd like to talk about automating my business.`;

/** wa.me link, or null if the WhatsApp number is not configured yet. */
export function whatsappHref(message: string = defaultWhatsAppMessage): string | null {
  if (isTodo(site.whatsappNumber)) return null;
  const digits = site.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function bookingHref(): string | null {
  return isTodo(site.bookingUrl) ? null : site.bookingUrl;
}

export function mailtoHref(): string | null {
  return isTodo(site.email) ? null : `mailto:${site.email}`;
}

export function telHref(): string | null {
  return isTodo(site.phone) ? null : `tel:${site.phone.replace(/[^\d+]/g, "")}`;
}

export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}
