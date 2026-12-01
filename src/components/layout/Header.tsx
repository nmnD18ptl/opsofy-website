import { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { HeaderNav } from "@/components/layout/HeaderNav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Logo />
        {/* Suspense keeps the header prerenderable if a route ever has unknown dynamic params. */}
        <Suspense fallback={null}>
          <HeaderNav />
        </Suspense>
      </Container>
    </header>
  );
}
