import { endpoints } from "@/lib/endpoints";
import type { Persona } from "@/types/persona";

/**
 * Currently resolves from the static seed list in `constants/personas.ts`.
 * Once `GET /personas` exists, replace the body with the commented call —
 * every consumer (persona switcher, selector modal, chat header) already
 * calls this service, not the constant, so the swap is one-line.
 */
export const personaService = {
  async listPersonas(): Promise<Persona[]> {
    const { data } = await endpoints.listPersonas();
    return data.data;
  },

  async getPersona(id: string): Promise<Persona | undefined> {
    const personas = await this.listPersonas();
    return personas.find((persona) => persona.id.toString() === id);
  },
};