import { AIMessage } from "@/components/messages/ai-message";
import { UserMessage } from "@/components/messages/user-message";
import type { ChatMessage } from "@/types/message";

export function MessageBubble({
  message,
  isLast,
  onRegenerate,
}: {
  message: ChatMessage;
  isLast?: boolean;
  onRegenerate?: () => void;
}) {
  if (message.role === "user") return <UserMessage message={message} />;
  return <AIMessage message={message} isLast={isLast} onRegenerate={onRegenerate} />;
}