import type { ChatMessage } from "@/types/message";

export interface ConversationSummary {
  id: string;
  title: string;
  personaId: string;
  lastMessagePreview: string;
  messageCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateConversationInput {
  title?: string;
  personaId: string;
}

export interface Conversation extends ConversationSummary {
  messages: ChatMessage[];
}
