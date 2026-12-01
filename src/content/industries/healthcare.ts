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
  headline: "A calmer front desk and fewer missed appointments",
  intro:
    "Clinics, diagnostic centres and pharmacies spend a lot of staff time on phone calls, reminders and paperwork. We automate the admin and patient communication around care, so your staff can give patients more attention.",
  note:
    "We work on admin and patient-communication workflows only. We don't build clinical-decision or diagnostic software. We follow privacy-by-design practices, only message patients who have opted in, and can work within your compliance requirements.",
  painPoints: [
    { icon: "chat", title: "Phones ringing all day", description: "Staff spend hours booking, rescheduling and confirming appointments by phone." },
    { icon: "calendar", title: "No-shows", description: "Slots go empty because patients forget their appointment." },
    { icon: "fileText", title: "\"Is my report ready?\"", description: "Patients call again and again to ask whether their report is ready." },
    { icon: "box", title: "Refills and stock", description: "Pharmacies miss refill reminders and run short of fast-moving items." },
  ],
  automations: [
    { title: "Online booking and reminders", description: "Patients book a slot online and get confirmations and reminders on WhatsApp or SMS." },
    { title: "Report-ready notifications", description: "Patients are told when their report is ready, with instructions on how to collect it." },
    { title: "Refill reminders", description: "Opt-in reminders for regular customers when a refill is due." },
    { title: "Front-desk daily list", description: "A clear list each morning of who is booked, confirmed or has cancelled." },
  ],
  builds: [
    { title: "Booking website", description: "A simple website with services, timings and online booking." },
    { title: "Patient messaging on WhatsApp", description: "Opt-in confirmations, reminders and notifications through the WhatsApp Business API." },
    { title: "Admin dashboards", description: "Appointments, enquiries and follow-ups in one view for your front desk." },
  ],
};
