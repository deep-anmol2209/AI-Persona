"use client";

import { Sparkles } from "lucide-react";
import { NewChatButton } from "@/components/main/newChatButton";
import { ConversationList } from "@/components/main/conversation-list";
import { PersonaSwitcher } from "@/components/persona/persona-switcher";

/**
 * Desktop-visible, collapsible-on-tablet sidebar. On mobile it's rendered
 * inside `MobileDrawer` instead (see `components/sidebar/MobileDrawer.tsx`),
 * so this component focuses purely on content, not its own show/hide chrome.
 */
export function Sidebar() {
  return (
    <aside className="flex h-full w-72 shrink-0 flex-col border-r border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="flex items-center gap-2 px-4 py-4">
        <Sparkles className="h-4 w-4 text-[var(--color-accent)]" aria-hidden />
        <span className="font-display text-base font-medium">Persona</span>
      </div>

      <div className="px-3">
        <NewChatButton />
      </div>

      <div className="mt-4 px-3">
        <PersonaSwitcher />
      </div>

      <div className="mt-2 flex-1 overflow-y-auto px-3 pb-3">
        <ConversationList />
      </div>
    </aside>
  );
}