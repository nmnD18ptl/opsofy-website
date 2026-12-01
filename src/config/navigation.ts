export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Demos", href: "/demos" },
  { label: "How we work", href: "/how-we-work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Services",
    items: [
      { label: "All services", href: "/services" },
      { label: "Process automation", href: "/services/automation" },
      { label: "Digital solutions", href: "/services/digital-solutions" },
      { label: "Industries", href: "/industries" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "How we work", href: "/how-we-work" },
      { label: "Demos", href: "/demos" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Data Deletion", href: "/data-deletion" },
];
