/**
 * Single source of truth for brand, contact and legal values (CLAUDE.md §7).
 *
 * - Never hard-code the brand name, phone, email or address anywhere else.
 * - phone and address MUST match the GST certificate exactly.
 * - Values marked "TODO" are not yet known. Do not invent them.
 *   Use `isTodo()` to hide UI that depends on a missing value.
 */
export const site = {
  brandName: "Technofy Automations", // swap here only (final name pending trademark check)
  tagline: "TODO",
  legalEntity: "Technofy Industries",
  domain: "https://TODO", // e.g. https://opsofy.com (no trailing slash)
  email: "sales@Technofy.com",
  phone: "+917798944106", // must match GST certificate
  whatsappNumber: "+917798944106", // international format, digits only, e.g. 919876543210
  address: "TODO", // must match GST certificate exactly
  gstin: "TODO", // optional display in footer/legal pages
  bookingUrl: "TODO", // Cal.com / Calendly link
  social: {
    linkedin: "TODO",
    instagram: "TODO",
    facebook: "TODO",
  },
} as const;

export type Site = typeof site;

/** True when a config value is still a placeholder (e.g. "TODO" or "https://TODO"). */
export function isTodo(value: string | null | undefined): boolean {
  return !value || value.includes("TODO");
}
