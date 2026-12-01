import { BookCallButton, WhatsAppButton } from "@/components/ui/CtaButtons";
import { Section, SectionHeading } from "@/components/ui/Section";

/** Closing call-to-action band, reusable on any page. */
export function CtaBand({ id = "get-started", title, intro }: { id?: string; title: string; intro: string }) {
  return (
    <Section id={id} tone="dark" className="relative overflow-hidden">
      <SectionHeading id={id} title={title} intro={intro} tone="dark" />
      <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
        <BookCallButton size="lg" variant="inverse" />
        <WhatsAppButton size="lg" />
      </div>
    </Section>
  );
}
