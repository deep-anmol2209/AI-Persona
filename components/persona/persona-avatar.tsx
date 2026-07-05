import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Persona } from "@/types/persona";
import { cn } from "@/utils/cn";

const SIZE_CLASSES = { sm: "h-6 w-6 text-[10px]", md: "h-9 w-9 text-sm", lg: "h-14 w-14 text-lg" } as const;

/**
 * Each persona carries its own `accentColor`; this is the one component
 * where per-item color is intentional (see design tokens rationale in
 * `styles/globals.css`) — everywhere else stays neutral.
 */
export function PersonaAvatar({
  persona,
  size = "md",
  className,
}: {
  persona: Persona;
  size?: keyof typeof SIZE_CLASSES;
  className?: string;
}) {
  return ( 
    <Avatar
      className={cn(SIZE_CLASSES[size], "ring-2 ring-offset-2 ring-offset-[var(--color-surface)]", className)}
      style={{ ["--tw-ring-color" as string]: persona.accentColor }}
    >
      <AvatarImage src={persona.avatarUrl} alt={persona.name} />
      <AvatarFallback style={{ color: persona.accentColor, backgroundColor: `${persona.accentColor}20` }}>
        {persona.name.slice(0, 2).toUpperCase()}
      </AvatarFallback>
    </Avatar>
  );
}