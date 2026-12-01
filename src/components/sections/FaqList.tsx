import type { Faq } from "@/content/types";
import { JsonLd } from "@/components/seo/JsonLd";
import { ChevronDownIcon } from "@/components/ui/icons";

/** Accessible accordion using native <details> (no JS) + FAQPage structured data. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <div className="mx-auto mt-12 max-w-3xl divide-y divide-line rounded-2xl border border-line bg-white">
        {faqs.map((faq) => (
          <details key={faq.question} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 rounded font-semibold text-ink">
              <h3>{faq.question}</h3>
              <ChevronDownIcon className="mt-0.5 shrink-0 text-muted transition-transform group-open:rotate-180 motion-reduce:transition-none" />
            </summary>
            <p className="mt-3 text-muted">{faq.answer}</p>
          </details>
        ))}
      </div>
      <JsonLd data={jsonLd} />
    </>
  );
}
