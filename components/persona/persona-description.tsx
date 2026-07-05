import type { Persona } from "@/types/persona";

export function PersonaDescription({ persona }: { persona: Persona }) {
  return (
    <div className="space-y-2">
      <p className="text-sm text-[var(--color-text-secondary)]">{persona.description}</p>
      {persona.examples.length > 0 && (
        <ul className="flex flex-wrap gap-2 pt-1">
          {persona.examples.map((example) => (
            <li
              key={example.user}
              className="rounded-full border border-[var(--color-border)] px-2.5 py-1 text-xs text-[var(--color-text-muted)]"
            >
              {example.user}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}