import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { PrimaryCtas } from "@/components/ui/CtaButtons";

type Props = {
  breadcrumbs: Crumb[];
  eyebrow?: string;
  title: string;
  intro: string;
  /** Show the Book-a-call + WhatsApp buttons (default true). */
  ctas?: boolean;
  /** Optional content on the right (lg+) / below (mobile). */
  aside?: ReactNode;
};

/** Top section for inner pages: breadcrumbs, H1, intro and primary CTAs. */
export function PageHeader({ breadcrumbs, eyebrow, title, intro, ctas = true, aside }: Props) {
  return (
    <section aria-labelledby="page-title" className="border-b border-line bg-gradient-to-b from-brand-50 to-white">
      <Container className={`py-12 sm:py-16 ${aside ? "grid items-center gap-10 lg:grid-cols-2" : ""}`}>
        <div className="max-w-3xl">
          <Breadcrumbs items={breadcrumbs} />
          {eyebrow && <p className="mt-6 text-sm font-semibold tracking-wide text-accent-700 uppercase">{eyebrow}</p>}
          <h1 id="page-title" className={`${eyebrow ? "mt-2" : "mt-6"} font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl`}>
            {title}
          </h1>
          <p className="mt-5 text-lg text-muted sm:text-xl">{intro}</p>
          {ctas && <PrimaryCtas className="mt-8" />}
        </div>
        {aside}
      </Container>
    </section>
  );
}
