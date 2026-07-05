export type ChatMessageRole = "user" | "assistant" | "system";
export type ChatMessageStatus = "pending" | "complete" | "error";

export interface ChatMessage {
  id: string;
  conversationId: string;
  role: ChatMessageRole;
  content: string;
  status: ChatMessageStatus;
  createdAt: string;
  personaId?: string;
  errorMessage?: string;
}
