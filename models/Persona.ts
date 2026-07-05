import mongoose, { Schema, Model, Types } from "mongoose";

export interface IPersonaExample {
  title: string;
  user: string
  assistant: string;
  context?: string;
  tags?: string[];
}

export interface IPersona {
  _id: Types.ObjectId;
  name: string;
  tagline: string;
  description: string;
  traits: string[];
  avatarUrl: string;
  accentColor: string;
  category: string;
  isDefault?: boolean;
  examples: IPersonaExample[];
}

const PersonaExampleSchema = new Schema<IPersonaExample>({
  title: { type: String, required: true },
  user: { type: String, required: true },
  context: { type: String },
  tags: { type: [String] },
  assistant: { type: String, required: true },
}, { _id: false });

const PersonaSchema = new Schema<IPersona>({
  name: { type: String, required: true },
  tagline: { type: String, required: true },
  description: { type: String, required: true },
  avatarUrl: { type: String, required: true },
  accentColor: { type: String, required: true },
  category: { type: String, required: true },
  traits: { type: [String], default: [] },
  isDefault: { type: Boolean, default: false },
  examples: { type: [PersonaExampleSchema], default: [] },
});

export const Persona: Model<IPersona> =
  mongoose.models.Persona || mongoose.model<IPersona>("Persona", PersonaSchema);
