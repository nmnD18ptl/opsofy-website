import type { Faq, IconCard, WorkflowStep } from "@/content/types";

export const hero = {
  eyebrow: "Process automation & business software",
  headline: "Automate the repetitive work. Build the software you're missing.",
  subheadline:
    "We automate the repetitive work in your business and build the software you're missing, so your team spends time on customers, not copy-paste.",
  // Each point must stay true (CLAUDE.md §5).
  points: ["Free 30-minute call", "Fixed-scope quotes", "You own the code"],
};

/** Hero illustration: a sample workflow (not a client result). */
export const heroWorkflow: WorkflowStep[] = [
  { icon: "chat", app: "WhatsApp", title: "New order received", detail: "3 items, delivery at 7 pm" },
  { icon: "fileText", app: "Billing", title: "Invoice created", detail: "Sent to the customer automatically" },
  { icon: "box", app: "Inventory", title: "Stock updated", detail: "Items deducted, nothing retyped" },
  { icon: "bell", app: "Owner", title: "Owner alerted", detail: "Low stock on 1 item, reorder drafted" },
];

export const problems: { heading: string; intro: string; items: IconCard[] } = {
  heading: "Sound familiar?",
  intro: "Most growing businesses lose hours every week to the same few problems.",
  items: [
    {
      icon: "keyboard",
      title: "Manual data entry",
      description: "The same order, invoice or customer details typed into three different places, with mistakes along the way.",
    },
    {
      icon: "inbox",
      title: "Missed orders and messages",
      description: "Orders and enquiries arrive on WhatsApp, phone and email, and some of them slip through the cracks.",
    },
    {
      icon: "puzzle",
      title: "Scattered tools",
      description: "Billing, stock, CRM and spreadsheets that don't talk to each other, so nobody has the full picture.",
    },
    {
      icon: "chart",
      title: "No clear reports",
      description: "You only find out how the week went when someone stays late to build a spreadsheet.",
    },
  ],
};

export const servicesIntro = {
  heading: "Two ways we help",
  intro: "Start with one automation or build the whole system. Either way, it's shaped around how you already work.",
};

export const demoIntro = {
  heading: "See an automation run",
  intro: "A WhatsApp order goes in. The invoice, stock update and owner alert happen on their own.",
};

/** Steps for the home-page demo. Replaced by the interactive demo player in step 4. */
export const demoSteps: WorkflowStep[] = [
  { icon: "chat", app: "WhatsApp", title: "Customer sends an order", detail: "The message is read and the items and quantities are picked out." },
  { icon: "fileText", app: "Billing", title: "Invoice is created", detail: "An invoice is generated and sent back to the customer on WhatsApp." },
  { icon: "box", app: "Inventory", title: "Stock is updated", detail: "Sold items are deducted from inventory, with no retyping." },
  { icon: "bell", app: "Owner", title: "Owner is alerted", detail: "If an item runs low, the owner gets a message with a draft purchase order." },
];

export const industriesIntro = {
  heading: "Industries we serve",
  intro: "We work with businesses where orders, bookings, stock and paperwork take up too much of the day.",
};

export const processIntro = {
  heading: "How we work",
  intro: "A simple, transparent process. You always know what's being built, what it costs and what comes next.",
};

/** Honest differentiators only (CLAUDE.md §8.7). */
export const whyUs: { heading: string; intro: string; items: IconCard[] } = {
  heading: "Why work with us",
  intro: "We're a new, small team, which means you work directly with the people building your system.",
  items: [
    {
      icon: "cog",
      title: "Engineers who understand operations",
      description:
        "Our lead combines a mechanical-engineering background with software, so we think about how work actually flows through your business, not just screens.",
    },
    {
      icon: "plug",
      title: "Real POS and integration experience",
      description:
        "Around three years building restaurant POS and business software: microservices, web and mobile apps, WhatsApp Business API, delivery-platform integrations and CRM.",
    },
    {
      icon: "receipt",
      title: "Fixed-scope pricing",
      description: "You get a clear scope and a fixed price before work starts. No open-ended hourly bills.",
    },
    {
      icon: "key",
      title: "You own the code",
      description: "The source code, accounts and data are yours. No lock-in: you can take it to another team at any time.",
    },
  ],
};

export const faqs: Faq[] = [
  {
    question: "Do we have to replace the software we already use?",
    answer:
      "Usually not. Where possible we automate inside the tools you already have and connect them together. We only build new software when something you need is missing.",
  },
  {
    question: "What kind of tasks can you automate?",
    answer:
      "Repetitive, rule-based work: copying data between apps, creating invoices or quotes, sending reminders and follow-ups, updating stock, collecting form or WhatsApp enquiries into a CRM, and producing regular reports. With AI we can also handle documents, draft replies and data entry, with a person reviewing important steps.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "It depends on the scope. After a free call we send a fixed-scope proposal with a fixed price, so you know the total before any work starts.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Small automations are much quicker than full software builds. We agree a timeline in the written proposal and show you working progress throughout.",
  },
  {
    question: "Who owns the code and data?",
    answer:
      "You do. We hand over the source code, accounts and documentation, and your data stays yours.",
  },
  {
    question: "Do you work with businesses outside India?",
    answer:
      "Yes. We work remotely with businesses in India and internationally, and schedule calls to suit your time zone.",
  },
  {
    question: "How do you handle our data and privacy?",
    answer:
      "We follow privacy-by-design practices: we only access the data a workflow needs, keep access limited and can work within your compliance requirements. Our Privacy Policy explains how we handle data on this website.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We stay available to fix issues, adjust workflows as your business changes and build the next automation when you're ready. Ongoing support is agreed in the proposal.",
  },
];

export const finalCta = {
  heading: "Let's find the first thing to automate",
  intro: "Book a free 30-minute call or message us on WhatsApp. We'll look at how you work today and suggest where to start, with no obligation.",
};
