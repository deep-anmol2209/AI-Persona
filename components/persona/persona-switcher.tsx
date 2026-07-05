"use client";

import { useState } from "react";
import { ChevronsUpDown } from "lucide-react";
import { PersonaAvatar } from "@/components/persona/persona-avatar";
import { PersonaSelectorModal } from "@/components/persona/persona-selector-modal";
import { useRouter } from "next/navigation";
import { useChatStore } from "@/zustand/chat-store";
import { ROUTES } from "@/constants/route";

export function PersonaSwitcher() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { personas, selectedPersonaId } = useChatStore();

  const active = personas.find((p) => p.id === selectedPersonaId);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex w-full items-center gap-2.5 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-2.5 py-2 text-left transition-colors hover:bg-[var(--color-surface-hover)]"
      >
        {active ? (
          <PersonaAvatar persona={active} size="sm" />
        ) : (
          <div className="h-6 w-6 rounded-full bg-[var(--color-surface-hover)]" />
        )}
        <span className="min-w-0 flex-1 truncate text-sm font-medium text-[var(--color-text-primary)]">
          {active?.name ?? "Choose a persona"}
        </span>
        <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 text-[var(--color-text-muted)]" aria-hidden />
      </button>

      <PersonaSelectorModal
        open={open}
        onOpenChange={setOpen}
        personas={personas}
        selectedPersonaId={selectedPersonaId}
        onSelect={(id) => {
          router.push(`${ROUTES.chat}?p=${id}`);
          setOpen(false);
        }}
      />
    </>
  );
}