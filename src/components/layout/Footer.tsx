import Link from "next/link";
import type { ReactNode } from "react";
import { analyticsEnabled } from "@/config/env";
import { footerNav, legalNav, type NavItem } from "@/config/navigation";
import { isTodo, site } from "@/config/site";
import { industries } from "@/content/industries";
import { CookieSettingsButton } from "@/components/layout/CookieSettingsButton";
import { Container } from "@/components/ui/Container";
import { PrimaryCtas } from "@/components/ui/CtaButtons";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";
import { defaultDescription } from "@/lib/seo";
import { mailtoHref, telHref } from "@/lib/links";

const year = new Date().getFullYear();

/** Shows a visible placeholder while a legal/contact value is still TODO in config. */
function Placeholder({ label }: { label: string }) {
  return <span className="rounded bg-amber-100 px-1.5 py-0.5 text-xs font-medium text-amber-900">TODO: {label}</span>;
}

function ContactRow({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 shrink-0 text-brand-700">{icon}</span>
      <span>{children}</span>
    </li>
  );
}

const socialLinks = [
  { label: "LinkedIn", href: site.social.linkedin },
  { label: "Instagram", href: site.social.instagram },
  { label: "Facebook", href: site.social.facebook },
].filter((link) => !isTodo(link.href));

/** Industries column is generated from content, so adding an industry updates the footer too. */
const navGroups: { title: string; items: NavItem[] }[] = [
  ...footerNav,
  {
    title: "Industries",
    items: industries.map((industry) => ({ label: industry.name, href: `/industries/${industry.slug}` })),
  },
];

export function Footer() {
  const mail = mailtoHref();
  const tel = telHref();

  return (
    <footer className="border-t border-line bg-surface text-sm text-muted">
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Logo />
          <p className="mt-4 max-w-sm leading-relaxed">{defaultDescription}</p>
          <PrimaryCtas size="md" className="mt-6" />
        </div>

        {navGroups.map((group) => (
          <nav key={group.title} aria-label={group.title} className="lg:col-span-2">
            <h2 className="font-semibold text-ink">{group.title}</h2>
            <ul className="mt-4 space-y-3">
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-brand-700 hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <address className="not-italic lg:col-span-3">
          <h2 className="font-semibold text-ink">Contact</h2>
          <ul className="mt-4 space-y-3">
            <ContactRow icon={<MailIcon />}>
              {mail ? <a href={mail} className="hover:text-brand-700 hover:underline">{site.email}</a> : <Placeholder label="email" />}
            </ContactRow>
            <ContactRow icon={<PhoneIcon />}>
              {tel ? <a href={tel} className="hover:text-brand-700 hover:underline">{site.phone}</a> : <Placeholder label="phone" />}
            </ContactRow>
            <ContactRow icon={<MapPinIcon />}>
              {isTodo(site.address) ? <Placeholder label="registered address" /> : <span className="whitespace-pre-line">{site.address}</span>}
            </ContactRow>
          </ul>
          {socialLinks.length > 0 && (
            <ul className="mt-5 flex gap-4">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-brand-700 hover:underline">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </address>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p>
              © {year} {site.brandName}. Operated by <span className="font-medium text-ink">{site.legalEntity}</span>.
            </p>
            {!isTodo(site.gstin) && <p>GSTIN: {site.gstin}</p>}
          </div>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {legalNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-brand-700 hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
              {analyticsEnabled && (
                <li>
                  <CookieSettingsButton />
                </li>
              )}
            </ul>
          </nav>
        </Container>
      </div>
    </footer>
  );
}
