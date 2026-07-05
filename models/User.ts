import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUserPreferences {
  theme: "dark" | "light" | "system";
  defaultPersonaId: mongoose.Types.ObjectId | null;
}

export interface IUser extends Document {
  name: string;
  email: string;
  preferences: IUserPreferences;
  createdAt: Date;
}

const UserPreferencesSchema = new Schema<IUserPreferences>({
  theme: { type: String, enum: ["dark", "light", "system"], default: "dark" },
  defaultPersonaId: { type: Schema.Types.ObjectId, ref: "Persona", default: null },
}, { _id: false });

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  preferences: {
    type: UserPreferencesSchema,
    default: () => ({ theme: "dark", defaultPersonaId: null }),
  },
  createdAt: { type: Date, default: Date.now },
});

export const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
