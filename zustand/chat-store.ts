import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { DEFAULT_PERSONA_ID } from "@/constants/persona";
import type { ChatMessage } from "@/types/message";
import type { Persona } from "@/types/persona";

interface ChatStoreState {
  personas: Persona[];
  selectedPersonaId: string;
  conversationId: string | null;
  messages: ChatMessage[];
  loading: boolean;
  error: string | null;

  setPersonas: (personas: Persona[]) => void;
  setSelectedPersona: (personaId: string) => void;
  setConversationId: (conversationId: string | null) => void;
  setMessages: (messages: ChatMessage[]) => void;
  addMessage: (message: ChatMessage) => void;
  updateMessage: (id: string, patch: Partial<ChatMessage>) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  resetConversation: () => void;
}

/**
 * The single Zustand store for chat UI state, matching the shape specified
 * in the brief (selectedPersona, conversationId, messages, loading, error)
 * plus the mutator actions components need. Theme lives in its own store
 * (`themeStore.ts`) since it's app-wide rather than chat-scoped.
 */
export const useChatStore = create<ChatStoreState>()(
  devtools(
    (set) => ({
      personas: [],
      selectedPersonaId: DEFAULT_PERSONA_ID,
      conversationId: null,
      messages: [],
      loading: false,
      error: null,

      setPersonas: (personas) => set({ personas }),
      setSelectedPersona: (personaId) => set({ selectedPersonaId: personaId }),
      setConversationId: (conversationId) => set({ conversationId }),
      setMessages: (messages) => set({ messages }),
      addMessage: (message) =>
        set((state) => ({ messages: [...state.messages, message] })),
      updateMessage: (id, patch) =>
        set((state) => ({
          messages: state.messages.map((m) => (m.id === id ? { ...m, ...patch } : m)),
        })),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
      resetConversation: () =>
        set({ conversationId: null, messages: [], error: null, loading: false }),
    }),
    { name: "chat-store" }
  )
);