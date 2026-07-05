"use client";

import { useCallback } from "react";
import { useChatStore } from "@/zustand/chat-store";
import { chatService } from "@/services/chat-service";
import { conversationService } from "@/services/conversation-service";
import type { ChatMessage } from "@/types/message";

/**
 * Encapsulates the send-message flow so `ChatInput` and any future entry
 * point (e.g. a command palette) share one implementation: optimistic user
 * message -> service call -> assistant message, with loading/error wired
 * to the store automatically.
 */
export function useChat() {
  const {
    conversationId,
    selectedPersonaId,
    messages,
    loading,
    error,
    addMessage,
    updateMessage,
    setLoading,
    setError,
    setConversationId,
  } = useChatStore();

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim()) return;
      setError(null);

      let activeConversationId = conversationId;
      if (!activeConversationId) {
        const conversation = await conversationService.create({
          personaId: selectedPersonaId,
        });
        activeConversationId = conversation.id;
        setConversationId(activeConversationId);
      }

      const userMessage: ChatMessage = {
        id: crypto.randomUUID(),
        conversationId: activeConversationId,
        role: "user",
        content,
        status: "complete",
        createdAt: new Date().toISOString(),
      };
      addMessage(userMessage);

      const pendingId = crypto.randomUUID();
      addMessage({
        id: pendingId,
        conversationId: activeConversationId,
        role: "assistant",
        content: "",
        status: "pending",
        createdAt: new Date().toISOString(),
        personaId: selectedPersonaId,
      });

      setLoading(true);
      try {
        const reply = await chatService.sendMessage({
          conversationId: activeConversationId,
          personaId: selectedPersonaId,
          content,
        });
        updateMessage(pendingId, { ...reply, id: pendingId });
      } catch {
        updateMessage(pendingId, {
          status: "error",
          errorMessage: "Couldn't get a response. Please try again.",
        });
        setError("Couldn't get a response. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [conversationId, selectedPersonaId, addMessage, updateMessage, setLoading, setError, setConversationId]
  );

  return { messages, loading, error, sendMessage };
}