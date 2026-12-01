import type { Industry } from "@/content/types";

/** Scope: admin and patient-communication workflows only (no clinical software). */
export const healthcare: Industry = {
  slug: "healthcare",
  icon: "stethoscope",
  name: "Healthcare & medical",
  audience: "Clinics, diagnostic centres and pharmacies (admin and patient communication)",
  summary:
    "Reduce front-desk workload with smoother appointment booking, reminders and admin, all built with privacy in mind.",
  examples: [
    "Appointment booking with reminders",
    "Report-ready notifications to patients",
    "Pharmacy refill and stock reminders",
  ],
};
