import type { IconCard, TeamMember } from "@/content/types";

export const aboutPage = {
  headline: "Engineers who build automation for growing businesses",
  intro:
    "We're a small, new team that helps businesses get rid of repetitive work and build the software they're missing.",
  story: {
    heading: "Who we are",
    // Facts only (CLAUDE.md §1, §5). Brand + legal entity are filled in from config on the page.
    paragraphs: [
      "Our founding team is four people. Our lead has around three years of experience building restaurant POS and business software: Java Spring Boot microservices, Angular and Flutter apps on Azure, WhatsApp Business API, delivery-platform integrations and CRM.",
      "Before software, a mechanical-engineering background taught us to look at a business as a process, with inputs, steps and bottlenecks. That's how we approach automation: understand the work first, then decide what software should do.",
      "We're new, and we're upfront about it: we don't have case studies to show yet. What we offer instead is direct access to the people building your system, fixed-scope pricing and code you own.",
    ],
  },
  values: {
    heading: "What we believe",
    items: [
      { icon: "search", title: "Understand the work first", description: "We learn how your business runs before suggesting any software." },
      { icon: "receipt", title: "Honest scoping", description: "Clear scope, fixed price, and a straight answer when something isn't worth automating." },
      { icon: "key", title: "You own everything", description: "Your code, your accounts, your data. You can take it to another team at any time." },
      { icon: "lifebuoy", title: "Privacy by design", description: "We only access the data a workflow needs and can work within your compliance requirements." },
    ] satisfies IconCard[],
  },
};

/**
 * TODO: add the real founders (name, role, short bio) once confirmed.
 * Never invent team members (CLAUDE.md §5). The team section is hidden while this is empty.
 */
export const team: TeamMember[] = [];
