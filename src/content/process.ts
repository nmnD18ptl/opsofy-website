import type { IconCard, ProcessStep } from "@/content/types";

/** Discover → Design → Build → Launch → Support (CLAUDE.md §8). */
export const processSteps: ProcessStep[] = [
  {
    icon: "search",
    title: "Discover",
    description:
      "A free 30-minute call to understand how your business runs today and where time is being lost.",
    details: [
      "We ask how work flows today: who does what, in which tools, and where it gets stuck",
      "We look for the repetitive tasks that cost the most time or cause the most mistakes",
      "If automation or software isn't the right answer, we'll tell you",
    ],
    youGet: "A clear view of what's worth automating or building first.",
  },
  {
    icon: "pen",
    title: "Design",
    description:
      "We map the workflow, agree what will be automated or built, and send a fixed-scope proposal with a clear price.",
    details: [
      "We map the current process and the improved one, step by step",
      "We agree exactly what's in scope, and what isn't",
      "You get a written proposal with a fixed price and timeline",
    ],
    youGet: "A fixed-scope proposal, so you know the cost before anything is built.",
  },
  {
    icon: "code",
    title: "Build",
    description:
      "We build in small steps and show you working software early, so you can give feedback as we go.",
    details: [
      "Work is split into small milestones you can see and test",
      "Regular progress updates and demos, with no long silences",
      "Changes are discussed openly; anything outside scope is agreed before we do it",
    ],
    youGet: "Working software early, shaped by your feedback.",
  },
  {
    icon: "rocket",
    title: "Launch",
    description:
      "We test with your real data, set everything up, train your team and hand over the code and accounts.",
    details: [
      "Testing with real data and real scenarios before go-live",
      "Set-up in your accounts (cloud, WhatsApp, app stores) so you stay in control",
      "Training and simple documentation for your team",
    ],
    youGet: "A live system your team knows how to use, with the code and accounts in your name.",
  },
  {
    icon: "lifebuoy",
    title: "Support",
    description:
      "After launch we fix issues, make adjustments as your business changes and add the next automation when you're ready.",
    details: [
      "Bug fixes and adjustments after go-live",
      "Monitoring and error alerts for automations",
      "Optional ongoing support, agreed in the proposal",
    ],
    youGet: "Someone to call when something needs to change.",
  },
];

export const howWeWorkPage = {
  headline: "A simple process with no surprises",
  intro:
    "You always know what's being built, what it costs and what happens next. Here's how a project runs from the first call to after launch.",
  principles: {
    heading: "How we work with you",
    items: [
      { icon: "receipt", title: "Fixed scope, fixed price", description: "Agreed in writing before work starts. No open-ended hourly billing." },
      { icon: "code", title: "Small steps, early demos", description: "You see working software early and often, not just at the end." },
      { icon: "key", title: "You own everything", description: "Code, accounts and data are in your name. No lock-in." },
      { icon: "users", title: "Direct contact", description: "You talk to the people building your system, not a middleman." },
    ] satisfies IconCard[],
  },
};
