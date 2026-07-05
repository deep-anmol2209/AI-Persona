import type { Persona } from "@/types/persona";

export function PersonaBadge({ persona }: { persona: Persona }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium"
      style={{
        borderColor: `${persona.accentColor}40`,
        color: persona.accentColor,
        backgroundColor: `${persona.accentColor}14`,
      }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: persona.accentColor }} />
      {persona.name}
    </span>
  );
}