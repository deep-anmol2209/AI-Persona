import { ThinkingLoader } from "@/components/chat/thinking-loader";

export function TypingIndicator() {
  return (
    <div className="flex items-center gap-3 px-1 py-2">
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-surface-elevated)] text-xs text-[var(--color-text-muted)]">
        AI
      </div>
      <ThinkingLoader />
    </div>
  );
}