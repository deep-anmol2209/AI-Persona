import { Check } from "lucide-react";
import { PersonaAvatar } from "@/components/persona/persona-avatar";
import { cn } from "@/utils/cn";
import type { Persona } from "@/types/persona";

export function PersonaSwitch({
  persona,
  selected,
  onSelect,
}: {
  persona: Persona;
  selected: boolean;
  onSelect: (personaId: string) => void;
}) {
  return (
    <button
      onClick={() => onSelect(persona.id)}
      className={cn(
        "flex w-full items-center gap-3 rounded-[var(--radius-md)] px-2.5 py-2 text-left transition-colors hover:bg-[var(--color-surface-hover)]",
        selected && "bg-[var(--color-surface-elevated)]"
      )}
      aria-pressed={selected}
    >
      <PersonaAvatar persona={persona} size="sm" />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-[var(--color-text-primary)]">
          {persona.name}
        </span>
        <span className="block truncate text-xs text-[var(--color-text-muted)]">{persona.tagline}</span>
      </span>
      {selected && <Check className="h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden />}
    </button>
  );
}