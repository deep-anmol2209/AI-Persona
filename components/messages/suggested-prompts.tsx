import type { PersonaExample } from "@/types/persona";

export function SuggestedPrompts({
  examples,
  onSelect,
}: {
  examples: PersonaExample[];
  onSelect: (prompt: string) => void;
}) {
  if (examples.length === 0) return null;

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {examples.map((example) => (
        <button
          key={example.user}
          onClick={() => onSelect(example.user)}
          className="rounded-full border border-[var(--color-border)] px-3.5 py-1.5 text-sm text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]"
        >
          {example.user}
        </button>
      ))}
    </div>
  );
}