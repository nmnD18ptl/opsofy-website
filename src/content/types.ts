import type { IconName } from "@/components/ui/icons";

export type IconCard = {
  icon: IconName;
  title: string;
  description: string;
};

export type ServiceLine = {
  slug: "automation" | "digital-solutions";
  icon: IconName;
  name: string;
  summary: string;
  items: string[];
};

/**
 * One file per industry in /content/industries.
 * Step 5 extends this with the full industry-page content.
 */
export type Industry = {
  slug: string;
  icon: IconName;
  name: string;
  /** Who exactly, e.g. "SMEs, job shops and machine builders". */
  audience: string;
  /** One or two sentences for cards. */
  summary: string;
  /** 2–3 short examples of what we'd automate or build. */
  examples: string[];
};

export type ProcessStep = {
  icon: IconName;
  title: string;
  description: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type WorkflowStep = {
  icon: IconName;
  app: string;
  title: string;
  detail: string;
};
