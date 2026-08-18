import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center px-6 text-center">
      <p className="chapter-number text-highlighter">WARISSHABIR</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-parchment md:text-5xl">
        Your Personal AI Study Assistant
      </h1>
      <p className="mt-4 max-w-xl font-body text-lg text-parchment/70">
        Learn smarter. Practice better. Prepare with confidence.
      </p>
      <Link
        href="/explain"
        className="focus-ring mt-10 rounded-md bg-highlighter px-6 py-3 font-sans text-sm font-semibold text-ink transition-opacity hover:opacity-90"
      >
        Explain a Topic →
      </Link>
      <p className="mt-4 font-sans text-xs text-parchment/40">
        More modes (quizzes, flashcards, notes, document study) are on the way.
      </p>
    </main>
  );
}
