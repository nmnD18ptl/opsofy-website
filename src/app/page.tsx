import type { Metadata } from "next";
import {
  demoIntro,
  demoSteps,
  faqs,
  finalCta,
  industriesIntro,
  problems,
  processIntro,
  servicesIntro,
  whyUs,
} from "@/content/home";
import { industries } from "@/content/industries";
import { processSteps } from "@/content/process";
import { CtaBand } from "@/components/sections/CtaBand";
import { DemoShowcase } from "@/components/sections/DemoShowcase";
import { FaqList } from "@/components/sections/FaqList";
import { Hero } from "@/components/sections/Hero";
import { IconCardGrid } from "@/components/sections/IconCardGrid";
import { IndustriesGrid } from "@/components/sections/IndustriesGrid";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ServiceLines } from "@/components/sections/ServiceLines";
import { Section, SectionHeading } from "@/components/ui/Section";
import { defaultDescription, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ description: defaultDescription, path: "/" });

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <Hero />

      {/* 2. Problems we solve */}
      <Section id="problems" tone="surface">
        <SectionHeading id="problems" eyebrow="The problem" title={problems.heading} intro={problems.intro} />
        <IconCardGrid items={problems.items} />
      </Section>

      {/* 3. Two service lines */}
      <Section id="services">
        <SectionHeading id="services" eyebrow="What we do" title={servicesIntro.heading} intro={servicesIntro.intro} />
        <ServiceLines />
      </Section>

      {/* 4. See an automation run */}
      <Section id="demo" tone="surface">
        <SectionHeading id="demo" eyebrow="How it works" title={demoIntro.heading} intro={demoIntro.intro} />
        <DemoShowcase steps={demoSteps} />
      </Section>

      {/* 5. Industries */}
      <Section id="industries">
        <SectionHeading id="industries" eyebrow="Who we help" title={industriesIntro.heading} intro={industriesIntro.intro} />
        <IndustriesGrid industries={industries} />
      </Section>

      {/* 6. How we work */}
      <Section id="how-we-work" tone="surface">
        <SectionHeading id="how-we-work" eyebrow="Our process" title={processIntro.heading} intro={processIntro.intro} />
        <ProcessSteps steps={processSteps} />
      </Section>

      {/* 7. Why us */}
      <Section id="why-us">
        <SectionHeading id="why-us" eyebrow="Why us" title={whyUs.heading} intro={whyUs.intro} />
        <IconCardGrid items={whyUs.items} columns={2} />
      </Section>

      {/* 8. FAQ */}
      <Section id="faq" tone="surface">
        <SectionHeading id="faq" eyebrow="FAQ" title="Frequently asked questions" />
        <FaqList faqs={faqs} />
      </Section>

      {/* 9. Final CTA (10. Footer is in the root layout) */}
      <CtaBand title={finalCta.heading} intro={finalCta.intro} />
    </>
  );
}
