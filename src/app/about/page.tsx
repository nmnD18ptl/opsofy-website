import type { Metadata } from "next";
import { aboutPage, team } from "@/content/about";
import { site } from "@/config/site";
import { CtaBand } from "@/components/sections/CtaBand";
import { IconCardGrid } from "@/components/sections/IconCardGrid";
import { PageHeader } from "@/components/sections/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About us",
  description: `${site.brandName} is a small team of engineers building automation and business software, operated by ${site.legalEntity}.`,
  path: "/about",
});

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function AboutPage() {
  return (
    <>
      <PageHeader breadcrumbs={[{ label: "About", href: "/about" }]} eyebrow="About us" title={aboutPage.headline} intro={aboutPage.intro} />

      <Section id="story">
        <div className="mx-auto max-w-3xl">
          <SectionHeading id="story" title={aboutPage.story.heading} align="left" />
          <div className="mt-6 space-y-5 text-lg text-muted">
            <p>
              {site.brandName} is operated by {site.legalEntity}, a business registered in India. We work with businesses in India and
              internationally.
            </p>
            {aboutPage.story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section id="values" tone="surface">
        <SectionHeading id="values" title={aboutPage.values.heading} />
        <IconCardGrid items={aboutPage.values.items} />
      </Section>

      {team.length > 0 && (
        <Section id="team">
          <SectionHeading id="team" title="The team" />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <li key={member.name} className="rounded-2xl border border-line bg-white p-6 text-center shadow-sm">
                <span aria-hidden="true" className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 font-display text-xl font-bold text-brand-800">
                  {initials(member.name)}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{member.name}</h3>
                <p className="text-sm font-medium text-accent-700">{member.role}</p>
                <p className="mt-3 text-sm text-muted">{member.bio}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <CtaBand title="Let's get to know your business" intro="Book a free 30-minute call or message us on WhatsApp." />
    </>
  );
}
