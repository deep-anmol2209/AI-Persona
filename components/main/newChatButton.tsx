"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useChatStore } from "@/zustand/chat-store";
import { ROUTES } from "@/constants/route";

export function NewChatButton() {
  const router = useRouter();
  const selectedPersonaId = useChatStore((state) => state.selectedPersonaId);

  return (
    <Button
      variant="secondary"
      size="sm"
      className="w-full justify-start gap-2"
      onClick={() => router.push(`${ROUTES.chat}?p=${selectedPersonaId}`)}
    >
      <Plus className="h-4 w-4" aria-hidden />
      New chat
    </Button>
  );
}