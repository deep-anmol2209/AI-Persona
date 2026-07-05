import { Sparkles } from "lucide-react";
import { cn } from "@/utils/cn";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2 font-display text-lg font-medium", className)}>
      <Sparkles className="h-4 w-4 text-[var(--color-accent)]" aria-hidden />
      Persona
    </span>
  );
}