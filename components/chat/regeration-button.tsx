"use client";

import { RotateCw } from "lucide-react";

export function RegenerateButton({ onRegenerate }: { onRegenerate: () => void }) {
  return (
    <button
      onClick={onRegenerate}
      className="flex items-center gap-1.5 rounded-[var(--radius-sm)] p-1 text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text-primary)]"
      aria-label="Regenerate response"
    >
      <RotateCw className="h-3.5 w-3.5" />
    </button>
  );
}