import type { Metadata } from "next";
import { demos } from "@/content/demos";
import { CtaBand } from "@/components/sections/CtaBand";
import { DemoCards } from "@/components/sections/DemoCards";
import { PageHeader } from "@/components/sections/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Automation demos",
  description:
    "Interactive, step-by-step demos of common business automations: WhatsApp ordering, low-stock reordering, appointment reminders and lead follow-up.",
  path: "/demos",
});

export default function DemosPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Demos", href: "/demos" }]}
        eyebrow="Demos"
        title="See how automation works, step by step"
        intro="Each demo is a scripted example with sample data. Press Play to watch the data move between apps, or step through at your own pace. These are illustrations, not client projects."
      />
      <Section id="demo-gallery">
        <SectionHeading id="demo-gallery" title="Pick a demo" />
        <DemoCards demos={demos} />
      </Section>
      <CtaBand title="Want one of these for your business?" intro="Every business is a little different. Tell us how you work and we'll show you what's possible." />
    </>
  );
}
