import mongoose, { Schema } from "mongoose";

// ---------- users collection ----------
const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  credits: { type: Number, default: 20 },
});

// ---------- projects collection ----------
const projectSchema = new Schema(
  {
    projectId: { type: String, required: true, unique: true },
    projectName: String,
    theme: String,
    userInput: String,
    device: String,
    config: Schema.Types.Mixed,
    projectVisualDescription: String,
    userId: { type: String, required: true }, // the owner's email
    screenshot: String,
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

// ---------- screenconfigs collection ----------
const screenConfigSchema = new Schema({
  projectId: { type: String, required: true },
  screenId: String,
  screenName: String,
  purpose: String,
  screenDescription: String,
  code: String,
});

// "models.X ||" stops Next.js from re-creating a model on hot reload
export const User: mongoose.Model<any> =
  mongoose.models.User || mongoose.model("User", userSchema);

export const Project: mongoose.Model<any> =
  mongoose.models.Project || mongoose.model("Project", projectSchema);

export const ScreenConfig: mongoose.Model<any> =
  mongoose.models.ScreenConfig ||
  mongoose.model("ScreenConfig", screenConfigSchema);
