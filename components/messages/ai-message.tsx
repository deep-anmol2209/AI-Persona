import { PersonaAvatar } from "@/components/persona/persona-avatar";
import { MarkdownRenderer } from "@/components/chat/markdown-render";
import { MessageTimestamp } from "@/components/chat/message-timestamps";
import { CopyButton } from "@/components/chat/copy-button";
import { RegenerateButton } from "@/components/chat/regeration-button";
import { ThinkingLoader } from "@/components/chat/thinking-loader";
import { useChatStore } from "@/zustand/chat-store";
import type { ChatMessage } from "@/types/message";

export function AIMessage({
  message,
  isLast,
  onRegenerate,
}: {
  message: ChatMessage;
  isLast?: boolean;
  onRegenerate?: () => void;
}) {
  const { personas, selectedPersonaId } = useChatStore();
  const personaIdToFind = message.personaId || selectedPersonaId;
  const persona = personas.find(
    (p) => p.id?.toString() === personaIdToFind?.toString()
  );

  return (
    <div className="flex gap-3">
      {persona ? (
        <PersonaAvatar persona={persona} size="sm" className="mt-0.5" />
      ) : (
        <div className="mt-0.5 h-6 w-6 shrink-0 rounded-full bg-[var(--color-surface-elevated)]" />
      )}
      <div className="min-w-0 max-w-[85%] flex-1 space-y-1.5">
        <div className="rounded-[var(--radius-lg)] rounded-tl-sm border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5">
          {message.status === "pending" ? (
            <ThinkingLoader />
          ) : message.status === "error" ? (
            <p className="text-sm text-[var(--color-danger)]">
              {message.errorMessage ?? "Something went wrong."}
            </p>
          ) : (
            <MarkdownRenderer content={message.content} />
          )}
        </div>
        {message.status === "complete" && (
          <div className="flex items-center gap-1 pl-1">
            <MessageTimestamp iso={message.createdAt} />
            <CopyButton content={message.content} />
            {isLast && onRegenerate && <RegenerateButton onRegenerate={onRegenerate} />}
          </div>
        )}
      </div>
    </div>
  );
}