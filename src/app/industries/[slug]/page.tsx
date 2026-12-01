import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { demos } from "@/content/demos";
import { getIndustry, industries } from "@/content/industries";
import { Demo } from "@/components/demos/Demo";
import { CtaBand } from "@/components/sections/CtaBand";
import { DemoCards } from "@/components/sections/DemoCards";
import { IconCardGrid } from "@/components/sections/IconCardGrid";
import { PageHeader } from "@/components/sections/PageHeader";
import { TitledList } from "@/components/sections/TitledList";
import { NamedIcon } from "@/components/ui/icons";
import { Section, SectionHeading } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";

/** Every industry is prerendered at build time. Unknown slugs → 404. */
export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return pageMetadata({
    title: `Automation for ${industry.name}`,
    description: `${industry.summary} For ${industry.audience.toLowerCase()}.`,
    path: `/industries/${industry.slug}`,
  });
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const related = demos.filter((demo) => demo.industries.includes(industry.slug));
  const [featured, ...more] = related;

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Industries", href: "/industries" },
          { label: industry.name, href: `/industries/${industry.slug}` },
        ]}
        eyebrow={industry.name}
        title={industry.headline}
        intro={industry.intro}
        aside={
          <div className="hidden justify-center lg:flex" aria-hidden="true">
            <span className="flex h-40 w-40 items-center justify-center rounded-[2.5rem] bg-brand-600 text-white shadow-xl shadow-brand-900/10">
              <NamedIcon name={industry.icon} width={80} height={80} strokeWidth={1.5} />
            </span>
          </div>
        }
      />

      <Section id="challenges" tone="surface">
        <SectionHeading id="challenges" eyebrow="Sound familiar?" title={`Common challenges in ${industry.name.toLowerCase()}`} intro={`For ${industry.audience.toLowerCase()}.`} />
        <IconCardGrid items={industry.painPoints} />
      </Section>

      <Section id="automate">
        <SectionHeading id="automate" eyebrow="Process automation" title="What we can automate" />
        <TitledList items={industry.automations} />
      </Section>

      <Section id="build" tone="surface">
        <SectionHeading id="build" eyebrow="Digital solutions" title="What we can build" />
        <TitledList items={industry.builds} columns={3} />
        {industry.note && (
          <p className="mx-auto mt-10 max-w-3xl rounded-2xl border border-line bg-white p-5 text-sm text-muted">{industry.note}</p>
        )}
      </Section>

      {featured && (
        <Section id="demo">
          <SectionHeading id="demo" eyebrow="See it working" title="Watch an example run" intro="A scripted demo with sample data, showing the kind of workflow we build." />
          <div className="mt-12">
            <Demo demo={featured} />
          </div>
          {more.length > 0 && <DemoCards demos={more} />}
        </Section>
      )}

      <CtaBand title={`Let's talk about your ${industry.name.toLowerCase()} business`} intro="Book a free 30-minute call or message us on WhatsApp. We'll look at your workflow and suggest where to start." />
    </>
  );
}
