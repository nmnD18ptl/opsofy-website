import type { Metadata } from "next";
import { faqs } from "@/content/home";
import { howWeWorkPage, processSteps } from "@/content/process";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqList } from "@/components/sections/FaqList";
import { IconCardGrid } from "@/components/sections/IconCardGrid";
import { PageHeader } from "@/components/sections/PageHeader";
import { CheckIcon, NamedIcon } from "@/components/ui/icons";
import { Section, SectionHeading } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "How we work",
  description:
    "Our process from first call to launch: Discover, Design, Build, Launch, Support. Fixed scope, fixed price, early demos and code you own.",
  path: "/how-we-work",
});

const processFaqs = faqs.filter((faq) => /cost|long|own|after launch/i.test(faq.question));

export default function HowWeWorkPage() {
  return (
    <>
      <PageHeader breadcrumbs={[{ label: "How we work", href: "/how-we-work" }]} eyebrow="Our process" title={howWeWorkPage.headline} intro={howWeWorkPage.intro} />

      <Section id="steps">
        <SectionHeading id="steps" title="Discover → Design → Build → Launch → Support" />
        <ol className="mx-auto mt-12 max-w-4xl space-y-6">
          {processSteps.map((step, index) => (
            <li key={step.title} className="relative grid gap-5 rounded-2xl border border-line bg-white p-6 shadow-sm sm:grid-cols-[auto_1fr] sm:p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
                <NamedIcon name={step.icon} width={24} height={24} />
              </span>
              <div>
                <p className="text-sm font-semibold text-accent-700">Step {index + 1}</p>
                <h3 className="font-display text-2xl font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-muted">{step.description}</p>
                <ul className="mt-4 space-y-2">
                  {step.details.map((detail) => (
                    <li key={detail} className="flex gap-3 text-ink">
                      <CheckIcon width={18} height={18} className="mt-0.5 shrink-0 text-accent-700" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 rounded-lg bg-brand-50 px-4 py-3 text-sm text-brand-900">
                  <span className="font-semibold">You get:</span> {step.youGet}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="principles" tone="surface">
        <SectionHeading id="principles" title={howWeWorkPage.principles.heading} />
        <IconCardGrid items={howWeWorkPage.principles.items} />
      </Section>

      <Section id="faq">
        <SectionHeading id="faq" eyebrow="FAQ" title="Questions about working with us" />
        <FaqList faqs={processFaqs} />
      </Section>

      <CtaBand title="Start with a free 30-minute call" intro="Step one costs nothing. We'll understand how you work and tell you honestly where automation would help." />
    </>
  );
}
