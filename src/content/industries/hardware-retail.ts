import type { Industry } from "@/content/types";

export const hardwareRetail: Industry = {
  slug: "hardware-retail",
  icon: "store",
  name: "Hardware & building-material retail",
  audience: "Hardware stores, building-material and tile/sanitary dealers",
  summary:
    "Keep thousands of items, contractor orders and credit accounts under control without spending evenings on spreadsheets.",
  examples: [
    "WhatsApp orders straight into billing",
    "Stock levels synced across counter and warehouse",
    "Payment reminders for credit customers",
  ],
  headline: "Thousands of items and contractor orders, without the evening spreadsheets",
  intro:
    "Hardware and building-material businesses juggle large catalogues, counter sales, contractor orders on WhatsApp and credit accounts. We automate the busywork around billing, stock and payments so your team can focus on serving customers.",
  painPoints: [
    { icon: "chat", title: "Orders on WhatsApp", description: "Contractors send long item lists on WhatsApp that someone has to retype into billing." },
    { icon: "box", title: "Stock you can't trust", description: "Counter, warehouse and system stock never quite match." },
    { icon: "fileText", title: "Chasing credit payments", description: "Outstanding amounts are tracked in a notebook or from memory." },
    { icon: "chart", title: "No view of margins", description: "It's hard to see which items and customers actually make money." },
  ],
  automations: [
    { title: "WhatsApp order to bill", description: "Item lists sent on WhatsApp are matched to your catalogue and turned into a draft bill." },
    { title: "Stock sync", description: "Sales and goods received update stock across counter and warehouse automatically." },
    { title: "Payment reminders", description: "Polite, scheduled reminders for credit customers, with their statement attached." },
    { title: "Reorder suggestions", description: "Fast-moving items below their minimum level generate a suggested purchase list." },
  ],
  builds: [
    { title: "Ordering app for regular customers", description: "Let contractors browse, reorder and check their account balance themselves." },
    { title: "Billing and inventory software", description: "Built around your catalogue, units, rates and tax invoices." },
    { title: "Sales dashboard", description: "Daily sales, top items and outstanding payments at a glance." },
  ],
};
