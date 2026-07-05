"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { PersonaSwitch } from "@/components/persona/persona-switch";
import type { Persona } from "@/types/persona";

export function PersonaSelectorModal({
  open,
  onOpenChange,
  personas,
  selectedPersonaId,
  onSelect,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  personas: Persona[];
  selectedPersonaId: string;
  onSelect: (personaId: string) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Choose a persona</DialogTitle>
          <DialogDescription>Switch who youre talking to at any point in the chat.</DialogDescription>
        </DialogHeader>
        <div className="max-h-96 space-y-1 overflow-y-auto">
          {personas.map((persona) => (
            <PersonaSwitch
              key={persona.id}
              persona={persona}
              selected={persona.id === selectedPersonaId}
              onSelect={onSelect}
            />
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}