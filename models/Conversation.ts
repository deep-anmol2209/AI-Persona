import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IMessage {
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
}

export interface IConversation extends Document {
  title: string;
  persona: Types.ObjectId;
  messages: IMessage[];
  createdAt: Date;
  updatedAt: Date;
}

const MessageSchema = new Schema<IMessage>({
  role: { type: String, enum: ["user", "assistant", "system"], required: true },
  content: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
}, { _id: false });

const ConversationSchema = new Schema<IConversation>(
  {
    title: { type: String, required: true },
   persona: {
  type: Schema.Types.ObjectId,
  ref: "Persona",
  required: true,
},
    messages: { type: [MessageSchema], default: [] },
  },
  {
    timestamps: true,
  }
);

// Add compound index for sidebar "recent chats per persona" query performance
ConversationSchema.index({ persona: 1, updatedAt: -1 });

export const Conversation: Model<IConversation> =
  mongoose.models.Conversation ||
  mongoose.model<IConversation>("Conversation", ConversationSchema);
