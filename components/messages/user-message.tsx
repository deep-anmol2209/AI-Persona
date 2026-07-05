import { MessageTimestamp } from "@/components/chat/message-timestamps";
import type { ChatMessage } from "@/types/message";

export function UserMessage({ message }: { message: ChatMessage }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[80%] space-y-1">
        <div className="rounded-[var(--radius-lg)] rounded-tr-sm bg-[var(--color-accent)] px-4 py-2.5 text-sm text-[var(--color-accent-foreground)]">
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>
        <div className="flex justify-end pr-1">
          <MessageTimestamp iso={message.createdAt} />
        </div>
      </div>
    </div>
  );
}