"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  BrainCircuit,
  Calculator,
  CheckCircle2,
  Dna,
  FlaskConical,
  History,
  Play,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import type { LabData, LabId } from "@/data/labs/types";
import { aiLab } from "@/data/labs/ai";
import { biologyLab } from "@/data/labs/biology";
import { chemistryLab } from "@/data/labs/chemistry";
import { mathematicsLab } from "@/data/labs/mathematics";
import { physicsLab } from "@/data/labs/physics";
import {
  computeLabSummary,
  getRecentQuizAttempts,
  getResumeTarget,
} from "@/lib/progress";
import { useProgress } from "@/lib/progress-store";
import ProgressExportButton from "@/components/ProgressExportButton";

const LABS: { data: LabData; icon: typeof Dna; href: string }[] = [
  { data: biologyLab, icon: Dna, href: "/labs/biology" },
  { data: chemistryLab, icon: FlaskConical, href: "/labs/chemistry" },
  { data: physicsLab, icon: Zap, href: "/labs/physics" },
  { data: mathematicsLab, icon: Calculator, href: "/labs/mathematics" },
  { data: aiLab, icon: BrainCircuit, href: "/labs/ai" },
];

const LAB_BY_ID = new Map<string, LabData>(LABS.map((item) => [item.data.id, item.data]));

export default function StudentDashboard() {
  const progress = useProgress();
  const [masteryLabId, setMasteryLabId] = useState<LabId>("chemistry");

  const summaries = LABS.map((item) => ({
    ...item,
    summary: computeLabSummary(progress, item.data.id, item.data.lessons),
  }));
  const totalLessons = summaries.reduce((sum, item) => sum + item.summary.totalLessons, 0);
  const completedLessons = summaries.reduce(
    (sum, item) => sum + item.summary.completedLessons,
    0,
  );
  const overallPercent = totalLessons
    ? Math.round((completedLessons / totalLessons) * 100)
    : 0;
  const recentAttempts = getRecentQuizAttempts(progress, undefined, 12);
  const resume = getResumeTarget(progress);
  const resumeLab = resume ? LAB_BY_ID.get(resume.labId) : undefined;
  const resumeLesson = resumeLab?.lessons.find((lesson) => lesson.id === resume?.lessonId);
  const masterySummary = summaries.find((item) => item.data.id === masteryLabId);

  const incorrectItems = useMemo(() => {
    const items: {
      attemptId: string;
      labId: string;
      labName: string;
      lessonId: string;
      lessonTitle: string;
      question: string;
      chosen: string;
      correct: string;
      explanation: string;
      at: string;
    }[] = [];
    for (const attempt of [...progress.quizAttempts].reverse()) {
      const lab = LAB_BY_ID.get(attempt.labId);
      if (!lab) continue;
      for (const answer of attempt.answers) {
        if (answer.correct) continue;
        const lesson = lab.lessons.find((item) => item.id === answer.lessonId);
        const question = lesson?.quiz.find((item) => item.id === answer.questionId);
        if (!lesson || !question) continue;
        items.push({
          attemptId: attempt.id,
          labId: lab.id,
          labName: lab.name,
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          question: question.question,
          chosen: question.options[answer.chosen] ?? "—",
          correct: question.options[question.answer] ?? "—",
          explanation: question.explanation,
          at: attempt.completedAt,
        });
        if (items.length >= 8) return items;
      }
    }
    return items;
  }, [progress.quizAttempts]);

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-[2rem] border border-[#e8e3d9] bg-white p-6 shadow-[0_10px_40px_rgba(36,39,34,0.04)] sm:p-9">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9b8050]">
              Student dashboard
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
              Your learning journey
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#77766f]">
              Lesson completion, quiz history, topic mastery and resume points
              are recorded only from your own activity and stored in this
              browser. Nothing is estimated when you have not started a topic.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <ProgressExportButton progress={progress} labs={LABS.map((item) => item.data)} />
            <Link
              href="/labs"
              className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#242722] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#3d443b]"
            >
              <BookOpen size={16} /> Browse laboratories
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#ece7dc] bg-[#fbfaf7] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8d8a81]">
              Overall progress
            </p>
            <p className="mt-2 text-4xl font-semibold tabular-nums text-[#242722]">
              {overallPercent}%
            </p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#eeeae2]">
              <div
                className="h-full rounded-full bg-[#879783] transition-all"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-[#77766f]">
              {completedLessons} of {totalLessons} lessons completed
            </p>
          </div>
          <div className="rounded-2xl border border-[#ece7dc] bg-[#fbfaf7] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8d8a81]">
              Recorded quiz attempts
            </p>
            <p className="mt-2 text-4xl font-semibold tabular-nums text-[#242722]">
              {progress.quizAttempts.length}
            </p>
            <p className="mt-2 text-xs leading-5 text-[#77766f]">
              Includes lesson knowledge checks and Quiz Arena attempts.
            </p>
          </div>
          <div className="rounded-2xl border border-[#ece7dc] bg-[#fbfaf7] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8d8a81]">
              Strongest subject
            </p>
            <p className="mt-2 text-lg font-semibold text-[#242722]">
              {summaries.every((item) => item.summary.completedLessons === 0)
                ? "Not started yet"
                : [...summaries].sort(
                    (a, b) =>
                      b.summary.completedLessons / b.summary.totalLessons -
                      a.summary.completedLessons / a.summary.totalLessons,
                  )[0].data.shortName}
            </p>
            <p className="mt-2 text-xs leading-5 text-[#77766f]">
              Ranked by lesson completion percentage, not by a guess.
            </p>
          </div>
          <div className="rounded-2xl border border-[#ece7dc] bg-[#fbfaf7] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8d8a81]">
              Resume learning
            </p>
            {resume && resumeLesson ? (
              <Link
                href={`/labs/${resume.labId}#${resume.lessonId}`}
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#7a6132]"
              >
                <Play size={15} />
                {resumeLesson.title}
              </Link>
            ) : (
              <p className="mt-2 text-xs leading-5 text-[#77766f]">
                Open any lesson to set your resume point.
              </p>
            )}
            {resume && resumeLesson && (
              <p className="mt-2 text-xs text-[#8d8a81]">
                {resumeLab?.shortName} · last opened{" "}
                {new Date(resume.viewedAt).toLocaleDateString()}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {summaries.map(({ data, icon: Icon, href, summary }) => (
          <Link
            key={data.id}
            href={href}
            className="group rounded-3xl border border-[#e8e2d7] bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#cbb990] hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-2xl"
                style={{ backgroundColor: data.accentSoft, color: data.accentDeep }}
              >
                <Icon size={22} strokeWidth={1.7} />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#aaa69b]">
                {summary.completedLessons}/{summary.totalLessons} lessons
              </span>
            </div>
            <h2 className="mt-4 text-xl font-semibold tracking-tight">{data.name}</h2>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#eeeae2]">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${summary.percent}%`,
                  backgroundColor: data.accent,
                }}
              />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-[#77766f]">
              <span className="rounded-xl bg-[#fbfaf7] px-3 py-2">
                Progress <strong className="text-[#33352f]">{summary.percent}%</strong>
              </span>
              <span className="rounded-xl bg-[#fbfaf7] px-3 py-2">
                Arena best{" "}
                <strong className="text-[#33352f]">
                  {summary.bestScore === null ? "—" : `${summary.bestScore}%`}
                </strong>
              </span>
              <span className="rounded-xl bg-[#fbfaf7] px-3 py-2">
                Attempts <strong className="text-[#33352f]">{summary.quizAttempts}</strong>
              </span>
              <span className="rounded-xl bg-[#fbfaf7] px-3 py-2">
                Avg quiz{" "}
                <strong className="text-[#33352f]">
                  {summary.averageQuizPercent === null
                    ? "—"
                    : `${summary.averageQuizPercent}%`}
                </strong>
              </span>
            </div>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold" style={{ color: data.accentDeep }}>
              {summary.completedLessons === 0 ? "Start laboratory" : "Continue laboratory"}
              <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}

        <aside className="rounded-3xl border border-[#e8e2d7] bg-white p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#9b8050]">
            <Target size={15} /> Topic mastery
          </div>
          <h2 className="mt-3 text-xl font-semibold tracking-tight">
            Inspect mastery by topic
          </h2>
          <p className="mt-2 text-xs leading-5 text-[#77766f]">
            Mastery = 40% completion + 60% recorded quiz accuracy. Topics with
            no evidence show 0% (“Not started”).
          </p>
          <label className="mt-4 block text-xs font-medium text-[#6f6f67]">
            Laboratory
            <select
              value={masteryLabId}
              onChange={(event) => setMasteryLabId(event.target.value as LabId)}
              className="mt-1.5 w-full rounded-xl border border-[#e3ded3] bg-[#fbfaf7] px-3 py-2.5 text-sm text-[#33352f] outline-none focus:border-[#a58a55]"
            >
              {LABS.map((item) => (
                <option key={item.data.id} value={item.data.id}>
                  {item.data.name}
                </option>
              ))}
            </select>
          </label>
          <div className="mt-4 space-y-3">
            {masterySummary?.summary.topics.map((topic) => (
              <Link
                key={topic.lessonId}
                href={`/labs/${masteryLabId}#${topic.lessonId}`}
                className="block rounded-xl border border-[#eee9df] bg-[#fcfbf8] p-3 transition hover:border-[#cbbd9f]"
              >
                <span className="flex items-center justify-between gap-2 text-xs font-medium text-[#33352f]">
                  <span>{topic.title}</span>
                  <span className="shrink-0 text-[#7a6132]">{topic.mastery}%</span>
                </span>
                <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-[#eeeae2]">
                  <span
                    className="block h-full rounded-full"
                    style={{
                      width: `${topic.mastery}%`,
                      backgroundColor: masterySummary.data.accent,
                    }}
                  />
                </span>
                <span className="mt-1.5 block text-[10px] text-[#8a887f]">
                  {topic.label}
                  {topic.attempts > 0
                    ? ` · ${Math.round((topic.accuracy ?? 0) * 100)}% quiz accuracy`
                    : ""}
                </span>
              </Link>
            ))}
          </div>
        </aside>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-3xl border border-[#e8e2d7] bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2 text-lg font-semibold text-[#2b2e29]">
            <History size={19} className="text-[#9b8050]" /> Recent quiz history
          </div>
          {recentAttempts.length === 0 ? (
            <p className="mt-4 rounded-2xl border border-dashed border-[#ddd5c7] p-5 text-sm leading-6 text-[#77766f]">
              No quiz attempts recorded yet. Complete a lesson knowledge check
              or start a Quiz Arena; attempts appear here with their real score
              and date.
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto rounded-2xl border border-[#eee9df]">
              <table className="w-full min-w-[500px] text-left text-sm">
                <thead className="bg-[#fbfaf7] text-xs uppercase tracking-wider text-[#8d8a81]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Date</th>
                    <th className="px-4 py-3 font-semibold">Subject</th>
                    <th className="px-4 py-3 font-semibold">Mode</th>
                    <th className="px-4 py-3 font-semibold">Score</th>
                  </tr>
                </thead>
                <tbody>
                  {recentAttempts.map((attempt) => (
                    <tr key={attempt.id} className="border-t border-[#f0ece4]">
                      <td className="px-4 py-3 text-xs text-[#77766f]">
                        {new Date(attempt.completedAt).toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-xs text-[#444740]">
                        {LAB_BY_ID.get(attempt.labId)?.shortName ?? attempt.labId}
                      </td>
                      <td className="px-4 py-3 text-xs text-[#77766f]">
                        {attempt.mode === "arena" ? "Quiz Arena" : "Lesson check"}
                      </td>
                      <td className="px-4 py-3 font-semibold text-[#33352f]">
                        {attempt.score}/{attempt.total} ({attempt.percent}%)
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="rounded-3xl border border-[#e8e2d7] bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2 text-lg font-semibold text-[#2b2e29]">
            <Award size={19} className="text-[#9b8050]" /> Review incorrect answers
          </div>
          {incorrectItems.length === 0 ? (
            <p className="mt-4 rounded-2xl border border-dashed border-[#ddd5c7] p-5 text-sm leading-6 text-[#77766f]">
              No incorrect answers have been recorded yet. When you check a
              wrong answer, its explanation and a link back to the lesson
              appear here.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {incorrectItems.map((item) => (
                <div
                  key={`${item.attemptId}-${item.lessonId}-${item.question}`}
                  className="rounded-2xl border border-[#efd6cf] bg-[#fcf3f0] p-4"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8d6a5f]">
                    {item.labName} · {item.lessonTitle}
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-6 text-[#30332d]">
                    {item.question}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-[#7d493e]">
                    <strong>Your answer:</strong> {item.chosen}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#40583d]">
                    <strong>Correct answer:</strong> {item.correct}
                  </p>
                  <p className="mt-1.5 text-xs leading-5 text-[#66675f]">
                    {item.explanation}
                  </p>
                  <Link
                    href={`/labs/${item.labId}#${item.lessonId}`}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7a6132]"
                  >
                    Review lesson <ArrowRight size={12} />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="rounded-3xl border border-[#e8e2d7] bg-white p-6 sm:p-8">
        <div className="flex items-center gap-2 text-lg font-semibold text-[#2b2e29]">
          <TrendingUp size={19} className="text-[#9b8050]" /> Suggested next steps
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {summaries
            .flatMap((item) =>
              item.summary.topics
                .filter((topic) => !topic.completed)
                .slice(0, 1)
                .map((topic) => ({ item, topic })),
            )
            .slice(0, 3)
            .map(({ item, topic }) => (
              <Link
                key={`${item.data.id}-${topic.lessonId}`}
                href={`/labs/${item.data.id}#${topic.lessonId}`}
                className="rounded-2xl border border-[#eee9df] bg-[#fcfbf8] p-4 transition hover:border-[#cbbd9f]"
              >
                <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide" style={{ color: item.data.accentDeep }}>
                  <CheckCircle2 size={14} /> Next in {item.data.shortName}
                </span>
                <span className="mt-2 block text-sm font-medium text-[#30332d]">
                  {topic.title}
                </span>
                <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7a6132]">
                  Open lesson <ArrowRight size={12} />
                </span>
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
