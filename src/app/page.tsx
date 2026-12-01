import { site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { PrimaryCtas } from "@/components/ui/CtaButtons";
import { defaultDescription } from "@/lib/seo";

// Temporary placeholder. The real home page is built in step 3.
export default function Home() {
  return (
    <Container className="flex flex-1 flex-col justify-center py-24">
      <p className="text-sm font-semibold tracking-wide text-accent-700 uppercase">Coming soon</p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-5xl">{site.brandName}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{defaultDescription}</p>
      <PrimaryCtas className="mt-8" />
    </Container>
  );
}
