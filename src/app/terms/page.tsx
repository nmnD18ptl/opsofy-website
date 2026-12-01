import type { Metadata } from "next";
import { terms } from "@/content/legal/terms";
import { LegalPage } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: terms.title,
  description: terms.metaDescription,
  path: "/terms",
});

export default function TermsPage() {
  return <LegalPage doc={terms} />;
}
