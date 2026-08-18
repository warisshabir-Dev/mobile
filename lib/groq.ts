import Groq from "groq-sdk";

let client: Groq | null = null;

/**
 * Lazily creates a single shared Groq client using the server-only
 * GROQ_API_KEY env var. Never import this file from a "use client" component.
 */
export function getGroqClient(): Groq {
  if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is not set. Add it to your .env.local file.");
  }
  if (!client) {
    client = new Groq({ apiKey: process.env.GROQ_API_KEY });
  }
  return client;
}

// Fast, capable general-purpose model on Groq's free tier.
// Swap this in one place if Groq deprecates it or you want a bigger model.
export const STUDY_MODEL = "llama-3.3-70b-versatile";
