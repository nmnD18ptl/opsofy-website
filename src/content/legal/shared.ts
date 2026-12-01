import { isTodo, site } from "@/config/site";

/** Config value, or a visible [TODO: label] marker if it isn't filled in yet. Never invent values. */
export function v(value: string, label: string): string {
  return isTodo(value) ? `[TODO: ${label}]` : value;
}

export const brand = site.brandName;
export const entity = site.legalEntity;
export const email = v(site.email, "contact email");
export const phone = v(site.phone, "phone");
export const address = v(site.address, "registered address (must match GST certificate)");
export const whatsapp = v(site.whatsappNumber, "WhatsApp number");
export const domain = v(site.domain, "website domain");

/** "Opsofy (operated by Technofy Industries)" */
export const weAre = `${brand}, operated by ${entity}`;
