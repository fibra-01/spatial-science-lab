"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  BookOpen,
  GraduationCap,
  FlaskConical,
  Dna,
  Atom,
  Calculator,
  BrainCircuit,
  CheckCircle2,
  Circle,
  ChevronRight,
  Sparkles,
  Lightbulb,
  Target,
  RotateCcw,
  SlidersHorizontal,
  ArrowRight,
} from "lucide-react";
import { curriculum, type CurriculumUnit } from "@/data/curriculum";
import type { LabId } from "@/data/labs/types";
import { getLessonCompletion } from "@/lib/progress";
import { markLessonComplete, useProgress } from "@/lib/progress-store";

const labs = [
  { name: "All laboratories", icon: Atom, color: "#9b8050" },
  { name: "Biology", icon: Dna, color: "#52765b" },
  { name: "Chemistry", icon: FlaskConical, color: "#438879" },
  { name: "Physics", icon: Atom, color: "#536b9b" },
  { name: "Mathematics", icon: Calculator, color: "#7867a6" },
  { name: "AI Science", icon: BrainCircuit, color: "#9b8050" },
];

const LAB_BY_NAME: Record<string, LabId> = {
  Biology: "biology",
  Chemistry: "chemistry",
  Physics: "physics",
  Mathematics: "mathematics",
  "AI Science": "ai",
};

export default function LearningHub() {
  const progress = useProgress();
  const [lab, setLab] = useState("All laboratories");
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("All levels");
  const [activeId, setActiveId] = useState(curriculum[0]?.id ?? "");
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const filtered = useMemo(
    () =>
      curriculum.filter((unit) => {
        const matchLab =
          lab === "All laboratories" || unit.labId === LAB_BY_NAME[lab];
        const matchLevel = level === "All levels" || unit.level === level;
        const term = search.toLowerCase().trim();
        const matchSearch =
          !term ||
          `${unit.title} ${unit.lab} ${unit.overview} ${unit.concepts}`
            .toLowerCase()
            .includes(term);
        return matchLab && matchLevel && matchSearch;
      }),
    [lab, level, search],
  );

  const active =
    filtered.find((unit) => unit.id === activeId) ?? filtered[0] ?? null;
  const done = curriculum.filter((unit) =>
    getLessonCompletion(progress, unit.labId, unit.lessonId),
  ).length;
  const percent = curriculum.length
    ? Math.round((done / curriculum.length) * 100)
    : 0;
  const activeColor =
    labs.find((item) => item.name === (active ? labNameFor(active) : ""))?.color ??
    "#9b8050";

  function openUnit(id: string) {
    setActiveId(id);
    setChoice(null);
    setChecked(false);
  }

  function toggleComplete(unit: CurriculumUnit) {
    const isDone = Boolean(getLessonCompletion(progress, unit.labId, unit.lessonId));
    markLessonComplete(unit.labId, unit.lessonId, !isDone);
  }

  function nextUnit() {
    if (!active) return;
    const index = filtered.findIndex((unit) => unit.id === active.id);
    const next = filtered[(index + 1) % filtered.length];
    if (next) openUnit(next.id);
  }

  return (
    <section id="learning-hub" className="bg-[#F7F5F0] px-5 py-20 text-[#242722] md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.22em] text-[#9b8050]">
              <Sparkles size={15} /> The knowledge centre
            </div>
            <h2 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">
              Explore. Understand. <span className="text-[#9b8050]">Discover.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#77766F]">
              A connected science curriculum, from secondary-school foundations to
              advanced scientific ideas. Every unit links to its full laboratory
              lesson and shares the same progress record.
            </p>
          </div>
          <div className="min-w-56 rounded-2xl border border-[#e8e2d7] bg-white p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#77766F]">Your learning progress</span>
              <strong>{percent}%</strong>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#eeeae2]">
              <div
                className="h-full rounded-full bg-[#879783] transition-all"
                style={{ width: `${percent}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-[#77766F]">
              {done} of {curriculum.length} linked topics completed
            </p>
            <Link
              href="/dashboard"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7a6132]"
            >
              Student dashboard <ArrowRight size={13} />
            </Link>
          </div>
        </div>

        <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {labs.map(({ name, icon: Icon, color }) => (
            <button
              key={name}
              type="button"
              onClick={() => {
                setLab(name);
                setActiveId("");
              }}
              className={`flex items-center gap-3 rounded-xl border px-4 py-4 text-left text-sm font-medium transition ${
                lab === name
                  ? "border-[#242722] bg-[#242722] text-white shadow-sm"
                  : "border-[#e8e2d7] bg-white hover:border-[#b6a27e]"
              }`}
            >
              <Icon size={19} style={{ color: lab === name ? "#e7d8b5" : color }} />
              <span>{name}</span>
            </button>
          ))}
        </div>

        <div className="mb-6 grid gap-3 md:grid-cols-[1fr_190px]">
          <div className="flex items-center gap-3 rounded-xl border border-[#e8e2d7] bg-white px-4">
            <Search size={19} className="shrink-0 text-[#9b8050]" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search topics, concepts and laboratories..."
              aria-label="Search curriculum topics"
              className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-[#aaa69e]"
            />
          </div>
          <select
            value={level}
            onChange={(event) => setLevel(event.target.value)}
            aria-label="Filter by level"
            className="rounded-xl border border-[#e8e2d7] bg-white px-4 py-3 text-sm outline-none"
          >
            <option>All levels</option>
            <option>Foundation</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </div>

        <div className="grid gap-6 lg:grid-cols-[330px_1fr]">
          <aside className="overflow-hidden rounded-2xl border border-[#e8e2d7] bg-white">
            <div className="flex items-center justify-between border-b border-[#eeeae2] px-5 py-4">
              <div>
                <p className="text-sm font-semibold">Learning pathway</p>
                <p className="mt-1 text-xs text-[#89867e]">
                  {filtered.length} linked topics
                </p>
              </div>
              <SlidersHorizontal size={17} className="text-[#9b8050]" />
            </div>
            <div className="max-h-[720px] overflow-y-auto p-2">
              {filtered.map((unit) => {
                const selected = active?.id === unit.id;
                const isDone = Boolean(
                  getLessonCompletion(progress, unit.labId, unit.lessonId),
                );
                const color =
                  labs.find((item) => item.name === labNameFor(unit))?.color ??
                  "#9b8050";
                return (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={() => openUnit(unit.id)}
                    className={`mb-1 flex w-full items-start gap-3 rounded-xl p-3 text-left transition ${
                      selected ? "bg-[#f4f1e9]" : "hover:bg-[#faf9f6]"
                    }`}
                  >
                    <span className="mt-0.5">
                      {isDone ? (
                        <CheckCircle2 size={18} className="text-[#64856a]" />
                      ) : (
                        <Circle size={18} className="text-[#c8c3b9]" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className="block text-[11px] font-semibold uppercase tracking-wider"
                        style={{ color }}
                      >
                        {labNameFor(unit)}
                      </span>
                      <span className="mt-1 block text-sm font-medium leading-5">
                        {unit.title}
                      </span>
                      <span className="mt-1 block text-xs text-[#89867e]">
                        {unit.level}
                      </span>
                    </span>
                    <ChevronRight size={16} className="mt-3 shrink-0 text-[#aaa69e]" />
                  </button>
                );
              })}
              {filtered.length === 0 && (
                <p className="p-6 text-sm leading-6 text-[#77766F]">
                  No lessons match your search. Try another topic or filter.
                </p>
              )}
            </div>
          </aside>

          <div className="min-w-0 space-y-5">
            {active ? (
              <>
                <article className="overflow-hidden rounded-2xl border border-[#e8e2d7] bg-white">
                  <div className="h-1.5" style={{ background: activeColor }} />
                  <div className="p-6 md:p-9">
                    <div className="mb-4 flex flex-wrap items-center gap-2">
                      <span
                        className="rounded-full px-3 py-1 text-xs font-semibold"
                        style={{
                          background: `${activeColor}18`,
                          color: activeColor,
                        }}
                      >
                        {labNameFor(active)}
                      </span>
                      <span className="rounded-full bg-[#f3f1ec] px-3 py-1 text-xs text-[#77766F]">
                        {active.level}
                      </span>
                      {getLessonCompletion(progress, active.labId, active.lessonId) && (
                        <span className="flex items-center gap-1 text-xs font-semibold text-[#64856a]">
                          <CheckCircle2 size={14} /> Completed
                        </span>
                      )}
                    </div>
                    <h3 className="text-3xl font-semibold tracking-tight md:text-4xl">
                      {active.title}
                    </h3>
                    <p className="mt-5 max-w-3xl text-base leading-8 text-[#66665f]">
                      {active.overview}
                    </p>

                    <div className="mt-8 grid gap-4 md:grid-cols-2">
                      <div className="rounded-xl bg-[#f7f5f0] p-5">
                        <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                          <Target size={17} className="text-[#9b8050]" /> Key concepts
                        </div>
                        <p className="text-sm leading-7 text-[#66665f]">
                          {active.concepts}
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#f7f5f0] p-5">
                        <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                          <Lightbulb size={17} className="text-[#9b8050]" /> Worked example
                        </div>
                        <p className="text-sm leading-7 text-[#66665f]">
                          {active.example}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        href={active.href}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#242722] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#3d443b]"
                      >
                        <BookOpen size={16} /> Open full lesson
                        <ArrowRight size={15} />
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleComplete(active)}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#d9e4d7] bg-[#f0f5ef] px-4 py-3 text-sm font-semibold text-[#456b4c]"
                      >
                        <CheckCircle2 size={16} />
                        {getLessonCompletion(progress, active.labId, active.lessonId)
                          ? "Completed — click to undo"
                          : "Mark lesson complete"}
                      </button>
                    </div>

                    {active.question && (
                      <div className="mt-8 rounded-xl border border-[#e8e2d7] p-5 md:p-6">
                        <div className="mb-4 flex items-center gap-2 text-sm font-semibold">
                          <GraduationCap size={19} className="text-[#9b8050]" /> Quick
                          knowledge check
                        </div>
                        <p className="mb-5 text-base font-medium leading-7">
                          {active.question}
                        </p>
                        <div className="grid gap-2">
                          {active.options.map((option, index) => {
                            const right = checked && index === active.answer;
                            const wrong =
                              checked && choice === index && index !== active.answer;
                            return (
                              <button
                                key={option}
                                type="button"
                                disabled={checked}
                                onClick={() => setChoice(index)}
                                className={`rounded-lg border px-4 py-3 text-left text-sm transition ${
                                  right
                                    ? "border-[#6d9272] bg-[#edf4ed] text-[#355c3c]"
                                    : wrong
                                      ? "border-[#c98c7c] bg-[#fbefeb] text-[#874a3d]"
                                      : choice === index
                                        ? "border-[#9b8050] bg-[#f8f4eb]"
                                        : "border-[#eeeae2] hover:border-[#c7b797]"
                                }`}
                              >
                                <span className="mr-3 inline-flex h-6 w-6 items-center justify-center rounded-full bg-black/5 text-xs">
                                  {String.fromCharCode(65 + index)}
                                </span>
                                {option}
                              </button>
                            );
                          })}
                        </div>
                        {!checked ? (
                          <button
                            type="button"
                            disabled={choice === null}
                            onClick={() => setChecked(true)}
                            className="mt-5 rounded-lg bg-[#242722] px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            Check answer
                          </button>
                        ) : (
                          <div className="mt-5 rounded-xl bg-[#f3f1ec] p-4">
                            <p className="text-sm font-semibold">
                              {choice === active.answer
                                ? "Correct. Well done."
                                : "Not quite. Review the explanation."}
                            </p>
                            <p className="mt-2 text-sm leading-6 text-[#66665f]">
                              {active.explanation}
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                setChoice(null);
                                setChecked(false);
                              }}
                              className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#8b7043]"
                            >
                              <RotateCcw size={14} /> Try again
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#eeeae2] pt-6">
                      <p className="flex items-center gap-2 text-xs text-[#89867e]">
                        <FlaskConical size={14} /> Full lesson includes objectives,
                        sections, vocabulary, worked examples, guided practice and quiz.
                      </p>
                      <button
                        type="button"
                        onClick={nextUnit}
                        className="flex items-center gap-2 rounded-lg bg-[#242722] px-5 py-3 text-sm font-semibold text-white"
                      >
                        Next topic <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                </article>
              </>
            ) : (
              <div className="rounded-2xl border border-[#e8e2d7] bg-white p-10 text-center">
                <BookOpen size={30} className="mx-auto text-[#9b8050]" />
                <p className="mt-4 font-semibold">Choose a learning unit</p>
                <p className="mt-2 text-sm text-[#77766F]">
                  Select a topic from the pathway or change your search.
                </p>
              </div>
            )}
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-[#969188]">
          Spatial Science Lab · Learn with curiosity. Think scientifically. Build understanding.
        </p>
      </div>
    </section>
  );
}

function labNameFor(unit: CurriculumUnit): string {
  switch (unit.labId) {
    case "ai":
      return "AI Science";
    case "biology":
      return "Biology";
    case "chemistry":
      return "Chemistry";
    case "physics":
      return "Physics";
    case "mathematics":
      return "Mathematics";
  }
}
