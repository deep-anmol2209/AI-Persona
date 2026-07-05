import { endpoints } from "@/lib/endpoints";
import type {
  Conversation,
  ConversationSummary,
  CreateConversationInput,
} from "@/types/conversation";

/**
 * Placeholder implementations backed by an in-memory array so the sidebar
 * and chat page are fully interactive during frontend development. Replace
 * each method body with the corresponding `endpoints.*` call — signatures
 * won't need to change.
 */
export const conversationService = {
  async list(): Promise<ConversationSummary[]> {
    const { data } = await endpoints.listConversations();
    return data.data;
  },

  async get(id: string): Promise<Conversation | undefined> {
    const { data } = await endpoints.getConversation(id);
    return data.data;
  },

  async create(input: CreateConversationInput): Promise<Conversation> {
    const { data } = await endpoints.createConversation(input);
    return data.data;
  },

  async remove(id: string): Promise<void> {
    await endpoints.deleteConversation(id);
  },
};