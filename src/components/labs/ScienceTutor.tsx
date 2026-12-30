"use client";

import { useState, type FormEvent } from "react";

const subjects = [
  "Molecular science",
  "Chemistry",
  "Biology",
  "Physics",
  "Mathematics",
  "AI Science",
] as const;
type Subject = (typeof subjects)[number];

function readStringField(value: unknown, field: string): string | null {
  if (typeof value !== "object" || value === null || !(field in value)) {
    return null;
  }
  const fieldValue = (value as Record<string, unknown>)[field];
  return typeof fieldValue === "string" ? fieldValue : null;
}

export default function ScienceTutor() {
  const [subject, setSubject] = useState<Subject>("Molecular science");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function askTutor(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const prompt = question.trim();
    if (!prompt || loading) return;

    setLoading(true);
    setAnswer("");
    setError("");
    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, question: prompt }),
      });
      let payload: unknown;
      try {
        payload = await response.json();
      } catch {
        throw new Error("The tutor returned an unreadable response. Try again.");
      }

      const responseAnswer = readStringField(payload, "answer");
      if (!response.ok) {
        throw new Error(
          readStringField(payload, "error") ?? "The tutor could not answer right now.",
        );
      }
      if (!responseAnswer) {
        throw new Error("The tutor returned an empty answer. Try another question.");
      }
      setAnswer(responseAnswer);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Could not reach the science tutor. Check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
      <form
        onSubmit={askTutor}
        className="rounded-2xl border border-white/10 bg-white/[0.035] p-6"
      >
        <label className="field-label" htmlFor="tutor-subject">
          Learning area
        </label>
        <select
          id="tutor-subject"
          className="field-control"
          value={subject}
          onChange={(event) => {
            const nextSubject = subjects.find((item) => item === event.target.value);
            if (nextSubject) setSubject(nextSubject);
          }}
        >
          {subjects.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <label className="field-label mt-5" htmlFor="tutor-question">
          What would you like to understand?
        </label>
        <textarea
          id="tutor-question"
          className="field-control min-h-36 resize-y"
          maxLength={1000}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="For example: Why is a water molecule bent? Or how do I solve a quadratic equation?"
          required
        />
        <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
          <span>Ask one focused science question.</span>
          <span>{question.length}/1000</span>
        </div>
        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-cyan-300 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Thinking…" : "Ask the science tutor"}
        </button>
        <p className="mt-4 text-xs leading-5 text-slate-500">
          AI can make mistakes. Check important facts with your teacher or textbook.
        </p>
      </form>

      <div
        className="min-h-64 rounded-2xl border border-white/10 bg-white/[0.035] p-6"
        aria-live="polite"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200/75">
          Your guided explanation
        </p>
        {loading ? (
          <p className="mt-6 text-slate-300">Building a clear, step-by-step explanation…</p>
        ) : error ? (
          <p className="mt-6 rounded-xl border border-amber-300/15 bg-amber-300/[0.06] p-4 text-sm leading-6 text-amber-100">
            {error}
          </p>
        ) : answer ? (
          <p className="mt-6 whitespace-pre-wrap text-sm leading-7 text-slate-200">
            {answer}
          </p>
        ) : (
          <div className="mt-6 rounded-xl border border-white/8 bg-slate-950/40 p-5 text-sm leading-6 text-slate-400">
            Choose a subject and ask a question. The tutor answers from the
            curated lessons through a server route, so no API key is needed. If
            an optional server-side OpenAI key is configured, the route can use
            an external model instead; the key is never sent to the browser.
          </div>
        )}
      </div>
    </div>
  );
}
