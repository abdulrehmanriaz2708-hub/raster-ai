import { OpenRouter } from "@openrouter/sdk";

export const openrouter = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

// The AI model used by the whole app. Change it in your .env file:
// OPENROUTER_MODEL=google/gemini-2.5-flash
export const AI_MODEL = process.env.OPENROUTER_MODEL || "google/gemini-2.5-flash";

// Some models wrap their answer in ```json ... ``` — this removes that wrapper
export function stripCodeFences(text: string) {
  return text
    .trim()
    .replace(/^```[a-zA-Z]*\s*/, "")
    .replace(/\s*```$/, "")
    .trim();
}
