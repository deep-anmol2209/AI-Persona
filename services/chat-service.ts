import { endpoints } from "@/lib/endpoints";
import type { ChatMessage } from "@/types/message";

/**
 * Service layer: the boundary components/hooks call through, so they never
 * import `lib/api` directly. Every function currently returns mock data
 * instead of awaiting `endpoints.*` — flip the commented line and remove
 * the mock once `/chat` exists on the backend.
 */
export const chatService = {
  async sendMessage(input: {
    conversationId: string;
    personaId: string;
    content: string;
  }): Promise<ChatMessage> {
    const { data } = await endpoints.sendChatMessage(input);
    return data.data;
  },
};