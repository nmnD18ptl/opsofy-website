import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { demos, getDemo } from "@/content/demos";
import { industries } from "@/content/industries";
import { Demo } from "@/components/demos/Demo";
import { CtaBand } from "@/components/sections/CtaBand";
import { DemoCards } from "@/components/sections/DemoCards";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";

/** Every demo is prerendered at build time. Unknown slugs → 404. */
export function generateStaticParams() {
  return demos.map((demo) => ({ slug: demo.slug }));
}

export async function generateMetadata({ params }: PageProps<"/demos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const demo = getDemo(slug);
  if (!demo) return {};
  return pageMetadata({
    title: `Demo: ${demo.title}`,
    description: `${demo.summary} Interactive step-by-step demo with sample data.`,
    path: `/demos/${demo.slug}`,
  });
}

export default async function DemoPage({ params }: PageProps<"/demos/[slug]">) {
  const { slug } = await params;
  const demo = getDemo(slug);
  if (!demo) notFound();

  const relatedIndustries = industries.filter((industry) => demo.industries.includes(industry.slug));
  const others = demos.filter((other) => other.slug !== demo.slug);

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Demos", href: "/demos" },
          { label: demo.title, href: `/demos/${demo.slug}` },
        ]}
        eyebrow="Demo · sample data"
        title={demo.title}
        intro={demo.summary}
        ctas={false}
      />

      <section aria-label="Interactive demo" className="bg-surface py-12 sm:py-16">
        <Container>
          <Demo demo={demo} />
          {relatedIndustries.length > 0 && (
            <p className="mt-6 text-center text-sm text-muted">
              Useful for:{" "}
              {relatedIndustries.map((industry, index) => (
                <span key={industry.slug}>
                  {index > 0 && ", "}
                  <Link href={`/industries/${industry.slug}`} className="font-medium text-brand-700 hover:underline">
                    {industry.name}
                  </Link>
                </span>
              ))}
            </p>
          )}
        </Container>
      </section>

      <Section id="more-demos">
        <SectionHeading id="more-demos" title="More demos" />
        <DemoCards demos={others} />
      </Section>

      <CtaBand title="Want this for your business?" intro="We'll adapt it to your tools and the way you work. Book a free 30-minute call or message us on WhatsApp." />
    </>
  );
}
