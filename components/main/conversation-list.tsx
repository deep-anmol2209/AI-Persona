"use client";

import { useEffect, useState } from "react";
import { MessageSquare } from "lucide-react";
import { useRouter } from "next/navigation";
import { conversationService } from "@/services/conversation-service";
import { useChatStore } from "@/zustand/chat-store";
import { formatDayLabel } from "@/utils/form-date";
import { cn } from "@/utils/cn";
import type { ConversationSummary } from "@/types/conversation";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/chat/empty-state";
import { ROUTES } from "@/constants/route";

export function ConversationList() {
  const router = useRouter();
  const [conversations, setConversations] = useState<ConversationSummary[] | null>(null);
  const { conversationId } = useChatStore();

useEffect(() => {
  let cancelled = false;

  conversationService.list().then((items) => {
    console.log(items);

    if (!cancelled) {
      setConversations(items);
    }
  });

  return () => {
    cancelled = true;
  };
}, [conversationId]);

  if (conversations === null) {
    return (
      <div className="space-y-2 pt-1" aria-hidden>
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-full" />
        <Skeleton className="h-8 w-5/6" />
      </div>
    );
  }

  if (conversations.length === 0) {
    return (
      <EmptyState
        icon={MessageSquare}
        title="No chats yet"
        description="Start a new chat to see your history here."
        compact
      />
    );
  }

  return (
    <nav aria-label="Previous chats" className="space-y-4 pt-1">
      {Object.entries(groupByDay(conversations)).map(([label, items]) => (
        <div key={label}>
          <p className="px-2 pb-1 text-xs font-medium text-[var(--color-text-muted)]">{label}</p>
          <ul className="space-y-0.5">
            {items.map((conversation) => (
              <li key={conversation.id}>
                <button
                  onClick={() => router.push(`${ROUTES.chat}?c=${conversation.id}`)}
                  className={cn(
                    "w-full truncate rounded-[var(--radius-sm)] px-2 py-1.5 text-left text-sm text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-text-primary)]",
                    conversation.id === conversationId &&
                      "bg-[var(--color-surface-elevated)] text-[var(--color-text-primary)]"
                  )}
                >
                  {conversation.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function groupByDay(items: ConversationSummary[]): Record<string, ConversationSummary[]> {
  return items.reduce<Record<string, ConversationSummary[]>>((groups, item) => {
    const label = formatDayLabel(item.updatedAt);
    (groups[label] ??= []).push(item);
    return groups;
  }, {});
}