import { apiClient } from "./axios";
import { API_PATHS } from "@/constants/api";
import type { ApiResponse } from "@/types/api";
import type { Conversation, ConversationSummary, CreateConversationInput } from "@/types/conversation";
import type { ChatMessage } from "@/types/message";
import type { Persona } from "@/types/persona";

/**
 * Thin, typed wrappers around each REST endpoint. These are the ONLY
 * functions that should call `apiClient` directly — everything else
 * (services, hooks, components) goes through this file, so swapping HTTP
 * clients later touches only one place.
 *
 * None of these are implemented against a real backend yet; each simply
 * shows the request/response contract the eventual API must satisfy.
 * See /docs/api-design.md for full endpoint documentation.
 */

export const endpoints = {
  listConversations: () =>
    apiClient.get<ApiResponse<ConversationSummary[]>>(API_PATHS.conversations),

  createConversation: (input: CreateConversationInput) =>
    apiClient.post<ApiResponse<Conversation>>(API_PATHS.conversations, input),

  getConversation: (id: string) =>
    apiClient.get<ApiResponse<Conversation>>(API_PATHS.conversation(id)),

  deleteConversation: (id: string) =>
    apiClient.delete<ApiResponse<{ id: string }>>(API_PATHS.conversation(id)),

  sendChatMessage: (payload: { conversationId: string; personaId: string; content: string }) =>
    apiClient.post<ApiResponse<ChatMessage>>(API_PATHS.chat, payload),

  listPersonas: () => apiClient.get<ApiResponse<Persona[]>>(API_PATHS.personas),
};