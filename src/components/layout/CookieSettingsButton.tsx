"use client";

import { openConsentSettings } from "@/lib/consent";

export function CookieSettingsButton() {
  return (
    <button type="button" onClick={openConsentSettings} className="hover:text-brand-700 hover:underline">
      Cookie settings
    </button>
  );
}
