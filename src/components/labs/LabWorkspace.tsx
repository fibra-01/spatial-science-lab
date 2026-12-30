"use client";

import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  FlaskConical,
  ClipboardCheck,
  TrendingUp,
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  Search,
  Target,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Play,
  Award,
  ArrowRight,
  GraduationCap,
  Eye,
  EyeOff,
  Dna,
  Zap,
  Calculator,
  BrainCircuit,
  Microscope,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";
import type { LabData, Lesson, QuizQuestion } from "@/data/labs/types";
import { hasSimulation } from "@/data/labs/simulationCatalog";
import {
  parseLabHash,
  VIRTUAL_TAB_ID,
  virtualLabHash,
} from "@/lib/lab-navigation";
import {
  computeLabSummary,
  getLessonCompletion,
  getQuestionDifficulty,
  getRecentQuizAttempts,
  getResumeTarget,
} from "@/lib/progress";
import {
  markLessonComplete,
  markLessonViewed,
  resetProgressForLab,
  saveQuestionResult,
  saveQuizAttempt,
  useProgress,
} from "@/lib/progress-store";

type ExtraTab = {
  id: string;
  label: string;
  icon?: LucideIcon;
  element: ReactNode;
};

const labIcons: Record<string, LucideIcon> = {
  biology: Dna,
  chemistry: FlaskConical,
  physics: Zap,
  mathematics: Calculator,
  ai: BrainCircuit,
};

const levels = ["All levels", "Foundation", "Intermediate", "Advanced"] as const;

export type VirtualLabRenderContext = {
  selectedSimulationId: string | null;
  onSimulationSelect: (simulationId: string) => void;
};

export type VirtualLabContent = ReactNode | ((context: VirtualLabRenderContext) => ReactNode);

export default function LabWorkspace({
  lab,
  virtualLab,
  extraTabs = [],
}: {
  lab: LabData;
  virtualLab: VirtualLabContent;
  extraTabs?: ExtraTab[];
}) {
  const progress = useProgress();
  const completed = lab.lessons
    .filter((lesson) => Boolean(getLessonCompletion(progress, lab.id, lesson.id)))
    .map((lesson) => lesson.id);
  const quizBest = progress.bestScores[lab.id] ?? null;
  const labSummary = computeLabSummary(progress, lab.id, lab.lessons);
  const recentAttempts = getRecentQuizAttempts(progress, lab.id, 6);
  const resumeTarget = getResumeTarget(progress);

  const [activeTab, setActiveTab] = useState("lessons");
  const [activeLessonId, setActiveLessonId] = useState(lab.lessons[0]?.id ?? "");
  const [selectedSimulationId, setSelectedSimulationId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("All levels");
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const applyHash = () => {
      const parsed = parseLabHash(window.location.hash, {
        labId: lab.id,
        lessonIds: lab.lessons.map((lesson) => lesson.id),
        extraTabIds: extraTabs.map((tab) => tab.id),
      });
      if (parsed.type === "empty") {
        setActiveTab("lessons");
        setSelectedSimulationId(null);
      } else if (parsed.type === "lesson") {
        setActiveLessonId(parsed.lessonId);
        setActiveTab("lessons");
        markLessonViewed(lab.id, parsed.lessonId);
      } else if (parsed.type === "tab") {
        setActiveTab(parsed.tabId);
        if (parsed.tabId === VIRTUAL_TAB_ID) {
          setSelectedSimulationId(parsed.simulationId ?? null);
        }
      }
    };
    const timer = window.setTimeout(applyHash, 0);
    window.addEventListener("hashchange", applyHash);
    window.addEventListener("popstate", applyHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", applyHash);
      window.removeEventListener("popstate", applyHash);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredLessons = useMemo(() => {
    const term = search.trim().toLowerCase();
    return lab.lessons.filter((lesson) => {
      const matchLevel = level === "All levels" || lesson.level === level;
      const matchSearch =
        !term ||
        `${lesson.title} ${lesson.summary} ${lesson.stage} ${lesson.vocabulary
          .map((item) => `${item.term} ${item.meaning}`)
          .join(" ")}`
          .toLowerCase()
          .includes(term);
      return matchLevel && matchSearch;
    });
  }, [lab.lessons, level, search]);

  const activeLesson = lab.lessons.find((lesson) => lesson.id === activeLessonId) ?? lab.lessons[0];
  const percent = lab.lessons.length
    ? Math.round((completed.length / lab.lessons.length) * 100)
    : 0;
  const HeroIcon = labIcons[lab.id] ?? FlaskConical;

  function updateHash(hash: string, mode: "push" | "replace" = "push") {
    if (typeof window === "undefined") return;
    const normalized = hash.startsWith("#") ? hash : `#${hash}`;
    if (window.location.hash === normalized) return;
    const nextUrl = `${window.location.pathname}${window.location.search}${normalized}`;
    if (mode === "replace") {
      window.history.replaceState(null, "", nextUrl);
    } else {
      window.history.pushState(null, "", nextUrl);
    }
  }

  function scrollToTabs() {
    window.setTimeout(() => {
      document.getElementById("lab-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 30);
  }

  function openLesson(id: string) {
    setActiveLessonId(id);
    setActiveTab("lessons");
    setRevealed({});
    markLessonViewed(lab.id, id);
    updateHash(`#${id}`, "replace");
    window.setTimeout(() => {
      document.getElementById("lesson-content")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 30);
  }

  function openVirtualLab(simulationId?: string) {
    const validSimulationId =
      simulationId && hasSimulation(lab.id, simulationId) ? simulationId : null;
    setSelectedSimulationId(validSimulationId);
    setActiveTab(VIRTUAL_TAB_ID);
    updateHash(virtualLabHash(validSimulationId), "push");
    scrollToTabs();
  }

  function selectSimulation(simulationId: string) {
    if (!hasSimulation(lab.id, simulationId)) return;
    setSelectedSimulationId(simulationId);
    if (activeTab === VIRTUAL_TAB_ID) {
      updateHash(virtualLabHash(simulationId), "replace");
    }
  }

  function toggleComplete(id: string) {
    markLessonComplete(lab.id, id, !completed.includes(id));
  }

  function resetProgress() {
    resetProgressForLab(
      lab.id,
      lab.lessons.map((lesson) => lesson.id),
      lab.lessons.flatMap((lesson) => lesson.quiz.map((question) => question.id)),
    );
  }

  function stepLesson(direction: number) {
    if (!activeLesson) return;
    const index = lab.lessons.findIndex((lesson) => lesson.id === activeLesson.id);
    const nextIndex = (index + direction + lab.lessons.length) % lab.lessons.length;
    openLesson(lab.lessons[nextIndex].id);
  }

  function toggleReveal(key: string) {
    setRevealed((old) => ({ ...old, [key]: !old[key] }));
  }

  function openTab(id: string) {
    setActiveTab(id);
    const targetHash =
      id === VIRTUAL_TAB_ID
        ? virtualLabHash(selectedSimulationId)
        : `#${encodeURIComponent(id)}`;
    updateHash(targetHash, "push");
    scrollToTabs();
  }

  const tabs: { id: string; label: string; icon: LucideIcon }[] = [
    { id: "lessons", label: "Lessons", icon: BookOpen },
    { id: "virtual", label: "Virtual Lab", icon: FlaskConical },
    { id: "quiz", label: "Quiz Arena", icon: ClipboardCheck },
    { id: "progress", label: "Progress", icon: TrendingUp },
    ...extraTabs.map((tab) => ({
      id: tab.id,
      label: tab.label,
      icon: tab.icon ?? Microscope,
    })),
  ];

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="relative isolate overflow-hidden rounded-[2rem] border border-[#e8e3d9] bg-white px-6 py-9 shadow-[0_10px_40px_rgba(36,39,34,0.04)] sm:px-10 md:py-12">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: `linear-gradient(135deg, #ffffff 0%, ${lab.accentSoft} 60%, #f7f3ea 100%)`,
          }}
        />
        <div
          className="absolute -right-16 -top-16 -z-10 h-72 w-72 rounded-full border opacity-30"
          style={{ borderColor: lab.accent }}
        />
        <div
          className="absolute -right-4 top-10 -z-10 h-44 w-44 rounded-full border opacity-20"
          style={{ borderColor: lab.accent }}
        />
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em]" style={{ color: lab.accentDeep }}>
              <span className="h-px w-8" style={{ backgroundColor: lab.accent }} />
              Spatial Science Lab / Laboratory {lab.code}
            </div>
            <div className="mt-6 flex items-center gap-4">
              <span
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border bg-white/80"
                style={{ borderColor: `${lab.accent}33`, color: lab.accent }}
              >
                <HeroIcon size={28} strokeWidth={1.6} />
              </span>
              <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#242722] sm:text-5xl">
                {lab.name}
              </h1>
            </div>
            <p className="mt-4 font-serif text-xl italic" style={{ color: lab.accentDeep }}>
              {lab.tagline}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[#6f6f67]">
              {lab.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs font-medium text-[#66675f]">
              <span className="rounded-full border border-[#e4ded1] bg-white/80 px-3.5 py-2">
                {lab.lessons.length} structured lessons
              </span>
              <span className="rounded-full border border-[#e4ded1] bg-white/80 px-3.5 py-2">
                {lab.stageInfo}
              </span>
              <span className="rounded-full border border-[#d9e3d5] bg-[#f2f6f0] px-3.5 py-2 text-[#4c6348]">
                Safe virtual experiments · Quizzes · Progress
              </span>
            </div>
          </div>

          <div className="w-full shrink-0 rounded-2xl border border-[#e9e4d9] bg-white/85 p-5 shadow-sm backdrop-blur lg:w-64">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#77766f]">Course progress</span>
              <strong style={{ color: lab.accentDeep }}>{percent}%</strong>
            </div>
            <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[#eeeae2]">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${percent}%`, backgroundColor: lab.accent }}
              />
            </div>
            <p className="mt-2 text-xs text-[#77766f]">
              {completed.length} of {lab.lessons.length} lessons completed
            </p>
            <div className="mt-4 flex items-center gap-2 border-t border-[#efebe2] pt-4 text-xs text-[#77766f]">
              <ShieldCheck size={15} style={{ color: lab.accent }} />
              Progress is saved on this device
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <nav
        id="lab-tabs"
        aria-label={`${lab.name} sections`}
        className="flex scroll-mt-24 flex-wrap gap-2 rounded-2xl border border-[#e8e2d7] bg-white p-2 shadow-sm"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const selected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => openTab(tab.id)}
              className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                selected
                  ? "bg-[#242722] text-white shadow-sm"
                  : "text-[#5c5d55] hover:bg-[#f6f3ec]"
              }`}
            >
              <Icon size={16} style={{ color: selected ? "#e5d3ab" : lab.accent }} />
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Lessons */}
      {activeTab === "lessons" && activeLesson && (
        <div className="grid gap-6 lg:grid-cols-[310px_1fr]">
          <aside className="h-fit overflow-hidden rounded-3xl border border-[#e8e2d7] bg-white lg:sticky lg:top-24">
            <div className="border-b border-[#efebe2] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#2d302b]">Learning pathway</p>
                  <p className="mt-1 text-xs text-[#8a887f]">
                    {filteredLessons.length} of {lab.lessons.length} lessons
                  </p>
                </div>
                <GraduationCap size={18} style={{ color: lab.accent }} />
              </div>
              <div className="relative mt-4">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9b998f]"
                />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search lessons..."
                  aria-label="Search lessons"
                  className="w-full rounded-xl border border-[#e6e1d6] bg-[#fbfaf7] py-2.5 pl-9 pr-3 text-sm outline-none focus:border-[#a58a55]"
                />
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {levels.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setLevel(item)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                      level === item
                        ? "bg-[#242722] text-white"
                        : "bg-[#f4f1ea] text-[#6c6c64] hover:bg-[#ece7dc]"
                    }`}
                  >
                    {item === "All levels" ? "All" : item}
                  </button>
                ))}
              </div>
            </div>
            <div className="max-h-[620px] overflow-y-auto p-2">
              {filteredLessons.map((lesson, index) => {
                const selected = lesson.id === activeLesson.id;
                const done = completed.includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => openLesson(lesson.id)}
                    className={`mb-1 flex w-full items-start gap-3 rounded-2xl p-3 text-left transition ${
                      selected ? "bg-[#f4f1e9]" : "hover:bg-[#faf9f6]"
                    }`}
                  >
                    <span className="mt-0.5">
                      {done ? (
                        <CheckCircle2 size={18} style={{ color: lab.accent }} />
                      ) : (
                        <Circle size={18} className="text-[#c8c3b9]" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#a09d93]">
                        Lesson {String(index + 1).padStart(2, "0")} · {lesson.level}
                      </span>
                      <span className="mt-1 block text-sm font-medium leading-5 text-[#2f322c]">
                        {lesson.title}
                      </span>
                      <span className="mt-1 block text-xs text-[#8a887f]">{lesson.stage}</span>
                    </span>
                    <ChevronRight size={15} className="mt-2 shrink-0 text-[#b0aca1]" />
                  </button>
                );
              })}
              {filteredLessons.length === 0 && (
                <p className="p-5 text-sm leading-6 text-[#77766f]">
                  No lessons match this search. Try another term or level.
                </p>
              )}
            </div>
          </aside>

          <article
            id="lesson-content"
            className="min-w-0 scroll-mt-24 overflow-hidden rounded-3xl border border-[#e8e2d7] bg-white shadow-[0_6px_24px_rgba(36,39,34,0.03)]"
          >
            <div className="h-1.5" style={{ backgroundColor: lab.accent }} />
            <div className="p-5 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="rounded-full px-3 py-1 text-xs font-semibold"
                  style={{ backgroundColor: lab.accentSoft, color: lab.accentDeep }}
                >
                  {activeLesson.level}
                </span>
                <span className="rounded-full bg-[#f4f1ea] px-3 py-1 text-xs text-[#6f6f67]">
                  {activeLesson.stage}
                </span>
                <span className="rounded-full bg-[#f4f1ea] px-3 py-1 text-xs text-[#6f6f67]">
                  {activeLesson.duration}
                </span>
                {completed.includes(activeLesson.id) && (
                  <span className="flex items-center gap-1 text-xs font-semibold" style={{ color: lab.accentDeep }}>
                    <CheckCircle2 size={14} /> Completed
                  </span>
                )}
              </div>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#242722]">
                {activeLesson.title}
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-8 text-[#62635c]">
                {activeLesson.summary}
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-[1.15fr_0.85fr]">
                <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#2f322c]">
                    <Target size={17} style={{ color: lab.accent }} />
                    Learning objectives
                  </div>
                  <p className="mt-1 text-xs text-[#8a887f]">
                    By the end of this lesson, you should be able to:
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {activeLesson.objectives.map((objective) => (
                      <li key={objective} className="flex gap-3 text-sm leading-6 text-[#5e6059]">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: lab.accent }}
                        />
                        {objective}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#e8e2d7] bg-white p-5">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#2f322c]">
                      <Sparkles size={17} style={{ color: lab.accent }} />
                      Practice in the virtual lab
                    </div>
                    <p className="mt-2 text-sm leading-6 text-[#77766f]">
                      Adjust variables, observe results and connect this lesson to a safe interactive model.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openVirtualLab(activeLesson.simulationId)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                    style={{ backgroundColor: lab.accentDeep }}
                  >
                    <FlaskConical size={16} />
                    Open virtual lab
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>

              <div className="mt-9 space-y-7">
                {activeLesson.sections.map((section, index) => (
                  <section key={section.heading}>
                    <h3 className="flex items-center gap-3 text-lg font-semibold text-[#2b2e29]">
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold"
                        style={{ backgroundColor: lab.accentSoft, color: lab.accentDeep }}
                      >
                        {index + 1}
                      </span>
                      {section.heading}
                    </h3>
                    <p className="mt-3 text-[15px] leading-8 text-[#5f6059]">{section.body}</p>
                    {section.formula && (
                      <div className="mt-3 overflow-x-auto rounded-xl border border-[#e8e0cf] bg-[#f8f4ec] px-4 py-3 font-mono text-sm text-[#5c4c30]">
                        {section.formula}
                      </div>
                    )}
                  </section>
                ))}
              </div>

              <div className="mt-9">
                <h3 className="text-lg font-semibold text-[#2b2e29]">Scientific vocabulary</h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {activeLesson.vocabulary.map((item) => (
                    <div
                      key={item.term}
                      className="rounded-2xl border border-[#ece7dc] bg-[#fcfbf8] p-4"
                    >
                      <p className="text-sm font-semibold text-[#2d302b]">{item.term}</p>
                      <p className="mt-1.5 text-sm leading-6 text-[#73746c]">{item.meaning}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-9">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-[#2b2e29]">
                  <Lightbulb size={19} style={{ color: lab.accent }} />
                  Worked examples
                </h3>
                <div className="mt-4 space-y-4">
                  {activeLesson.workedExamples.map((example) => (
                    <div
                      key={example.title}
                      className="rounded-2xl border border-[#e9e2d3] bg-[#faf6ee] p-5"
                    >
                      <p className="text-xs font-bold uppercase tracking-[0.16em]" style={{ color: lab.accentDeep }}>
                        {example.title}
                      </p>
                      <p className="mt-3 text-sm font-medium leading-7 text-[#373a34]">
                        {example.problem}
                      </p>
                      <ol className="mt-4 space-y-2">
                        {example.steps.map((step, index) => (
                          <li key={step} className="flex gap-3 text-sm leading-7 text-[#5f6059]">
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-semibold text-[#7d6b47]">
                              {index + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                      <p className="mt-4 rounded-xl border border-[#dce5d8] bg-white/70 px-4 py-3 text-sm leading-7 text-[#40583d]">
                        <strong>Answer:</strong> {example.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-9">
                <h3 className="text-lg font-semibold text-[#2b2e29]">Guided practice</h3>
                <div className="mt-4 space-y-4">
                  {activeLesson.guidedPractice.map((item, index) => {
                    const key = `${activeLesson.id}-practice-${index}`;
                    const showHint = revealed[`${key}-hint`];
                    const showSolution = revealed[key];
                    return (
                      <div
                        key={item.prompt}
                        className="rounded-2xl border border-[#e7e2d7] bg-white p-5"
                      >
                        <p className="text-sm leading-7 text-[#3d403a]">{item.prompt}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => toggleReveal(`${key}-hint`)}
                            className="inline-flex items-center gap-2 rounded-lg border border-[#e6dfd1] bg-[#fbf8f2] px-3.5 py-2 text-xs font-semibold text-[#79643f]"
                          >
                            {showHint ? <EyeOff size={14} /> : <Eye size={14} />}
                            {showHint ? "Hide hint" : "Show hint"}
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleReveal(key)}
                            className="inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition"
                            style={{
                              borderColor: `${lab.accent}55`,
                              color: lab.accentDeep,
                              backgroundColor: showSolution ? lab.accentSoft : "white",
                            }}
                          >
                            {showSolution ? <EyeOff size={14} /> : <Eye size={14} />}
                            {showSolution ? "Hide solution" : "Show solution"}
                          </button>
                        </div>
                        {showHint && (
                          <p className="mt-3 rounded-xl border border-[#eadfc9] bg-[#faf5ea] px-4 py-3 text-sm leading-6 text-[#6b5837]">
                            <strong>Hint:</strong> {item.hint}
                          </p>
                        )}
                        {showSolution && (
                          <p className="mt-3 rounded-xl border border-[#dce5d8] bg-[#f2f6f0] px-4 py-3 text-sm leading-7 text-[#40583d]">
                            <strong>Solution:</strong> {item.solution}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <LessonQuizBlock
                labId={lab.id}
                lesson={activeLesson}
                accent={lab.accent}
                accentSoft={lab.accentSoft}
                accentDeep={lab.accentDeep}
              />

              <div className="mt-8 space-y-3 rounded-2xl border border-[#e6e0d3] bg-[#f7f4ee] p-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8b754d]">
                  Lesson key point
                </p>
                <p className="text-sm leading-7 text-[#4f514b]">
                  {activeLesson.objectives[activeLesson.objectives.length - 1]}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#efebe2] pt-6">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => stepLesson(-1)}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#e3ded3] bg-white px-4 py-3 text-sm font-semibold text-[#55564f] hover:border-[#cbbd9f]"
                  >
                    <ChevronLeft size={16} /> Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleComplete(activeLesson.id)}
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition"
                    style={{
                      backgroundColor: completed.includes(activeLesson.id) ? "#f0f5ef" : lab.accentDeep,
                      color: completed.includes(activeLesson.id) ? "#456b4c" : "white",
                      border: completed.includes(activeLesson.id)
                        ? "1px solid #d9e4d7"
                        : "1px solid transparent",
                    }}
                  >
                    <CheckCircle2 size={17} />
                    {completed.includes(activeLesson.id)
                      ? "Mark as not completed"
                      : "Mark lesson complete"}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => stepLesson(1)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#242722] px-4 py-3 text-sm font-semibold text-white hover:bg-[#3d443b]"
                >
                  Next lesson <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </article>
        </div>
      )}

      {/* Virtual lab */}
      {activeTab === VIRTUAL_TAB_ID && (
        <div>
          {typeof virtualLab === "function"
            ? virtualLab({
                selectedSimulationId,
                onSimulationSelect: selectSimulation,
              })
            : virtualLab}
        </div>
      )}

      {/* Quiz arena */}
      {activeTab === "quiz" && (
        <QuizArena lab={lab} best={quizBest} />
      )}

      {/* Progress */}
      {activeTab === "progress" && (
        <section className="space-y-6">
          <div className="rounded-3xl border border-[#e8e2d7] bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: lab.accent }}>
                  Progress dashboard
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#242722]">
                  Your {lab.shortName} journey
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-[#77766f]">
                  Track lesson completion and quiz performance. Your progress is stored safely in this browser.
                </p>
              </div>
              <button
                type="button"
                onClick={resetProgress}
                className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#e3ded3] bg-white px-4 py-2.5 text-xs font-semibold text-[#6f6b62] hover:border-[#cbbd9f]"
              >
                <RefreshCw size={14} /> Reset progress
              </button>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#ece7dc] bg-[#fbfaf7] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8d8a81]">Lessons completed</p>
                <p className="mt-2 text-4xl font-semibold tabular-nums" style={{ color: lab.accentDeep }}>
                  {completed.length}/{lab.lessons.length}
                </p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#eeeae2]">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${percent}%`, backgroundColor: lab.accent }}
                  />
                </div>
                <p className="mt-2 text-xs text-[#77766f]">{percent}% of lessons completed</p>
              </div>
              <div className="rounded-2xl border border-[#ece7dc] bg-[#fbfaf7] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8d8a81]">Quiz arena best</p>
                <p className="mt-2 text-4xl font-semibold tabular-nums" style={{ color: lab.accentDeep }}>
                  {quizBest === null ? "—" : `${quizBest}%`}
                </p>
                <p className="mt-2 text-xs leading-5 text-[#77766f]">
                  {quizBest === null
                    ? "Try the Quiz Arena to set your first score."
                    : `${labSummary.quizAttempts} recorded ${labSummary.quizAttempts === 1 ? "attempt" : "attempts"} · average ${labSummary.averageQuizPercent ?? "—"}%`}
                </p>
              </div>
              <div className="rounded-2xl border border-[#ece7dc] bg-[#fbfaf7] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8d8a81]">Study badges</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${completed.length >= 1 ? "bg-[#e9f1e7] text-[#456b4c]" : "bg-[#f1eee7] text-[#99968c]"}`}>
                    First step
                  </span>
                  <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${percent >= 50 ? "bg-[#e9f1e7] text-[#456b4c]" : "bg-[#f1eee7] text-[#99968c]"}`}>
                    Halfway
                  </span>
                  <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${percent === 100 ? "bg-[#f5ecd8] text-[#7a6132]" : "bg-[#f1eee7] text-[#99968c]"}`}>
                    Lab complete
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#77766f]">
                  Complete lessons to unlock badges as you go.
                </p>
              </div>
              <div className="rounded-2xl border border-[#ece7dc] bg-[#fbfaf7] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8d8a81]">Resume learning</p>
                {resumeTarget ? (
                  resumeTarget.labId === lab.id && lab.lessons.some((lesson) => lesson.id === resumeTarget.lessonId) ? (
                    <button
                      type="button"
                      onClick={() => openLesson(resumeTarget.lessonId)}
                      className="mt-2 inline-flex items-center gap-2 text-sm font-semibold"
                      style={{ color: lab.accentDeep }}
                    >
                      <Play size={15} />
                      {lab.lessons.find((lesson) => lesson.id === resumeTarget.lessonId)?.title}
                    </button>
                  ) : (
                    <Link
                      href={`/labs/${resumeTarget.labId}#${resumeTarget.lessonId}`}
                      className="mt-2 inline-flex items-center gap-2 text-sm font-semibold"
                      style={{ color: lab.accentDeep }}
                    >
                      <Play size={15} /> Continue in {resumeTarget.labId}
                    </Link>
                  )
                ) : (
                  <p className="mt-2 text-xs leading-5 text-[#77766f]">
                    Open a lesson to set a resume point. Your progress is saved in this browser.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#e8e2d7] bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold text-[#2b2e29]">Topic mastery</h3>
                <p className="mt-1 text-xs leading-5 text-[#77766f]">
                  Mastery combines lesson completion (40%) with your recorded quiz accuracy (60%). No activity is shown as “Not started” rather than estimated.
                </p>
              </div>
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {labSummary.topics.map((topic) => (
                <button
                  key={topic.lessonId}
                  type="button"
                  onClick={() => openLesson(topic.lessonId)}
                  className="rounded-2xl border border-[#eee9df] bg-[#fcfbf8] p-4 text-left transition hover:border-[#cbbd9f]"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-[#30332d]">{topic.title}</span>
                    <span className="shrink-0 text-xs font-semibold" style={{ color: lab.accentDeep }}>
                      {topic.mastery}% · {topic.label}
                    </span>
                  </span>
                  <span className="mt-2 block h-2 overflow-hidden rounded-full bg-[#eeeae2]">
                    <span
                      className="block h-full rounded-full transition-all"
                      style={{ width: `${topic.mastery}%`, backgroundColor: lab.accent }}
                    />
                  </span>
                  <span className="mt-2 block text-[11px] text-[#8a887f]">
                    {topic.attempts > 0
                      ? `${topic.attempts} quiz ${topic.attempts === 1 ? "attempt" : "attempts"} · ${Math.round((topic.accuracy ?? 0) * 100)}% accuracy`
                      : topic.completed
                        ? "Lesson completed; no quiz evidence yet"
                        : "Not started"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#e8e2d7] bg-white p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-[#2b2e29]">Recent quiz history</h3>
            {recentAttempts.length === 0 ? (
              <p className="mt-3 rounded-2xl border border-dashed border-[#ddd5c7] p-5 text-sm leading-6 text-[#77766f]">
                No quiz attempts have been recorded for this laboratory yet. Complete a lesson knowledge check or start the Quiz Arena; scores are recorded only after you check answers.
              </p>
            ) : (
              <div className="mt-4 overflow-x-auto rounded-2xl border border-[#eee9df]">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead className="bg-[#fbfaf7] text-xs uppercase tracking-wider text-[#8d8a81]">
                    <tr>
                      <th className="px-4 py-3 font-semibold">When</th>
                      <th className="px-4 py-3 font-semibold">Mode</th>
                      <th className="px-4 py-3 font-semibold">Score</th>
                      <th className="px-4 py-3 font-semibold">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentAttempts.map((attempt) => (
                      <tr key={attempt.id} className="border-t border-[#f0ece4]">
                        <td className="px-4 py-3 text-xs text-[#6f7068]">
                          {new Date(attempt.completedAt).toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-xs text-[#55564f]">
                          {attempt.mode === "arena"
                            ? "Quiz Arena"
                            : attempt.lessonId
                              ? `Lesson: ${lab.lessons.find((lesson) => lesson.id === attempt.lessonId)?.title ?? attempt.lessonId}`
                              : "Lesson quiz"}
                        </td>
                        <td className="px-4 py-3 font-semibold text-[#33352f]">
                          {attempt.score}/{attempt.total} ({attempt.percent}%)
                        </td>
                        <td className="px-4 py-3 text-xs text-[#77766f]">
                          {attempt.answers.filter((answer) => !answer.correct).length === 0
                            ? "All checked answers correct"
                            : `${attempt.answers.filter((answer) => !answer.correct).length} to review`}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-[#e8e2d7] bg-white p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-[#2b2e29]">Lesson checklist</h3>
            <div className="mt-4 grid gap-2 md:grid-cols-2">
              {lab.lessons.map((lesson, index) => {
                const done = completed.includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => openLesson(lesson.id)}
                    className="flex items-center gap-3 rounded-2xl border border-[#eee9df] bg-[#fcfbf8] p-4 text-left transition hover:border-[#cbbd9f]"
                  >
                    {done ? (
                      <CheckCircle2 size={19} style={{ color: lab.accent }} />
                    ) : (
                      <Circle size={19} className="text-[#c8c3b9]" />
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-[#96938a]">
                        Lesson {String(index + 1).padStart(2, "0")} · {lesson.level}
                      </span>
                      <span className="mt-0.5 block text-sm font-medium text-[#30332d]">{lesson.title}</span>
                    </span>
                    <ChevronRight size={15} className="text-[#b0aca1]" />
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Extra tabs */}
      {extraTabs.map((tab) =>
        activeTab === tab.id ? (
          <div key={tab.id} id={tab.id} className="scroll-mt-24">
            {tab.element}
          </div>
        ) : null
      )}
    </div>
  );
}

function LessonQuizBlock({
  labId,
  lesson,
  accent,
  accentSoft,
  accentDeep,
}: {
  labId: string;
  lesson: Lesson;
  accent: string;
  accentSoft: string;
  accentDeep: string;
}) {
  const [selected, setSelected] = useState<Record<string, number | null>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [attemptRecorded, setAttemptRecorded] = useState(false);

  function checkQuestion(question: QuizQuestion, choice: number | null) {
    if (choice === null) return;
    const correct = choice === question.answer;
    const difficulty = getQuestionDifficulty(question, lesson.level);
    saveQuestionResult({
      labId,
      lessonId: lesson.id,
      questionId: question.id,
      chosen: choice,
      correct,
      difficulty,
    });
    const nextChecked = { ...checked, [question.id]: true };
    setChecked(nextChecked);
    if (!attemptRecorded && lesson.quiz.every((item) => nextChecked[item.id])) {
      setAttemptRecorded(true);
      const answers = lesson.quiz.map((item) => {
        const chosen = selected[item.id];
        const chosenIndex = typeof chosen === "number" ? chosen : item.answer;
        return {
          questionId: item.id,
          lessonId: lesson.id,
          chosen: chosenIndex,
          correct: chosenIndex === item.answer,
          difficulty: getQuestionDifficulty(item, lesson.level),
        };
      });
      saveQuizAttempt(
        {
          labId,
          mode: "lesson",
          lessonId: lesson.id,
          score: answers.filter((answer) => answer.correct).length,
          total: lesson.quiz.length,
          completedAt: new Date().toISOString(),
          answers,
        },
        { updateQuestionStats: false },
      );
    }
  }

  return (
    <div className="mt-9 rounded-2xl border border-[#e8e2d7] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-[#2b2e29]">Knowledge check</h3>
          <p className="mt-1 text-xs text-[#8a887f]">
            Answer both questions and read the explanations.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSelected({});
            setChecked({});
            setAttemptRecorded(false);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8b7043]"
        >
          <RotateCcw size={13} /> Reset answers
        </button>
      </div>

      <div className="mt-5 space-y-5">
        {lesson.quiz.map((question, qIndex) => {
          const choice = selected[question.id] ?? null;
          const isChecked = Boolean(checked[question.id]);
          return (
            <div key={question.id} className="rounded-2xl border border-[#eee9df] bg-[#fcfbf8] p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-semibold leading-6 text-[#30332d]">
                  {qIndex + 1}. {question.question}
                </p>
                <span className="rounded-full bg-[#f1ede4] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#7d745f]">
                  {getQuestionDifficulty(question, lesson.level)}
                </span>
              </div>
              <div className="mt-3 grid gap-2">
                {question.options.map((option, index) => {
                  const right = isChecked && index === question.answer;
                  const wrong = isChecked && choice === index && index !== question.answer;
                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={isChecked}
                      onClick={() =>
                        setSelected((old) => ({ ...old, [question.id]: index }))
                      }
                      className={`flex items-start gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition ${
                        right
                          ? "border-[#6d9272] bg-[#edf4ed] text-[#355c3c]"
                          : wrong
                            ? "border-[#c98c7c] bg-[#fbefeb] text-[#874a3d]"
                            : choice === index
                              ? "border-[#a58a55] bg-[#f8f4eb]"
                              : "border-[#e8e3d9] bg-white hover:border-[#c7b797]"
                      }`}
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black/5 text-xs">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="leading-6">{option}</span>
                    </button>
                  );
                })}
              </div>
              {!isChecked ? (
                <button
                  type="button"
                  disabled={choice === null}
                  onClick={() => checkQuestion(question, choice)}
                  className="mt-3 rounded-lg px-4 py-2.5 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
                  style={{ backgroundColor: accentDeep }}
                >
                  Check answer
                </button>
              ) : (
                <div className="mt-3 rounded-xl border border-[#e7e2d7] bg-white p-4">
                  <p className="text-sm font-semibold" style={{ color: choice === question.answer ? "#3e6a46" : "#8b5a3c" }}>
                    {choice === question.answer ? "Correct — well done." : "Not quite. Review the explanation."}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[#66675f]">{question.explanation}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setChecked((old) => ({ ...old, [question.id]: false }));
                      setSelected((old) => ({ ...old, [question.id]: null }));
                      setAttemptRecorded(false);
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold"
                    style={{ color: accent }}
                  >
                    <RotateCcw size={13} /> Try again
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div
        className="mt-4 hidden"
        style={{ backgroundColor: accentSoft }}
        aria-hidden="true"
      />
    </div>
  );
}

type BankQuestion = QuizQuestion & {
  lessonTitle: string;
  lessonId: string;
  difficulty: ReturnType<typeof getQuestionDifficulty>;
};

function QuizArena({ lab, best }: { lab: LabData; best: number | null }) {
  const bank = useMemo<BankQuestion[]>(
    () =>
      lab.lessons.flatMap((lesson) =>
        lesson.quiz.map((question) => ({
          ...question,
          lessonTitle: lesson.title,
          lessonId: lesson.id,
          difficulty: getQuestionDifficulty(question, lesson.level),
        }))
      ),
    [lab.lessons]
  );

  const [phase, setPhase] = useState<"idle" | "active" | "done">("idle");
  const [questions, setQuestions] = useState<BankQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [review, setReview] = useState<{ question: BankQuestion; chosen: number; correct: boolean }[]>([]);

  function start() {
    const shuffled = [...bank].sort(() => Math.random() - 0.5).slice(0, Math.min(10, bank.length));
    setQuestions(shuffled);
    setCurrent(0);
    setChoice(null);
    setChecked(false);
    setScore(0);
    setReview([]);
    setPhase("active");
  }

  function check() {
    if (choice === null) return;
    const question = questions[current];
    const correct = choice === question.answer;
    setChecked(true);
    if (correct) setScore((old) => old + 1);
    setReview((old) => [...old, { question, chosen: choice, correct }]);
  }

  function next() {
    if (current < questions.length - 1) {
      setCurrent((old) => old + 1);
      setChoice(null);
      setChecked(false);
    } else {
      const answers = review.map((item) => ({
        questionId: item.question.id,
        lessonId: item.question.lessonId,
        chosen: item.chosen,
        correct: item.correct,
        difficulty: item.question.difficulty,
      }));
      saveQuizAttempt({
        labId: lab.id,
        mode: "arena",
        score,
        total: questions.length,
        completedAt: new Date().toISOString(),
        answers,
      });
      setPhase("done");
    }
  }

  if (phase === "idle") {
    return (
      <section className="rounded-3xl border border-[#e8e2d7] bg-white p-7 text-center sm:p-10">
        <span
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl"
          style={{ backgroundColor: lab.accentSoft, color: lab.accentDeep }}
        >
          <Award size={30} strokeWidth={1.5} />
        </span>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: lab.accent }}>
          Quiz arena
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#242722]">
          Test your {lab.shortName} understanding
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#77766f]">
          Ten questions drawn from across the laboratory, each with an explanation. Aim for accuracy and review any mistakes to strengthen your understanding.
        </p>
        <div className="mx-auto mt-6 flex max-w-md flex-wrap justify-center gap-3 text-xs text-[#77766f]">
          <span className="rounded-full border border-[#e7e1d5] bg-[#fbfaf7] px-3 py-2">
            {bank.length} questions in the bank
          </span>
          <span className="rounded-full border border-[#e7e1d5] bg-[#fbfaf7] px-3 py-2">
            Best score: {best === null ? "not attempted" : `${best}%`}
          </span>
        </div>
        <button
          type="button"
          onClick={start}
          className="mt-7 inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white transition hover:opacity-90"
          style={{ backgroundColor: lab.accentDeep }}
        >
          <Play size={16} /> Start quiz
        </button>
      </section>
    );
  }

  if (phase === "active") {
    const question = questions[current];
    const isCorrect = checked && choice === question.answer;
    return (
      <section className="rounded-3xl border border-[#e8e2d7] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: lab.accent }}>
              {question.lessonTitle} · {question.difficulty}
            </p>
            <p className="mt-1 text-sm text-[#77766f]">
              Question {current + 1} of {questions.length}
            </p>
          </div>
          <span className="rounded-full bg-[#f4f1ea] px-3.5 py-1.5 text-xs font-semibold text-[#55564f]">
            Score {score}/{current + (checked ? 1 : 0)}
          </span>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#eeeae2]">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${((current + (checked ? 1 : 0)) / questions.length) * 100}%`,
              backgroundColor: lab.accent,
            }}
          />
        </div>

        <h3 className="mt-6 text-xl font-semibold leading-8 text-[#282b26]">
          {question.question}
        </h3>
        <div className="mt-5 grid gap-2.5">
          {question.options.map((option, index) => {
            const right = checked && index === question.answer;
            const wrong = checked && choice === index && index !== question.answer;
            return (
              <button
                key={option}
                type="button"
                disabled={checked}
                onClick={() => setChoice(index)}
                className={`flex items-start gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition ${
                  right
                    ? "border-[#6d9272] bg-[#edf4ed] text-[#355c3c]"
                    : wrong
                      ? "border-[#c98c7c] bg-[#fbefeb] text-[#874a3d]"
                      : choice === index
                        ? "border-[#a58a55] bg-[#f8f4eb]"
                        : "border-[#e8e3d9] bg-white hover:border-[#c7b797]"
                }`}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black/5 text-xs">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="leading-6">{option}</span>
              </button>
            );
          })}
        </div>

        {!checked ? (
          <button
            type="button"
            disabled={choice === null}
            onClick={check}
            className="mt-6 rounded-xl px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
            style={{ backgroundColor: lab.accentDeep }}
          >
            Check answer
          </button>
        ) : (
          <div className="mt-6 rounded-2xl border border-[#e7e2d7] bg-[#fbfaf7] p-5">
            <p className="text-sm font-semibold" style={{ color: isCorrect ? "#3e6a46" : "#8b5a3c" }}>
              {isCorrect ? "Correct." : "Not quite."}
            </p>
            <p className="mt-2 text-sm leading-7 text-[#5f6059]">{question.explanation}</p>
            <button
              type="button"
              onClick={next}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#242722] px-5 py-3 text-sm font-semibold text-white"
            >
              {current < questions.length - 1 ? "Next question" : "View results"}
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </section>
    );
  }

  const finalPercent = questions.length ? Math.round((score / questions.length) * 100) : 0;
  return (
    <section className="rounded-3xl border border-[#e8e2d7] bg-white p-6 sm:p-8">
      <div className="text-center">
        <span
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl"
          style={{ backgroundColor: lab.accentSoft, color: lab.accentDeep }}
        >
          <Award size={30} strokeWidth={1.5} />
        </span>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#242722]">
          Quiz complete
        </h2>
        <p className="mt-2 text-sm text-[#77766f]">
          You scored <strong style={{ color: lab.accentDeep }}>{score}</strong> out of {questions.length} ({finalPercent}%).
          {best !== null && ` Best recorded score: ${Math.max(best, finalPercent)}%.`}
        </p>
      </div>

      <div className="mt-7 space-y-3">
        {review.map((item, index) => (
          <div
            key={`${item.question.id}-${index}`}
            className={`rounded-2xl border p-4 ${
              item.correct ? "border-[#d9e4d7] bg-[#f4f8f3]" : "border-[#efd6cf] bg-[#fcf3f0]"
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8d8a81]">
              {item.question.lessonTitle} · {item.question.difficulty}
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#30332d]">{item.question.question}</p>
            <p className="mt-2 text-sm leading-6 text-[#62635c]">
              <strong>Correct answer:</strong> {item.question.options[item.question.answer]}
              {!item.correct && (
                <>
                  {" "}· <strong>Your answer:</strong> {item.question.options[item.chosen]}
                </>
              )}
            </p>
            <p className="mt-1.5 text-sm leading-6 text-[#6f7068]">{item.question.explanation}</p>
          </div>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={start}
          className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white"
          style={{ backgroundColor: lab.accentDeep }}
        >
          <RotateCcw size={16} /> Try another quiz
        </button>
      </div>
    </section>
  );
}
