import type { Metadata } from "next";
import type { ReactNode } from "react";
import { isTodo, site } from "@/config/site";
import { contactPage } from "@/content/contact";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { BookCallButton, WhatsAppButton } from "@/components/ui/CtaButtons";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";
import { mailtoHref, telHref } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: `Contact ${site.brandName}: book a free 30-minute call, message us on WhatsApp or send us a message about what you'd like to automate.`,
  path: "/contact",
});

function Todo({ label }: { label: string }) {
  return <span className="rounded bg-amber-100 px-1.5 py-0.5 text-xs font-medium text-amber-900">TODO: {label}</span>;
}

function Row({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">{icon}</span>
      <div>
        <p className="text-sm font-medium text-muted">{label}</p>
        <div className="mt-0.5 text-ink">{children}</div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const mail = mailtoHref();
  const tel = telHref();

  return (
    <>
      <PageHeader breadcrumbs={[{ label: "Contact", href: "/contact" }]} eyebrow="Contact" title={contactPage.headline} intro={contactPage.intro} ctas={false} />

      <section aria-label="Contact options" className="py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-5 lg:gap-14">
          <div className="lg:col-span-3">
            <h2 className="font-display text-2xl font-bold text-ink">{contactPage.formHeading}</h2>
            <div className="mt-6 rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
              <ContactForm />
            </div>
          </div>

          <aside className="lg:col-span-2">
            <h2 className="font-display text-2xl font-bold text-ink">{contactPage.directHeading}</h2>
            <div className="mt-6 space-y-3">
              <BookCallButton size="lg" className="w-full" />
              <WhatsAppButton size="lg" className="w-full" />
            </div>

            <div className="mt-8 space-y-5 rounded-2xl border border-line bg-surface p-6">
              <Row icon={<MailIcon />} label="Email">
                {mail ? (
                  <a href={mail} className="font-medium text-brand-700 hover:underline">
                    {site.email}
                  </a>
                ) : (
                  <Todo label="email" />
                )}
              </Row>
              <Row icon={<PhoneIcon />} label="Phone">
                {tel ? (
                  <a href={tel} className="font-medium text-brand-700 hover:underline">
                    {site.phone}
                  </a>
                ) : (
                  <Todo label="phone" />
                )}
              </Row>
              <Row icon={<MapPinIcon />} label="Registered address">
                {isTodo(site.address) ? <Todo label="registered address" /> : <address className="whitespace-pre-line not-italic">{site.address}</address>}
              </Row>
            </div>
            <p className="mt-4 text-sm text-muted">
              {site.brandName} is operated by {site.legalEntity}.{!isTodo(site.gstin) && ` GSTIN: ${site.gstin}.`}
            </p>
          </aside>
        </Container>
      </section>
    </>
  );
}
