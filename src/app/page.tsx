import { site } from "@/config/site";

// Temporary placeholder. The real home page is built in step 3.
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-6 py-24">
      <p className="text-sm font-semibold uppercase tracking-wide text-accent-700">
        Coming soon
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
        {site.brandName}
      </h1>
      <p className="mt-4 text-lg text-muted">
        We automate the repetitive work in your business and build the software
        you&apos;re missing, so your team spends time on customers, not
        copy-paste.
      </p>
    </main>
  );
}
