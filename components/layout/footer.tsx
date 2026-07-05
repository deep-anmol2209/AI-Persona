import { Container } from "@/components/layout/conainer";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)]/60 py-10">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-[var(--color-text-muted)] md:flex-row">
        <p>© {new Date().getFullYear()} Persona. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-[var(--color-text-secondary)]">Privacy</a>
          <a href="#" className="hover:text-[var(--color-text-secondary)]">Terms</a>
          <a href="#" className="hover:text-[var(--color-text-secondary)]">Contact</a>
        </div>
      </Container>
    </footer>
  );
}