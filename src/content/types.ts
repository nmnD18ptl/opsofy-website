import type { IconName } from "@/components/ui/icons";

export type IconCard = {
  icon: IconName;
  title: string;
  description: string;
};

export type ServiceSlug = "automation" | "digital-solutions";

export type ServiceLine = {
  slug: ServiceSlug;
  icon: IconName;
  name: string;
  summary: string;
  items: string[];
};

export type TitledText = { title: string; description: string };

/** Full content for /services/[slug]. */
export type ServicePage = {
  slug: ServiceSlug;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  offerings: IconCard[];
  /** Automation: before → after examples. */
  beforeAfter?: { before: string; after: string }[];
  /** Plain list section, e.g. "What we connect" or "Every project includes". */
  list: { heading: string; intro?: string; items: string[] };
  /** Optional short paragraph, e.g. technology used. */
  note?: { heading: string; text: string };
  relatedDemos: string[];
  faqs: Faq[];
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
  /* ---- Industry page ---- */
  headline: string;
  intro: string;
  painPoints: IconCard[];
  automations: TitledText[];
  builds: TitledText[];
  /** Optional scope / compliance note shown on the page. */
  note?: string;
};

export type ProcessStep = {
  icon: IconName;
  title: string;
  description: string;
  /** /how-we-work page detail. */
  details: string[];
  youGet: string;
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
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

/* ---------- Interactive demos (CLAUDE.md §9) ---------- */

export type DemoNode = {
  id: string;
  icon: IconName;
  label: string;
  /** Grid position: col 0..cols-1, row 0..rows-1. */
  col: number;
  row: number;
  /** Highlight the automation "brain" node. */
  kind?: "app" | "automation";
};

export type DemoEdge = {
  id: string;
  from: string;
  to: string;
};

export type DemoStep = {
  title: string;
  caption: string;
  /** Nodes / edges that light up during this step. */
  nodes: string[];
  edges: string[];
  /** Optional sample data shown for this step (message, invoice, ...). Clearly sample data. */
  payload?: { label: string; lines: string[] };
};

export type Demo = {
  slug: string;
  title: string;
  summary: string;
  /** Related industry slugs (content/industries). */
  industries: string[];
  cols: number;
  rows: number;
  nodes: DemoNode[];
  edges: DemoEdge[];
  steps: DemoStep[];
};

/* ---------- Legal pages ---------- */

/** Text may contain [label](href) links and [TODO: ...] markers (highlighted on the page). */
export type LegalBlock = { type: "p"; text: string } | { type: "ul"; items: string[] } | { type: "ol"; items: string[] };

export type LegalSection = { id: string; heading: string; blocks: LegalBlock[] };

export type LegalDoc = {
  slug: "privacy-policy" | "terms" | "data-deletion";
  title: string;
  metaDescription: string;
  /** Set to the publication date after legal review, e.g. "1 March 2027". */
  lastUpdated: string;
  /** false = page shows a "Draft, pending legal review" notice. Set to true only after a lawyer has reviewed it. */
  reviewed: boolean;
  intro: string[];
  sections: LegalSection[];
};
