import type { Metadata } from "next";
import { industries } from "@/content/industries";
import { CtaBand } from "@/components/sections/CtaBand";
import { IndustriesGrid } from "@/components/sections/IndustriesGrid";
import { PageHeader } from "@/components/sections/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Industries",
  description:
    "Automation and business software for manufacturing, hardware and building-material retail, service businesses, hospitality and healthcare admin.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Industries", href: "/industries" }]}
        eyebrow="Industries"
        title="Built for businesses that run on orders, bookings and stock"
        intro="Every industry has its own repetitive work. Here's where we see the biggest time savings, and what we can automate or build for each."
      />
      <Section id="industry-list">
        <SectionHeading id="industry-list" title="Industries we serve" />
        <IndustriesGrid industries={industries} />
      </Section>
      <CtaBand title="Let's look at your workflow" intro="Whatever your industry, if your team does repetitive work in software, we can probably help." />
    </>
  );
}
