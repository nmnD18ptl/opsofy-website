import { env } from "@/config/env";
import { site } from "@/config/site";
import { postJson } from "@/lib/api/client";

export type ContactPayload = {
  name: string;
  email: string;
  company: string;
  phone: string;
  interest: string;
  message: string;
};

export type ContactResult = { ok: true } | { ok: false; reason: "not-configured" | "failed"; error?: string };

export const contactFormConfigured = Boolean(env.contactFormEndpoint);

/**
 * Sends the contact form to NEXT_PUBLIC_CONTACT_FORM_ENDPOINT.
 * Works with Formspree (endpoint only) and Web3Forms (endpoint + NEXT_PUBLIC_CONTACT_FORM_ACCESS_KEY).
 * v2: point the endpoint at our own API; the payload stays the same.
 */
export async function submitContactForm(payload: ContactPayload): Promise<ContactResult> {
  if (!env.contactFormEndpoint) return { ok: false, reason: "not-configured" };

  const result = await postJson(env.contactFormEndpoint, {
    ...payload,
    subject: `New enquiry from the ${site.brandName} website`,
    ...(env.contactFormAccessKey ? { access_key: env.contactFormAccessKey } : {}),
  });

  return result.ok ? { ok: true } : { ok: false, reason: "failed", error: result.error };
}
