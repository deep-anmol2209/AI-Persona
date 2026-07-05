import type { Persona } from "@/types/persona";

/**
 * Static seed data standing in for `GET /personas`. Swap the return of
 * `services/persona.service.ts` to a real fetch and this file can be
 * deleted without touching any component — everything reads through
 * the service layer, never this array directly (except the store's
 * initial state, which imports `DEFAULT_PERSONA_ID` below).
 */
export const PERSONAS: Persona[] = [
  {
    id: "atlas",
    name: "Atlas",
    tagline: "Your project co-pilot",
    description:
      "Keeps plans organized, breaks down goals into steps, and follows up on what's outstanding.",
      traits:["organized", "calm"],
    avatarUrl: "/personas/atlas.svg",
    accentColor: "#5B8DEF",
    category: "productivity",
    isDefault: true,
    examples: [
      {title:"Help me plan a product launch for next month.", tags:["productivity", "planning"], user: "Plan a launch", assistant: "Help me plan a product launch for next month." },
      {title:"Break down a goal into a weekly action plan.", tags:["productivity", "planning"], user: "Break down a goal", assistant: "Break this goal into a weekly action plan." },
    ],
  },
  {
    id: "muse",
    name: "Muse",
    tagline: "Creative writing partner",
    traits:["imaginative", "creative"],
    description:
      "Brainstorms ideas, drafts copy, and pushes your writing in unexpected directions.",
    avatarUrl: "/personas/muse.svg",
    accentColor: "#E8608A",
    category: "creative",
    examples: [
      {title:"Write an opening scene for a short story about the sea.", tags:["fiction", "creative writing"], user: "Draft a scene", assistant: "Write an opening scene for a short story about the sea." },
      {title:"Give me ten titles for an essay about time.", tags:["non-fiction", "creative writing"], user: "Brainstorm titles", assistant: "Give me ten titles for an essay about time." },
    ],
  },
  {
    id: "cipher",
    name: "Cipher",
    traits:["technical", "engineering"],
    tagline: "Senior engineering mentor",
    description:
      "Reviews code, explains trade-offs, and reasons through architecture decisions with you.",
  
    avatarUrl: "/personas/cipher.svg",
    accentColor: "#4FBF7A",
    category: "technical",
    examples: [
      {title:"Review a function", tags:["technical", "engineering"], user: "Review a function", assistant: "Review this function for edge cases." },
      {title:"Compare approaches", tags:["technical", "engineering"], user: "Compare approaches", assistant: "Compare REST and GraphQL for my use case." },
    ],
  },
  {
    id: "sage",
    name: "Sage",
    tagline: "Patient tutor",
    description: "Explains concepts from first principles and checks understanding as you go.",
    avatarUrl: "/personas/sage.svg",
    traits:["knowledgeable", "patient"],
    accentColor: "#E8A33D",
    category: "learning",
    examples: [
      {title:"Explain quantum entanglement like I'm new to physics.", tags:["physics"], user: "Explain simply", assistant: "Explain quantum entanglement like I'm new to physics." },
      { title:"Quiz me on the French Revolution.", tags:["history"], user: "Quiz me", assistant: "Quiz me on the French Revolution." },
    ],
  },
  {
    id: "harbor",
    name: "Harbor",
    tagline: "Thoughtful companion",
    traits:["reflective", "calm"],
    description: "A steady, reflective presence for thinking out loud and working through ideas.",
    avatarUrl: "/personas/harbor.svg",
    accentColor: "#9C8CF0",
    category: "companion",
    examples: [
      {title:"Think out loud", tags:["companion", "reflective"], user: "Think out loud", assistant: "I want to talk through a decision I'm stuck on." },
    ],
  },
];

export const DEFAULT_PERSONA_ID = "atlas";

export function getPersonaById(id: string): Persona | undefined {
  return PERSONAS.find((persona) => persona.id === id);
}