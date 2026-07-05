import { PersonaAvatar } from "@/components/persona/persona-avatar";
import type { Persona } from "@/types/persona";

export function PersonaCard({ persona }: { persona: Persona }) {
  return (
    <div className="group rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-colors hover:border-[var(--color-border-strong)]">
      <div className="flex items-center gap-3">
        <PersonaAvatar persona={persona} size="lg" />
        <div>
          <p className="font-medium text-[var(--color-text-primary)]">{persona.name}</p>
          <p className="text-xs text-[var(--color-text-muted)]">{persona.tagline}</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
        {persona.description}
      </p>
    </div>
  );
}