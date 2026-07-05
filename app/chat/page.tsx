"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Menu, Send, Sparkles, Sun, Moon, Monitor, Check } from "lucide-react";
import { useChat } from "@/hooks/useChat";
import { useChatStore } from "@/zustand/chat-store";
import { personaService } from "@/services/persona-service";
import { conversationService } from "@/services/conversation-service";
import { Sidebar } from "@/components/main/sidebar";
import { MobileDrawer } from "@/components/main/mobile-drawer";
import { MessageBubble } from "@/components/messages/message-bubble";
import { SuggestedPrompts } from "@/components/messages/suggested-prompts";
import { TypingIndicator } from "@/components/chat/typing-indicator";
import { ScrollToBottom } from "@/components/messages/scroll-bottom";
import { useAutoResize } from "@/hooks/useAutoResize";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { PersonaAvatar } from "@/components/persona/persona-avatar";
import { ROUTES } from "@/constants/route";
import { useTheme } from "@/hooks/useTheme";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";

function ChatWorkspace() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramC = searchParams.get("c");
  const paramP = searchParams.get("p");

  const { messages, loading, sendMessage } = useChat();
  const {
    personas,
    setPersonas,
    conversationId,
    setConversationId,
    selectedPersonaId,
    setSelectedPersona,
    setMessages,
  } = useChatStore();
  const { theme, setTheme } = useTheme();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [input, setInput] = useState("");
  const [showScrollBottom, setShowScrollBottom] = useState(false);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useAutoResize(textareaRef, input, 150);

  // Fetch personas on mount
  useEffect(() => {
    personaService.listPersonas().then(setPersonas);
  }, [setPersonas]);

  // 1. Sync URL parameters to Zustand store (URL is the single source of truth)
  useEffect(() => {
    if (paramC) {
      if (paramC !== conversationId) {
        setConversationId(paramC);
      }
    } else if (paramP) {
      const exists = personas.some((p) => p.id?.toString() === paramP);
      if (exists) {
        setSelectedPersona(paramP);
        if (conversationId !== null) {
          setConversationId(null);
        }
      } else if (personas.length > 0) {
        // If the URL has an invalid persona parameter, redirect to the default or first valid one
        const defaultPersona = personas.find((p) => p.isDefault) || personas[0];
        router.replace(`${ROUTES.chat}?p=${defaultPersona.id}`);
      }
    } else {
      // Redirect to the default persona page if no parameters are present
      router.replace(`${ROUTES.chat}?p=${selectedPersonaId}`);
    }
  }, [paramC, paramP, conversationId, selectedPersonaId, personas, setConversationId, setSelectedPersona, router]);

  // 2. Fetch conversation messages when conversationId changes
  useEffect(() => {
    if (conversationId) {
      // Check if messages in memory already belong to this conversation to prevent wiping out optimistic messages
      const currentMessages = useChatStore.getState().messages;
      if (currentMessages.length > 0 && currentMessages[0].conversationId === conversationId) {
        return;
      }

      conversationService.get(conversationId)
        .then((conv) => {
          if (conv) {
            setMessages(conv.messages || []);
            setSelectedPersona(conv.personaId);
          } else {
            setConversationId(null);
            setMessages([]);
          }
        })
        .catch(() => {
          setConversationId(null);
          setMessages([]);
        });
    } else {
      setMessages([]);
    }
  }, [conversationId, setConversationId, setMessages, setSelectedPersona]);

  // 3. Scroll to bottom helpers
  const scrollToBottom = (behavior: ScrollBehavior = "smooth") => {
    bottomRef.current?.scrollIntoView({ behavior });
    setShowScrollBottom(false);
  };

  // Scroll to bottom on new messages
  useEffect(() => {
    if (messages.length > 0) {
      const container = scrollRef.current;
      if (container) {
        const isNearBottom =
          container.scrollHeight - container.scrollTop - container.clientHeight < 250;
        if (isNearBottom) {
          setTimeout(() => scrollToBottom("smooth"), 50);
        } else {
          setShowScrollBottom(true);
        }
      } else {
        setTimeout(() => scrollToBottom("auto"), 50);
      }
    }
  }, [messages.length, loading]);

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;
    const isAtBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight < 80;
    if (isAtBottom) {
      setShowScrollBottom(false);
    }
  };

  const handleSend = () => {
    if (!input.trim() || loading) return;
    sendMessage(input);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const activePersona = personas.find((p) => p.id?.toString() === selectedPersonaId);

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-[var(--color-bg)]">
      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Mobile Drawer */}
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      {/* Chat Area */}
      <div className="flex flex-1 flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-[var(--color-border)]/60 bg-[var(--color-surface)]/20 px-4 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDrawerOpen(true)}
              className="rounded-[var(--radius-sm)] p-1.5 text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text-primary)] md:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            {activePersona && (
              <div className="flex items-center gap-2.5">
                <PersonaAvatar persona={activePersona} size="sm" />
                <div>
                  <h2 className="text-sm font-semibold text-[var(--color-text-primary)] leading-tight">
                    {activePersona.name}
                  </h2>
                  <p className="text-[10px] text-[var(--color-text-muted)] font-medium uppercase tracking-wider leading-none">
                    {activePersona.tagline}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">
                  {theme === "light" && <Sun className="h-4 w-4" />}
                  {theme === "dark" && <Moon className="h-4 w-4" />}
                  {theme === "system" && <Monitor className="h-4 w-4" />}
                  <span className="sr-only">Toggle theme</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="border-[var(--color-border)] bg-[var(--color-surface)]">
                <DropdownMenuLabel>Choose Theme</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => setTheme("light")} className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Sun className="h-4 w-4 text-[var(--color-text-secondary)]" />
                    Light
                  </span>
                  {theme === "light" && <Check className="h-3.5 w-3.5 text-[var(--color-accent)]" />}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")} className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Moon className="h-4 w-4 text-[var(--color-text-secondary)]" />
                    Dark
                  </span>
                  {theme === "dark" && <Check className="h-3.5 w-3.5 text-[var(--color-accent)]" />}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")} className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Monitor className="h-4 w-4 text-[var(--color-text-secondary)]" />
                    System
                  </span>
                  {theme === "system" && <Check className="h-3.5 w-3.5 text-[var(--color-accent)]" />}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Messages list */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto px-4 py-6 md:px-6 space-y-6 relative"
        >
          {messages.length === 0 ? (
            <div className="mx-auto flex max-w-2xl flex-col items-center justify-center py-16 text-center">
              {activePersona && (
                <div className="flex flex-col items-center animate-[fadeIn_0.5s_ease-out]">
                  <PersonaAvatar persona={activePersona} size="lg" className="mb-4 shadow-md" />
                  <h1 className="text-2xl font-semibold tracking-tight text-[var(--color-text-primary)]">
                    Chat with {activePersona.name}
                  </h1>
                  <p className="mt-2 max-w-md text-sm text-[var(--color-text-secondary)] leading-relaxed">
                    {activePersona.description}
                  </p>

                  <div className="mt-10 w-full space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--color-text-muted)]">
                      Suggested Prompts
                    </p>
                    <SuggestedPrompts
                      examples={activePersona.examples || []}
                      onSelect={(prompt) => {
                        setInput(prompt);
                        sendMessage(prompt);
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-6">
              {messages.map((message, idx) => (
                <MessageBubble
                  key={message.id}
                  message={message}
                  isLast={idx === messages.length - 1}
                  onRegenerate={() => {
                    // Find the last user message and resend it
                    const userMessages = messages.filter((m) => m.role === "user");
                    if (userMessages.length > 0) {
                      const lastUserMsg = userMessages[userMessages.length - 1];
                      sendMessage(lastUserMsg.content);
                    }
                  }}
                />
              ))}

              {loading && messages[messages.length - 1]?.role === "user" && (
                <TypingIndicator />
              )}
              <div ref={bottomRef} className="h-2" />
            </div>
          )}

          {/* Float Scroll Button */}
          <ScrollToBottom visible={showScrollBottom} onClick={() => scrollToBottom("smooth")} />
        </div>

        {/* Input box */}
        <footer className="border-t border-[var(--color-border)]/60 bg-[var(--color-bg)] px-4 py-4 md:px-6">
          <div className="mx-auto max-w-3xl">
            <div className="relative flex items-end gap-2 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-2 transition-colors focus-within:border-[var(--color-border-strong)]">
              <Textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={activePersona ? `Message ${activePersona.name}...` : "Send a message..."}
                disabled={loading}
                className="max-h-40 min-h-[24px] pr-12 focus-visible:ring-0"
                rows={1}
              />
              <Button
                onClick={handleSend}
                disabled={!input.trim() || loading}
                size="icon"
                className="h-8 w-8 rounded-full bg-[var(--color-accent)] text-[var(--color-accent-foreground)] hover:bg-[var(--color-accent-hover)] transition-all shrink-0 flex items-center justify-center disabled:opacity-30"
                aria-label="Send message"
              >
                <Send className="h-3.5 w-3.5" />
              </Button>
            </div>
            <p className="mt-2 text-center text-[10px] text-[var(--color-text-muted)]">
              Persona can make mistakes. Check important information.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={
      <div className="flex h-dvh w-full items-center justify-center bg-[#0a0a0c] text-[#ededef]">
        <div className="flex flex-col items-center gap-3">
          <Sparkles className="h-8 w-8 text-[#e8a33d] animate-pulse" />
          <p className="text-sm font-medium tracking-wide">Loading workspace...</p>
        </div>
      </div>
    }>
      <ChatWorkspace />
    </Suspense>
  );
}
