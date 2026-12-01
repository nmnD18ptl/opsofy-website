import { useSyncExternalStore } from "react";

/**
 * Cookie consent store (client only). Stored in localStorage, never sent to a server.
 * Bump the key version if the cookie purposes change, so visitors are asked again.
 */
const STORAGE_KEY = "cookie-consent-v1";

export type ConsentChoice = "accepted" | "rejected";
export type ConsentState = ConsentChoice | "unset" | "unknown"; // "unknown" = server render

const listeners = new Set<() => void>();
let settingsOpen = false;

function emit() {
  listeners.forEach((listener) => listener());
}

function readConsent(): ConsentState {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "accepted" || value === "rejected" ? value : "unset";
  } catch {
    return "unset";
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function saveConsent(choice: ConsentChoice) {
  const previous = readConsent();
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Storage blocked: the choice applies to this page view only.
  }
  settingsOpen = false;
  emit();
  // Analytics scripts can't be unloaded once running: reload so they stop.
  if (previous === "accepted" && choice === "rejected") window.location.reload();
}

export function openConsentSettings() {
  settingsOpen = true;
  emit();
}

export function useConsent(): ConsentState {
  return useSyncExternalStore(subscribe, readConsent, () => "unknown");
}

export function useConsentSettingsOpen(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => settingsOpen,
    () => false,
  );
}
