/**
 * Public environment variables (see .env.example).
 * NEXT_PUBLIC_* values are inlined at build time, so each must be referenced literally.
 */
const gaId = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "").trim();
const clarityId = (process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID ?? "").trim();

export const env = {
  /** Only accepted if it looks like a real GA4 ID (also prevents script injection). */
  gaMeasurementId: /^G-[A-Z0-9]+$/.test(gaId) ? gaId : "",
  clarityProjectId: /^[a-z0-9]+$/i.test(clarityId) ? clarityId : "",
  contactFormEndpoint: (process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT ?? "").trim(),
  contactFormAccessKey: (process.env.NEXT_PUBLIC_CONTACT_FORM_ACCESS_KEY ?? "").trim(),
  apiBaseUrl: (process.env.NEXT_PUBLIC_API_BASE_URL ?? "").trim(),
} as const;

/** The cookie banner is only needed when an optional analytics tool is configured. */
export const analyticsEnabled = Boolean(env.gaMeasurementId || env.clarityProjectId);
