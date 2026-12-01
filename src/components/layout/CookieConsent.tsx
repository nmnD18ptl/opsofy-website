"use client";

import Link from "next/link";
import { analyticsEnabled } from "@/config/env";
import { saveConsent, useConsent, useConsentSettingsOpen } from "@/lib/consent";

/**
 * Consent banner for optional analytics (needed for EU/UK visitors).
 * Only rendered when an analytics tool is configured; nothing is loaded before "Accept".
 * Accept and Reject are equally prominent.
 */
export function CookieConsent() {
  const consent = useConsent();
  const settingsOpen = useConsentSettingsOpen();

  if (!analyticsEnabled) return null;
  if (consent === "unknown") return null;
  if (consent !== "unset" && !settingsOpen) return null;

  return (
    <section
      aria-labelledby="cookie-consent-title"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white p-4 shadow-[0_-8px_24px_rgba(15,23,42,0.08)] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-md sm:rounded-xl sm:border"
    >
      <h2 id="cookie-consent-title" className="font-display text-base font-semibold text-ink">
        Cookies and analytics
      </h2>
      <p className="mt-2 text-sm text-muted">
        We&apos;d like to use optional analytics cookies to understand how visitors use this site. They are only set if you accept. See our{" "}
        <Link href="/privacy-policy" className="font-medium text-brand-700 underline">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={() => saveConsent("rejected")}
          className="h-10 flex-1 rounded-lg border border-line bg-white px-4 text-sm font-semibold text-ink hover:bg-surface"
        >
          Reject
        </button>
        <button
          type="button"
          onClick={() => saveConsent("accepted")}
          className="h-10 flex-1 rounded-lg bg-brand-600 px-4 text-sm font-semibold text-white hover:bg-brand-700"
        >
          Accept
        </button>
      </div>
    </section>
  );
}
