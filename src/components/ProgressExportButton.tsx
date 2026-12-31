"use client";

import { Download } from "lucide-react";
import type { LabData } from "@/data/labs/types";
import type { ProgressState } from "@/lib/progress";

export default function ProgressExportButton({
  progress,
  labs,
}: {
  progress: ProgressState;
  labs: LabData[];
}) {
  function exportProgress() {
    const lessons = labs.flatMap((lab) =>
      lab.lessons.map((lesson) => {
        const key = `${lab.id}:${lesson.id}`;
        const completion = progress.completedLessons[key];
        return {
          labId: lab.id,
          laboratory: lab.name,
          lessonId: lesson.id,
          lesson: lesson.title,
          level: lesson.level,
          completed: Boolean(completion),
          completedAt: completion?.completedAt ?? null,
          lastViewedAt: progress.lessonViews[key] ?? null,
        };
      }),
    );

    const payload = {
      product: "Spatial Science Lab",
      formatVersion: 1,
      exportedAt: new Date().toISOString(),
      storage: "This browser only; this file is not uploaded anywhere.",
      summary: {
        laboratories: labs.length,
        lessons: lessons.length,
        completedLessons: lessons.filter((lesson) => lesson.completed).length,
        quizAttempts: progress.quizAttempts.length,
      },
      lessons,
      bestScores: progress.bestScores,
      quizAttempts: progress.quizAttempts,
      questionStats: progress.questionStats,
      lastLesson: progress.lastLesson,
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `spatial-science-lab-progress-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <button
      type="button"
      onClick={exportProgress}
      className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#d9d2c5] bg-white px-5 py-3 text-sm font-semibold text-[#4c4d46] transition hover:border-[#a58a55] hover:bg-[#fbfaf7]"
      aria-label="Download a JSON backup of your learning progress"
    >
      <Download size={16} />
      Export my progress
    </button>
  );
}
