"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  Circle,
  Compass,
  Loader2,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import type { TutorQuiz, TutorResponse } from "@/lib/tutor";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  response?: TutorResponse;
};

type Focus = {
  labId: string;
  labName: string;
  lessonId: string;
  lessonTitle: string;
};

const STARTER_SUGGESTIONS = [
  "Explain photosynthesis simply",
  "Give a worked example on differentiation",
  "Quiz me on neural networks",
  "What virtual experiments are available in Chemistry?",
];

function makeId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function welcomeMessage(): ChatMessage {
  return {
    id: "welcome",
    role: "assistant",
    content:
      "Hello! I am the Spatial Science Lab study tutor. I build answers from the curated lessons on this site—explanations, worked examples, quick quizzes, source links and safe virtual-lab recommendations. Choose a subject focus above and ask your first question.",
    response: {
      mode: "greeting",
      answer:
        "Hello! I am the Spatial Science Lab study tutor. I build answers from the curated lessons on this site—explanations, worked examples, quick quizzes, source links and safe virtual-lab recommendations. Choose a subject focus above and ask your first question.",
      sources: [],
      suggestions: STARTER_SUGGESTIONS,
      actions: [{ label: "Explore all laboratories", href: "/labs" }],
    },
  };
}

const LAB_OPTIONS = [
  { value: "", label: "All labs" },
  { value: "biology", label: "Biology" },
  { value: "chemistry", label: "Chemistry" },
  { value: "physics", label: "Physics" },
  { value: "mathematics", label: "Mathematics" },
  { value: "ai", label: "AI Science" },
];

export default function TutorChat() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [welcomeMessage()]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedLab, setSelectedLab] = useState("");
  const [focus, setFocus] = useState<Focus | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (container) container.scrollTop = container.scrollHeight;
  }, [messages, loading]);

  async function sendMessage(rawText: string) {
    const text = rawText.trim();
    if (!text || loading) return;

    const userMessage: ChatMessage = {
      id: makeId("user"),
      role: "user",
      content: text,
    };
    setMessages((old) => [...old, userMessage]);
    setInput("");
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          labId: selectedLab || undefined,
          focusLabId: focus?.labId,
          focusLessonId: focus?.lessonId,
        }),
      });

      let payload: unknown = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      if (!response.ok) {
        const message =
          payload &&
          typeof payload === "object" &&
          "error" in payload &&
          typeof (payload as { error?: unknown }).error === "string"
            ? (payload as { error: string }).error
            : "The tutor could not answer that request. Please try again.";
        throw new Error(message);
      }

      const answer = payload as TutorResponse | null;
      if (!answer || typeof answer.answer !== "string") {
        throw new Error("The tutor returned an unexpected response.");
      }

      setMessages((old) => [
        ...old,
        {
          id: makeId("assistant"),
          role: "assistant",
          content: answer.answer,
          response: answer,
        },
      ]);

      if (answer.sources.length > 0) {
        const source = answer.sources[0];
        setFocus({
          labId: source.labId,
          labName: source.labName.replace(" Laboratory", ""),
          lessonId: source.lessonId,
          lessonTitle: source.lessonTitle,
        });
      }
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Something went wrong while contacting the tutor. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(input);
    }
  }

  function clearChat() {
    if (loading) return;
    setMessages([welcomeMessage()]);
    setFocus(null);
    setError(null);
    setInput("");
  }

  return (
    <section className="overflow-hidden rounded-[2rem] border border-[#e6e0d4] bg-white shadow-[0_18px_50px_rgba(36,39,34,0.07)]">
      <header className="border-b border-[#eee9df] bg-gradient-to-r from-[#fbf9f4] via-white to-[#f1f6f4] px-4 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#242722] text-[#e5d3ab]">
              <BrainCircuit size={22} strokeWidth={1.7} />
            </span>
            <div>
              <h2 className="text-base font-semibold text-[#242722] sm:text-lg">
                Science Study Tutor
              </h2>
              <p className="text-xs text-[#83817a]">
                Explanations, worked examples, quizzes and virtual-lab guidance
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-1.5 text-xs text-[#77766f]">
              <span className="hidden sm:inline">Focus</span>
              <select
                value={selectedLab}
                onChange={(event) => {
                  setSelectedLab(event.target.value);
                  setFocus(null);
                }}
                aria-label="Focus tutor on one laboratory"
                className="rounded-lg border border-[#e3ded3] bg-white px-2.5 py-1.5 text-xs font-medium text-[#4f5049] outline-none focus:border-[#a58a55]"
              >
                {LAB_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={clearChat}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#e3ded3] bg-white px-2.5 py-1.5 text-xs font-medium text-[#6f6b62] transition hover:border-[#cbbd9f] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Trash2 size={13} /> Clear chat
            </button>
          </div>
        </div>

        {focus && (
          <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-[#dbe6e3] bg-[#f0f6f4] px-3 py-2 text-xs text-[#42625e]">
            <Compass size={14} className="shrink-0" />
            <span className="min-w-0 flex-1">
              Follow-up context: <strong>{focus.labName}</strong> · {focus.lessonTitle}. Follow-up questions like “give an example” or “quiz me” will stay on this topic.
            </span>
            <button
              type="button"
              onClick={() => setFocus(null)}
              aria-label="Clear follow-up context"
              className="rounded-full p-1 text-[#5d7a76] transition hover:bg-white"
            >
              <X size={13} />
            </button>
          </div>
        )}
      </header>

      <div
        ref={scrollRef}
        role="log"
        aria-live="polite"
        aria-label="Tutor conversation"
        className="h-[58vh] min-h-[430px] overflow-y-auto bg-[#fcfbf8] px-4 py-5 sm:px-6"
      >
        <div className="mx-auto max-w-4xl space-y-5">
          {messages.map((message, index) =>
            message.role === "user" ? (
              <div key={message.id} className="flex justify-end">
                <div className="max-w-[88%] rounded-2xl rounded-tr-md bg-[#242722] px-4 py-3 text-sm leading-6 text-white shadow-sm">
                  {message.content}
                </div>
              </div>
            ) : (
              <AssistantMessage
                key={message.id}
                message={message}
                isLatest={index === messages.length - 1}
                disabled={loading}
                onSuggestion={(suggestion) => void sendMessage(suggestion)}
              />
            )
          )}
          {loading && (
            <div className="flex gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#edf3f1] text-[#4f7c78]">
                <Sparkles size={15} />
              </span>
              <div className="rounded-2xl rounded-tl-md border border-[#e9e4d9] bg-white px-4 py-3 text-sm text-[#77766f] shadow-sm">
                <span className="inline-flex items-center gap-2">
                  <Loader2 size={14} className="animate-spin" />
                  Searching the curated lessons…
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-[#eee9df] bg-white px-4 py-4 sm:px-6">
        {error && (
          <div
            role="alert"
            className="mx-auto mb-3 max-w-4xl rounded-xl border border-[#efd6cf] bg-[#fcf1ee] px-4 py-3 text-sm leading-6 text-[#7d493e]"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mx-auto flex max-w-4xl items-end gap-2">
          <label htmlFor="tutor-input" className="sr-only">
            Ask the study tutor a question
          </label>
          <textarea
            id="tutor-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
            maxLength={800}
            disabled={loading}
            placeholder="Ask about a concept, request a worked example or say “quiz me on …”"
            className="max-h-36 min-h-[52px] flex-1 resize-y rounded-2xl border border-[#e3ded3] bg-[#fcfbf8] px-4 py-3 text-sm leading-6 text-[#2f322c] outline-none transition placeholder:text-[#a09d93] focus:border-[#a58a55] focus:bg-white disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex h-[52px] shrink-0 items-center gap-2 rounded-2xl bg-[#242722] px-4 text-sm font-semibold text-white transition hover:bg-[#3d443b] disabled:cursor-not-allowed disabled:opacity-40 sm:px-5"
          >
            {loading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Send size={15} />
            )}
            <span className="hidden sm:inline">{loading ? "Thinking" : "Send"}</span>
          </button>
        </form>

        <div className="mx-auto mt-2.5 flex max-w-4xl flex-wrap items-center justify-between gap-2 text-[11px] leading-5 text-[#8a887f]">
          <p className="flex items-start gap-1.5">
            <ShieldCheck size={13} className="mt-0.5 shrink-0 text-[#71816c]" />
            Local retrieval tutor: answers come from curated lessons, not a live large language model. Verify important facts.
          </p>
          <span>Enter to send · Shift+Enter for a new line</span>
        </div>
      </div>
    </section>
  );
}

function AssistantMessage({
  message,
  isLatest,
  disabled,
  onSuggestion,
}: {
  message: ChatMessage;
  isLatest: boolean;
  disabled: boolean;
  onSuggestion: (suggestion: string) => void;
}) {
  const response = message.response;
  const blocks = message.content.split("\n\n").filter((block) => block.trim().length > 0);

  return (
    <div className="flex gap-3">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#edf3f1] text-[#4f7c78]">
        <Sparkles size={15} />
      </span>
      <div className="min-w-0 flex-1 space-y-3">
        <div className="rounded-2xl rounded-tl-md border border-[#e9e4d9] bg-white px-4 py-3.5 shadow-sm sm:px-5">
          <div className="space-y-2.5 text-sm leading-7 text-[#454740]">
            {blocks.map((block, index) => (
              <p key={index} className="whitespace-pre-line">
                {block}
              </p>
            ))}
          </div>
          {response?.quiz && <TutorQuizCard quiz={response.quiz} />}
        </div>

        {response && response.sources.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#96938a]">Grounded in</span>
            {response.sources.map((source) => (
              <Link
                key={`${source.labId}-${source.lessonId}`}
                href={`/labs/${source.labId}#${source.lessonId}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e6e0d4] bg-white px-3 py-1.5 font-medium text-[#55564f] transition hover:border-[#a58a55] hover:text-[#7d6138]"
              >
                <BookOpen size={12} />
                {source.labName.replace(" Laboratory", "")} · {source.lessonTitle}
              </Link>
            ))}
          </div>
        )}

        {response && response.actions && response.actions.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {response.actions.map((action) => (
              <Link
                key={`${action.href}-${action.label}`}
                href={action.href}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#e3ddd1] bg-white px-3.5 py-2 text-xs font-semibold text-[#4f4c43] transition hover:border-[#a58a55] hover:bg-[#fbf8f2]"
              >
                {action.label}
                <ArrowRight size={13} />
              </Link>
            ))}
          </div>
        )}

        {isLatest && response && response.suggestions.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9b8050]">
              <RotateCcw size={12} /> Try next
            </span>
            {response.suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => onSuggestion(suggestion)}
                disabled={disabled}
                className="rounded-full border border-[#e5dfd3] bg-white px-3 py-1.5 text-left text-xs text-[#5f6058] transition hover:border-[#c7b797] hover:text-[#7d6138] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function TutorQuizCard({ quiz }: { quiz: TutorQuiz }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const isCorrect = checked && selected === quiz.answer;

  return (
    <div className="mt-4 rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9b8050]">
          Quick check · {quiz.lessonTitle}
        </p>
        <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-medium text-[#83817a]">
          {quiz.options.length} options
        </span>
      </div>
      <p className="mt-2.5 text-sm font-semibold leading-6 text-[#2f322c]">{quiz.question}</p>
      <div className="mt-3 grid gap-2">
        {quiz.options.map((option, index) => {
          const right = checked && index === quiz.answer;
          const wrong = checked && selected === index && index !== quiz.answer;
          return (
            <button
              key={option}
              type="button"
              disabled={checked}
              onClick={() => setSelected(index)}
              className={`flex items-start gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                right
                  ? "border-[#6d9272] bg-[#edf4ed] text-[#355c3c]"
                  : wrong
                    ? "border-[#c98c7c] bg-[#fbefeb] text-[#874a3d]"
                    : selected === index
                      ? "border-[#a58a55] bg-[#f8f4eb] text-[#3b3d37]"
                      : "border-[#e8e3d9] bg-white text-[#4b4d46] hover:border-[#c7b797]"
              }`}
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black/5 text-xs font-semibold">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="leading-6">{option}</span>
              {right && <CheckCircle2 size={17} className="ml-auto mt-1 shrink-0 text-[#4d7a56]" />}
              {checked && selected === index && !right && (
                <X size={17} className="ml-auto mt-1 shrink-0 text-[#a85f4c]" />
              )}
            </button>
          );
        })}
      </div>

      {!checked ? (
        <button
          type="button"
          disabled={selected === null}
          onClick={() => setChecked(true)}
          className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[#242722] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#3d443b] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Check answer
        </button>
      ) : (
        <div className="mt-3 rounded-xl border border-[#e7e2d7] bg-white p-3.5">
          <p
            className="flex items-center gap-2 text-sm font-semibold"
            style={{ color: isCorrect ? "#3e6a46" : "#8b5a3c" }}
          >
            {isCorrect ? <CheckCircle2 size={16} /> : <Circle size={16} />}
            {isCorrect ? "Correct — well done." : "Not quite. Read the explanation and try to see why."}
          </p>
          <p className="mt-2 text-sm leading-6 text-[#62635c]">{quiz.explanation}</p>
          <button
            type="button"
            onClick={() => {
              setSelected(null);
              setChecked(false);
            }}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7d6138]"
          >
            <RotateCcw size={13} /> Try again
          </button>
        </div>
      )}
    </div>
  );
}
