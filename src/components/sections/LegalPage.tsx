import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import type { LegalBlock, LegalDoc } from "@/content/types";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";

const TOKEN = /(\[TODO:[^\]]*\]|\[[^\]]+\]\([^)\s]+\))/g;
const LINK = /^\[([^\]]+)\]\(([^)\s]+)\)$/;

/** Renders plain text with [label](href) links and highlighted [TODO: ...] markers. */
function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(TOKEN).map((part, index) => {
        if (part.startsWith("[TODO:")) {
          return (
            <mark key={index} className="rounded bg-amber-100 px-1 text-amber-900">
              {part}
            </mark>
          );
        }
        const link = part.match(LINK);
        if (link) {
          return (
            <Link key={index} href={link[2]} className="font-medium text-brand-700 underline hover:text-brand-800">
              {link[1]}
            </Link>
          );
        }
        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}

function Block({ block }: { block: LegalBlock }): ReactNode {
  if (block.type === "p") {
    return (
      <p>
        <RichText text={block.text} />
      </p>
    );
  }
  const items = block.items.map((item) => (
    <li key={item}>
      <RichText text={item} />
    </li>
  ));
  return block.type === "ol" ? <ol className="list-decimal space-y-2 pl-6">{items}</ol> : <ul className="list-disc space-y-2 pl-6">{items}</ul>;
}

/** Shared layout for Privacy Policy, Terms and Data Deletion pages. */
export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <section aria-labelledby="page-title" className="border-b border-line bg-surface">
        <Container className="py-12 sm:py-14">
          <Breadcrumbs items={[{ label: doc.title, href: `/${doc.slug}` }]} />
          <h1 id="page-title" className="mt-6 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            {doc.title}
          </h1>
          <p className="mt-4 text-muted">
            Last updated: <RichText text={doc.lastUpdated} />
          </p>
        </Container>
      </section>

      <Container className="grid gap-12 py-12 lg:grid-cols-[16rem_1fr] lg:py-16">
        <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-sm font-semibold text-ink">On this page</p>
          <ol className="mt-3 space-y-2 border-l border-line text-sm">
            {doc.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="-ml-px block border-l border-transparent pl-4 text-muted hover:border-brand-500 hover:text-brand-700">
                  {section.heading.replace(/^\d+\.\s*/, "")}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="max-w-3xl">
          {!doc.reviewed && (
            <div role="note" className="mb-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              <strong>Draft, pending legal review.</strong> This document is a template and has not yet been reviewed by a lawyer. Items
              marked TODO still need to be completed.
            </div>
          )}
          <div className="space-y-4 text-lg leading-relaxed text-muted">
            {doc.intro.map((paragraph) => (
              <p key={paragraph}>
                <RichText text={paragraph} />
              </p>
            ))}
          </div>
          {doc.sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="mt-12 scroll-mt-24">
              <h2 id={`${section.id}-title`} className="font-display text-2xl font-bold text-ink">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4 leading-relaxed text-muted">
                {section.blocks.map((block, index) => (
                  <Block key={index} block={block} />
                ))}
              </div>
            </section>
          ))}
        </article>
      </Container>
    </>
  );
}
