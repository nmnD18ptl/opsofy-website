import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

const tones = {
  white: "bg-white",
  surface: "bg-surface",
  dark: "bg-brand-950 text-white [&_:focus-visible]:outline-white",
} as const;

type SectionProps = {
  /** Used for the anchor and to label the section by its heading (`${id}-title`). */
  id: string;
  tone?: keyof typeof tones;
  className?: string;
  children: ReactNode;
};

export function Section({ id, tone = "white", className = "", children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-20 py-16 sm:py-24 ${tones[tone]} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

type HeadingProps = {
  /** Same id as the parent Section. */
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

export function SectionHeading({ id, eyebrow, title, intro, align = "center", tone = "light" }: HeadingProps) {
  const centered = align === "center";
  const dark = tone === "dark";
  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className={`text-sm font-semibold tracking-wide uppercase ${dark ? "text-accent-300" : "text-accent-700"}`}>{eyebrow}</p>
      )}
      <h2 id={`${id}-title`} className={`mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl ${dark ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {intro && <p className={`mt-4 text-lg ${dark ? "text-brand-100" : "text-muted"}`}>{intro}</p>}
    </div>
  );
}

/** Small "Demo" / "Sample build" label (required on demo content, CLAUDE.md §5). */
export function DemoBadge({ label = "Sample workflow" }: { label?: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
      {label}
    </span>
  );
}
