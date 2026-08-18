"use client";

import { useState, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Difficulty = "beginner" | "intermediate" | "advanced";
type Language = "english" | "roman-urdu" | "urdu";

const DIFFICULTIES: { value: Difficulty; label: string }[] = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
];

const LANGUAGES: { value: Language; label: string }[] = [
  { value: "english", label: "English" },
  { value: "roman-urdu", label: "Roman Urdu" },
  { value: "urdu", label: "Urdu" },
];

const SAMPLE_TOPICS = ["Machine Learning", "Photosynthesis", "Newton's Laws", "Recursion"];

export default function ExplainTopic() {
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("beginner");
  const [language, setLanguage] = useState<Language>("english");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [submittedTopic, setSubmittedTopic] = useState<string | null>(null);
  const requestId = useRef(0);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!topic.trim() || loading) return;

    const thisRequest = ++requestId.current;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: topic.trim(), difficulty, language }),
      });
      const data = await res.json();

      if (thisRequest !== requestId.current) return; // a newer request superseded this one

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }
      setExplanation(data.explanation);
      setSubmittedTopic(topic.trim());
    } catch {
      if (thisRequest === requestId.current) {
        setError("Couldn't reach the server. Check your connection and try again.");
      }
    } finally {
      if (thisRequest === requestId.current) setLoading(false);
    }
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-[320px_1fr] md:px-10">
      {/* Control rail — the index card */}
      <form
        onSubmit={handleSubmit}
        className="index-card relative h-fit space-y-6 py-8 pl-9 pr-6 shadow-xl shadow-black/20"
      >
        <span className="index-tab">TOPIC · 01</span>

        <div>
          <h1 className="font-display text-2xl font-semibold text-ink">Explain a Topic</h1>
          <p className="mt-1 font-sans text-sm text-ink/60">
            Your AI tutor breaks any subject into a clear, structured lesson.
          </p>
        </div>

        <div>
          <label htmlFor="topic" className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wide text-ink/60">
            What do you want to learn?
          </label>
          <input
            id="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. Machine Learning"
            maxLength={200}
            className="focus-ring w-full rounded-md border border-ink/15 bg-white/70 px-3 py-2 font-sans text-sm text-ink placeholder:text-ink/35"
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {SAMPLE_TOPICS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(t)}
                className="focus-ring rounded-full border border-ink/15 px-2.5 py-1 font-sans text-xs text-ink/60 transition-colors hover:border-rust hover:text-rust"
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <fieldset>
          <legend className="mb-1.5 font-sans text-xs font-semibold uppercase tracking-wide text-ink/60">
            Difficulty
          </legend>
          <div className="flex gap-1.5">
            {DIFFICULTIES.map((d) => (
              <button
                key={d.value}
                type="button"
                aria-pressed={difficulty === d.value}
                onClick={() => setDifficulty(d.value)}
                className={`focus-ring rounded-md border px-2.5 py-1.5 font-sans text-xs font-medium transition-colors ${
                  difficulty === d.value
                    ? "border-rust bg-rust text-parchment"
                    : "border-ink/15 text-ink/70 hover:border-ink/30"
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-1.5 font-sans text-xs font-semibold uppercase tracking-wide text-ink/60">
            Language
          </legend>
          <div className="flex flex-wrap gap-1.5">
            {LANGUAGES.map((l) => (
              <button
                key={l.value}
                type="button"
                aria-pressed={language === l.value}
                onClick={() => setLanguage(l.value)}
                className={`focus-ring rounded-md border px-2.5 py-1.5 font-sans text-xs font-medium transition-colors ${
                  language === l.value
                    ? "border-chalk-deep bg-chalk-deep text-parchment"
                    : "border-ink/15 text-ink/70 hover:border-ink/30"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </fieldset>

        <button
          type="submit"
          disabled={!topic.trim() || loading}
          className="focus-ring w-full rounded-md bg-ink py-2.5 font-sans text-sm font-semibold text-parchment transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {loading ? "Thinking…" : "Explain This"}
        </button>
      </form>

      {/* Output — the notebook page */}
      <div className="notebook-page min-h-[480px] rounded-sm px-8 py-8 pl-16 shadow-xl shadow-black/20 md:px-10 md:pl-20">
        {loading && <ThinkingIndicator />}

        {!loading && error && (
          <div className="rounded-md border border-rust/30 bg-rust/10 px-4 py-3 font-sans text-sm text-rust">
            {error}
          </div>
        )}

        {!loading && !error && !explanation && (
          <div className="flex h-full flex-col items-center justify-center py-24 text-center">
            <p className="font-display text-lg italic text-ink/40">
              Enter a topic on the left, and your lesson will appear here.
            </p>
          </div>
        )}

        {!loading && !error && explanation && submittedTopic && (
          <article className="max-w-none">
            <p className="chapter-number">LESSON</p>
            <h2 className="mb-6 font-display text-3xl font-semibold text-ink">{submittedTopic}</h2>
            <MarkdownLesson content={explanation} />
          </article>
        )}
      </div>
    </div>
  );
}

function ThinkingIndicator() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 py-24 text-ink/50" role="status" aria-live="polite">
      <div className="flex gap-1.5">
        <span className="h-2 w-2 animate-bounce rounded-full bg-rust [animation-delay:-0.3s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-rust [animation-delay:-0.15s]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-rust" />
      </div>
      <p className="font-sans text-sm">Your tutor is thinking…</p>
    </div>
  );
}

function MarkdownLesson({ content }: { content: string }) {
  const chapterCount = useRef(0);
  chapterCount.current = 0;
  return (
    <div className="font-body text-[15px] leading-7 text-ink/90 [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-5 [&_table]:my-4 [&_table]:w-full [&_th]:border-b [&_th]:border-ink/20 [&_th]:pb-1 [&_th]:text-left [&_td]:border-b [&_td]:border-ink/10 [&_td]:py-1.5 [&_code]:rounded [&_code]:bg-ink/5 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[13px] [&_pre]:my-3 [&_pre]:overflow-x-auto [&_pre]:rounded-md [&_pre]:bg-ink [&_pre]:p-4 [&_pre]:text-parchment">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h3: ({ children }) => {
            chapterCount.current += 1;
            return (
              <div className="mb-2 mt-8 flex items-baseline gap-3 first:mt-0">
                <span className="chapter-number">{String(chapterCount.current).padStart(2, "0")}</span>
                <h3 className="font-display text-lg font-semibold text-ink">{children}</h3>
              </div>
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
