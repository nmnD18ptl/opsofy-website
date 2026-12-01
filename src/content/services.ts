import type { ServiceLine, ServicePage, ServiceSlug } from "@/content/types";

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

export const servicesOverview = {
  headline: "Automation and software, shaped around your business",
  intro:
    "Most businesses we talk to need one of two things: less repetitive work in the tools they already use, or a piece of software that doesn't exist yet. Often it's both. We start wherever saves you the most time.",
  notSure: {
    heading: "Not sure where to start?",
    text: "Most clients start with a single automation that saves time every week, then build from there. On a free 30-minute call we'll look at how you work and suggest the first step, even if that step doesn't involve us.",
  },
};

export const servicePages: Record<ServiceSlug, ServicePage> = {
  automation: {
    slug: "automation",
    metaTitle: "Process automation",
    metaDescription:
      "Automate repetitive work inside the software you already use: custom workflows, app integrations and AI automations for growing businesses.",
    headline: "Let software do the repetitive work",
    intro:
      "If your team copies data between apps, sends the same messages every day or builds the same report every week, that work can usually be automated, often without changing the tools you already use.",
    offerings: [
      {
        icon: "workflow",
        title: "Automation inside your existing tools",
        description: "We remove manual steps from the software you already use. No need to switch systems or retrain everyone.",
      },
      {
        icon: "pen",
        title: "Custom workflows",
        description: "Workflows designed around how your business actually runs, including approvals, exceptions and edge cases.",
      },
      {
        icon: "plug",
        title: "Integrations between apps",
        description: "Connect your CRM, accounting, inventory, e-commerce, WhatsApp, email and spreadsheets so data flows on its own.",
      },
      {
        icon: "sparkles",
        title: "AI automations and agents",
        description: "Read documents, draft replies, fill in data and prepare reports with AI, with a person reviewing the steps that matter.",
      },
    ],
    beforeAfter: [
      { before: "Orders typed from WhatsApp into billing", after: "Orders read and billed automatically" },
      { before: "Invoices made one by one at month end", after: "Invoices created the moment a job is done" },
      { before: "Stock checked by walking the shelves", after: "Low-stock alerts with a draft purchase order" },
      { before: "Leads copied from email into a spreadsheet", after: "Leads land in your CRM with a follow-up sent" },
      { before: "Reports built by hand every Monday", after: "Reports delivered to your inbox or WhatsApp" },
    ],
    list: {
      heading: "What we can connect",
      intro: "If a tool has an API, webhooks or a reliable export, we can usually connect it. Common examples:",
      items: [
        "WhatsApp Business",
        "Email (Gmail, Outlook)",
        "Spreadsheets (Google Sheets, Excel)",
        "CRM systems",
        "Accounting and billing software",
        "Inventory and POS systems",
        "E-commerce and delivery platforms",
        "Your own databases and APIs",
      ],
    },
    relatedDemos: ["whatsapp-ordering", "low-stock-reorder", "lead-to-crm"],
    faqs: [
      {
        question: "What if our software doesn't have an API?",
        answer:
          "Many tools offer an API, webhooks or exports. Where they don't, there are often other options such as reading emails, scheduled exports or, as a last resort, browser automation. We'll tell you honestly on the first call what's realistic.",
      },
      {
        question: "Is it safe to use AI with our data?",
        answer:
          "We only use AI where it clearly helps, choose providers carefully, send only the data a task needs and keep a person in the loop for important decisions. We can work within your compliance requirements.",
      },
      {
        question: "What happens if an automation fails?",
        answer:
          "We build in error alerts and logs, so a failure is noticed and fixed instead of being silently missed.",
      },
    ],
  },
  "digital-solutions": {
    slug: "digital-solutions",
    metaTitle: "Websites, apps and business software",
    metaDescription:
      "Business websites, ordering and booking apps, and operations software for billing, inventory and CRM, built around how your business works.",
    headline: "The software your business is missing, built around how you work",
    intro:
      "Off-the-shelf tools don't always fit. When you need a website, an app or a system that matches your process, we design and build it end to end, and hand you the keys.",
    offerings: [
      {
        icon: "globe",
        title: "Business websites",
        description: "Fast, clear websites that explain what you do and turn visitors into enquiries, and are easy for you to update.",
      },
      {
        icon: "devices",
        title: "Ordering, booking and reservation apps",
        description: "Websites and mobile apps where customers can order, book appointments or reserve a table directly with you.",
      },
      {
        icon: "box",
        title: "Operations software",
        description: "Day-to-day systems for billing, inventory management and CRM, shaped around your products, process and team.",
      },
    ],
    list: {
      heading: "Every project includes",
      items: [
        "A fixed scope and price agreed before work starts",
        "Mobile-friendly design",
        "An admin panel so you can update content and data yourself",
        "Set-up of hosting, domain and app-store listings where needed",
        "Training for your team",
        "Full source code, accounts and documentation handed over to you",
      ],
    },
    note: {
      heading: "Proven technology",
      text: "We build with widely used, well-supported technology: Next.js and React for websites, Flutter for Android and iOS apps, and Java Spring Boot for back-end systems, hosted on Azure or your preferred cloud.",
    },
    relatedDemos: ["appointment-reminders", "whatsapp-ordering"],
    faqs: [
      {
        question: "Do you build apps for both Android and iOS?",
        answer: "Yes. We use Flutter to build one app for both platforms, which keeps build and maintenance costs down.",
      },
      {
        question: "Can you work with our existing website or system?",
        answer: "Yes. We can extend it, integrate with it or replace it step by step, whichever makes the most sense for you.",
      },
      {
        question: "Who hosts the software?",
        answer:
          "You choose. We can set everything up on your own cloud account so you stay in control, or recommend an option based on your needs and budget.",
      },
    ],
  },
};
