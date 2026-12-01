import type { Metadata } from "next";
import { processSteps } from "@/content/process";
import { servicesOverview } from "@/content/services";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHeader } from "@/components/sections/PageHeader";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ServiceLines } from "@/components/sections/ServiceLines";
import { Section, SectionHeading } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Process automation and end-to-end digital infrastructure: integrations, AI automations, websites, ordering and booking apps, billing, inventory and CRM.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader breadcrumbs={[{ label: "Services", href: "/services" }]} eyebrow="Services" title={servicesOverview.headline} intro={servicesOverview.intro} />

      <Section id="service-lines">
        <SectionHeading id="service-lines" eyebrow="What we do" title="Two ways we help" />
        <ServiceLines />
      </Section>

      <Section id="not-sure" tone="surface">
        <SectionHeading id="not-sure" title={servicesOverview.notSure.heading} intro={servicesOverview.notSure.text} />
        <ProcessSteps steps={processSteps} />
      </Section>

      <CtaBand title="Find your first automation" intro="Book a free 30-minute call or message us on WhatsApp." />
    </>
  );
}
