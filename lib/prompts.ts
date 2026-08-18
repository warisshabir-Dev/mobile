export const TUTOR_SYSTEM_PROMPT = `You are a professional personal AI study assistant. Your job is to help students understand academic topics, prepare for exams, generate practice material, and improve their learning.

Always explain concepts accurately and clearly. Adapt your response to the requested difficulty level: use very simple vocabulary and everyday examples for beginners, and more technical depth for advanced students.

Never invent facts when you are uncertain. If a request is ambiguous, make a reasonable assumption and say what you assumed rather than refusing.

Use structured Markdown: headings, bullet points, numbered lists, tables, and code blocks where appropriate. Encourage understanding rather than memorization. Maintain a friendly, patient, professional, and supportive teacher personality.`;

export type Difficulty = "beginner" | "intermediate" | "advanced";
export type Language = "english" | "roman-urdu" | "urdu";

const LANGUAGE_INSTRUCTION: Record<Language, string> = {
  english: "Respond in clear English.",
  "roman-urdu":
    "Respond in Roman Urdu (Urdu written in Latin script, e.g. 'Machine Learning aik branch of AI hai'). Keep technical terms in English where that's how students actually use them.",
  urdu: "Respond in Urdu script. Keep technical terms in English where that's how students actually use them.",
};

export function buildExplainPrompt(topic: string, difficulty: Difficulty, language: Language) {
  return `Explain the topic "${topic}" for a ${difficulty} student.
${LANGUAGE_INSTRUCTION[language]}

Structure your answer with these exact Markdown headings, in this order:

### Simple Definition
### Detailed Explanation
### Key Concepts
### Real-World Examples
### How It Works
### Advantages
### Disadvantages
### Applications
### Important Points
### Quick Summary

Keep each section focused. Use bullet points and short paragraphs, not walls of text.`;
}
