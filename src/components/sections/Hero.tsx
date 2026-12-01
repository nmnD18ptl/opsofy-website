import { hero, heroWorkflow } from "@/content/home";
import { HeroWorkflow } from "@/components/sections/HeroWorkflow";
import { Container } from "@/components/ui/Container";
import { PrimaryCtas } from "@/components/ui/CtaButtons";
import { CheckIcon } from "@/components/ui/icons";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
      {/* Decorative background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,var(--color-brand-100)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-brand-100)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)] opacity-60"
      />
      <Container className="relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-sm font-semibold tracking-wide text-accent-700 uppercase">{hero.eyebrow}</p>
          <h1 id="hero-title" className="mt-3 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">{hero.subheadline}</p>
          <PrimaryCtas className="mt-8" />
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {hero.points.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <CheckIcon width={16} height={16} className="text-accent-700" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <HeroWorkflow steps={heroWorkflow} />
      </Container>
    </section>
  );
}
