import Link from "next/link";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/conainer";
import { ROUTES } from "@/constants/route";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)]/60 bg-[var(--color-bg)]/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href={ROUTES.home} className="flex items-center gap-2 font-display text-lg font-medium">
          <Sparkles className="h-4 w-4 text-[var(--color-accent)]" aria-hidden />
          Persona
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-[var(--color-text-secondary)] md:flex">
          <a href="#personas" className="hover:text-[var(--color-text-primary)]">Personas</a>
        </nav>
        <div className="flex items-center gap-3">
        
          <Button asChild size="sm">
            <Link href={ROUTES.chat}>Start chatting</Link>
          </Button>
        </div>
      </Container>
    </header>
  );
}