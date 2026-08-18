# WarisShabir — Personal AI Study Assistant

This is the **Explain Topic** slice of the full study-assistant spec, built end-to-end on
Next.js 14 (App Router) + TypeScript + Tailwind, using the **Groq API** on the server only.

It's meant as the first working vertical slice — once this feels right, the same pattern
(server route in `app/api/<feature>`, prompt builder in `lib/prompts.ts`, client component
in `components/`) extends to Short Questions, MCQs, Flashcards, Notes, and the rest of the spec.

## What's here

- `app/page.tsx` — landing page
- `app/explain/page.tsx` + `components/ExplainTopic.tsx` — the Explain Topic UI (topic input,
  difficulty, language, structured lesson output)
- `app/api/explain/route.ts` — server-side API route that calls Groq. **The API key never
  reaches the browser.**
- `lib/groq.ts` — shared Groq client
- `lib/prompts.ts` — the tutor system prompt and the Explain Topic prompt builder

## 1. Install dependencies

```bash
npm install
```

## 2. Add your Groq API key

Get a free key at https://console.groq.com/keys, then:

```bash
cp .env.example .env.local
```

Open `.env.local` and paste your key:

```
GROQ_API_KEY=gsk_your_real_key_here
```

`.env.local` is already in `.gitignore` — it will never be committed.

## 3. Run locally

```bash
npm run dev
```

Open http://localhost:3000, click **Explain a Topic**, type something like "Machine Learning",
pick a difficulty and language, and submit.

## 4. Test it

- Try an empty topic — the button should stay disabled.
- Try a topic in Roman Urdu / Urdu mode.
- Turn off your Wi-Fi and submit — you should see the "couldn't reach the server" message,
  not a crash.
- Temporarily remove the key from `.env.local` and restart `npm run dev` — you should see
  "The server isn't configured with a Groq API key yet," not a raw stack trace.

## 5. Deploy (Vercel)

1. Push this project to a GitHub repo.
2. Import it at https://vercel.com/new.
3. In the Vercel project's **Settings → Environment Variables**, add `GROQ_API_KEY` with your
   real key (do this in the dashboard — never in code).
4. Deploy. Vercel builds and hosts it; the API route keeps running server-side there too.

## Extending to the next feature

To add, say, Short Questions:

1. Add a prompt builder to `lib/prompts.ts` (mirror `buildExplainPrompt`).
2. Add `app/api/short-questions/route.ts` (copy `app/api/explain/route.ts`, swap the prompt).
3. Add a client component + page under `components/` and `app/short-questions/`.

Same shape every time, so the app stays consistent as it grows toward the full spec.
