import { NextRequest, NextResponse } from "next/server";
import { getGroqClient, STUDY_MODEL } from "@/lib/groq";
import { TUTOR_SYSTEM_PROMPT, buildExplainPrompt, Difficulty, Language } from "@/lib/prompts";

export const runtime = "nodejs";

const VALID_DIFFICULTIES: Difficulty[] = ["beginner", "intermediate", "advanced"];
const VALID_LANGUAGES: Language[] = ["english", "roman-urdu", "urdu"];

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }

  const { topic, difficulty, language } = (body ?? {}) as {
    topic?: string;
    difficulty?: string;
    language?: string;
  };

  if (!topic || typeof topic !== "string" || !topic.trim()) {
    return NextResponse.json({ error: "Please provide a topic to explain." }, { status: 400 });
  }
  if (topic.length > 200) {
    return NextResponse.json({ error: "Topic is too long (max 200 characters)." }, { status: 400 });
  }

  const safeDifficulty = VALID_DIFFICULTIES.includes(difficulty as Difficulty)
    ? (difficulty as Difficulty)
    : "beginner";
  const safeLanguage = VALID_LANGUAGES.includes(language as Language)
    ? (language as Language)
    : "english";

  try {
    const groq = getGroqClient();

    const completion = await groq.chat.completions.create({
      model: STUDY_MODEL,
      temperature: 0.4,
      max_tokens: 2000,
      messages: [
        { role: "system", content: TUTOR_SYSTEM_PROMPT },
        { role: "user", content: buildExplainPrompt(topic.trim(), safeDifficulty, safeLanguage) },
      ],
    });

    const explanation = completion.choices[0]?.message?.content;
    if (!explanation) {
      return NextResponse.json(
        { error: "The AI tutor didn't return a response. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ explanation });
  } catch (err) {
    console.error("[/api/explain] Groq request failed:", err);

    // Never leak internal error details or the API key to the client.
    const message =
      err instanceof Error && err.message.includes("GROQ_API_KEY")
        ? "The server isn't configured with a Groq API key yet."
        : "Something went wrong while contacting the AI tutor. Please try again.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
