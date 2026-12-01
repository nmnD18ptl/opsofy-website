import type { ProcessStep } from "@/content/types";

/** Discover → Design → Build → Launch → Support (CLAUDE.md §8). */
export const processSteps: ProcessStep[] = [
  {
    icon: "search",
    title: "Discover",
    description:
      "A free 30-minute call to understand how your business runs today and where time is being lost.",
  },
  {
    icon: "pen",
    title: "Design",
    description:
      "We map the workflow, agree what will be automated or built, and send a fixed-scope proposal with a clear price.",
  },
  {
    icon: "code",
    title: "Build",
    description:
      "We build in small steps and show you working software early, so you can give feedback as we go.",
  },
  {
    icon: "rocket",
    title: "Launch",
    description:
      "We test with your real data, set everything up, train your team and hand over the code and accounts.",
  },
  {
    icon: "lifebuoy",
    title: "Support",
    description:
      "After launch we fix issues, make adjustments as your business changes and add the next automation when you're ready.",
  },
];
