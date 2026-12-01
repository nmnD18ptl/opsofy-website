import type { ServiceLine } from "@/content/types";

export const serviceLines: ServiceLine[] = [
  {
    slug: "automation",
    icon: "workflow",
    name: "Process automation",
    summary:
      "We take the repetitive work your team does every day and make the software do it, usually inside the tools you already use.",
    items: [
      "Automate manual steps in the software you already use, with no need to switch systems",
      "Custom workflows built around how your business actually works",
      "Integrations between your apps: CRM, accounting, inventory, e-commerce, WhatsApp, email and spreadsheets",
      "AI automations and agents for documents, replies, data entry and reporting",
    ],
  },
  {
    slug: "digital-solutions",
    icon: "devices",
    name: "End-to-end digital infrastructure",
    summary:
      "When the software you need doesn't exist yet, we build it, from your website to the systems that run your day.",
    items: [
      "Business websites that are fast, clear and easy to update",
      "Websites and mobile apps for ordering, booking and reservations",
      "Day-to-day operations software: billing, inventory management and CRM",
    ],
  },
];
