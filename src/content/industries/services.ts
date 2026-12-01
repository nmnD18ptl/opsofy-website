import type { Industry } from "@/content/types";

export const services: Industry = {
  slug: "services",
  icon: "briefcase",
  name: "Service businesses",
  audience: "Agencies, clinic front offices, repair, field services and consultancies",
  summary:
    "Capture every lead, book jobs without back-and-forth and get invoices out on time, so your team can focus on clients.",
  examples: [
    "Website lead to CRM to follow-up email",
    "Online booking with automatic reminders",
    "Job sheets turned into invoices",
  ],
  headline: "Spend your time on clients, not on admin",
  intro:
    "Agencies, consultancies, repair and field-service teams lose hours every week to lead follow-up, scheduling and invoicing. We automate the admin around your client work, using the tools you already have wherever possible.",
  painPoints: [
    { icon: "inbox", title: "Leads go cold", description: "Enquiries sit in an inbox for days before anyone replies." },
    { icon: "calendar", title: "Back-and-forth scheduling", description: "Booking one visit or meeting takes five messages." },
    { icon: "fileText", title: "Late invoices", description: "Invoices go out late because job details are scattered across notes and chats." },
    { icon: "puzzle", title: "Tools that don't connect", description: "CRM, calendar, accounting and project tools each hold part of the picture." },
  ],
  automations: [
    { title: "Lead capture and follow-up", description: "Every enquiry lands in your CRM and gets a fast, personal first reply." },
    { title: "Online booking with reminders", description: "Clients pick a slot, and confirmations and reminders go out automatically." },
    { title: "Job sheet to invoice", description: "Completed jobs or timesheets become invoices without retyping." },
    { title: "Client onboarding", description: "Welcome emails, forms and document requests are sent in the right order." },
  ],
  builds: [
    { title: "Booking website", description: "A clear website where clients can see your services and book directly." },
    { title: "Field service app", description: "Technicians see their jobs, capture photos and signatures, and close jobs from their phone." },
    { title: "Simple CRM", description: "A CRM shaped around your sales process instead of a generic template." },
  ],
};
