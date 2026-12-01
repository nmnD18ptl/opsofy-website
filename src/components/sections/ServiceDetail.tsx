import type { ServicePage } from "@/content/types";
import { demos } from "@/content/demos";
import { serviceLines } from "@/content/services";
import { CtaBand } from "@/components/sections/CtaBand";
import { DemoCards } from "@/components/sections/DemoCards";
import { FaqList } from "@/components/sections/FaqList";
import { IconCardGrid } from "@/components/sections/IconCardGrid";
import { PageHeader } from "@/components/sections/PageHeader";
import { CheckList } from "@/components/sections/TitledList";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Section, SectionHeading } from "@/components/ui/Section";

/** Shared layout for /services/automation and /services/digital-solutions. */
export function ServiceDetail({ page }: { page: ServicePage }) {
  const line = serviceLines.find((item) => item.slug === page.slug);
  const related = demos.filter((demo) => page.relatedDemos.includes(demo.slug));
  const name = line?.name ?? page.metaTitle;

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: name, href: `/services/${page.slug}` },
        ]}
        eyebrow={name}
        title={page.headline}
        intro={page.intro}
      />

      <Section id="offerings">
        <SectionHeading id="offerings" eyebrow="What we do" title={`${name}: what's included`} />
        <IconCardGrid items={page.offerings} columns={page.offerings.length === 4 ? 4 : 2} />
      </Section>

      {page.beforeAfter && (
        <Section id="before-after" tone="surface">
          <SectionHeading id="before-after" eyebrow="Before → after" title="What changes for your team" />
          <ul className="mx-auto mt-12 max-w-4xl space-y-4">
            {page.beforeAfter.map((row) => (
              <li key={row.before} className="grid items-center gap-3 rounded-2xl border border-line bg-white p-5 shadow-sm sm:grid-cols-[1fr_auto_1fr] sm:gap-6">
                <p className="text-muted">
                  <span className="sr-only">Before: </span>
                  {row.before}
                </p>
                <ArrowRightIcon className="hidden text-accent-700 sm:block" width={22} height={22} />
                <p className="font-semibold text-ink">
                  <span className="sr-only">After: </span>
                  {row.after}
                </p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="list" tone={page.beforeAfter ? "white" : "surface"}>
        <SectionHeading id="list" title={page.list.heading} intro={page.list.intro} />
        <CheckList items={page.list.items} className="mx-auto mt-10 max-w-3xl" />
        {page.note && (
          <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-line bg-surface p-6">
            <h3 className="font-display text-lg font-semibold text-ink">{page.note.heading}</h3>
            <p className="mt-2 text-muted">{page.note.text}</p>
          </div>
        )}
      </Section>

      {related.length > 0 && (
        <Section id="demos" tone={page.beforeAfter ? "surface" : "white"}>
          <SectionHeading id="demos" eyebrow="See it working" title="Related demos" intro="Scripted examples with sample data, showing how this kind of work runs step by step." />
          <DemoCards demos={related} />
        </Section>
      )}

      <Section id="faq">
        <SectionHeading id="faq" eyebrow="FAQ" title="Common questions" />
        <FaqList faqs={page.faqs} />
      </Section>

      <CtaBand title="Tell us what's slowing your team down" intro="Book a free 30-minute call or message us on WhatsApp. We'll suggest where to start." />
    </>
  );
}
