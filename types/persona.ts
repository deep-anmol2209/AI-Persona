export interface PersonaExample {
  title: string;
  user: string
  assistant: string;
  context?: string;
  tags?: string[];
}

export interface Persona {
  id: string;
  name: string;
  tagline: string;
  description: string;
  avatarUrl: string;
  accentColor: string;
  category: string;
  isDefault?: boolean;
  examples: PersonaExample[];
  traits?: string[];
}

