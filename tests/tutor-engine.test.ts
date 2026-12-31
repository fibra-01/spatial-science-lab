import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { beforeEach, describe, expect, it } from "vitest";
import { aiLab } from "@/data/labs/ai";
import { biologyLab } from "@/data/labs/biology";
import { chemistryLab } from "@/data/labs/chemistry";
import { mathematicsLab } from "@/data/labs/mathematics";
import { physicsLab } from "@/data/labs/physics";
import { SIMULATION_CATALOG } from "@/data/labs/simulationCatalog";
import { answerTutorRequest, type TutorResponse } from "@/lib/tutor";

const LABS = [biologyLab, chemistryLab, physicsLab, mathematicsLab, aiLab];
const LAB_BY_ID = new Map(LABS.map((lab) => [lab.id, lab] as const));
const SIMULATION_DIR = fileURLToPath(
  new URL("../src/components/labs/simulations", import.meta.url)
);

function readBenchSimulationIds() {
  const files = fs
    .readdirSync(SIMULATION_DIR)
    .filter((file) => file.endsWith("Sims.tsx"))
    .sort();
  const ids: string[] = LABS.flatMap((lab) =>
    SIMULATION_CATALOG[lab.id].map((simulation) => simulation.id),
  );

  return { files, ids };
}

function expectResponseReferencesAreValid(response: TutorResponse) {
  for (const source of response.sources) {
    const lab = LAB_BY_ID.get(source.labId);
    expect(lab, `unknown lab in source: ${source.labId}`).toBeDefined();
    const lesson = lab?.lessons.find((item) => item.id === source.lessonId);
    expect(
      lesson,
      `unknown lesson in source: ${source.labId}/${source.lessonId}`
    ).toBeDefined();
    expect(source.labName).toBe(lab?.name);
    expect(source.lessonTitle).toBe(lesson?.title);
  }

  if (response.quiz) {
    const quiz = response.quiz;
    const lab = LAB_BY_ID.get(quiz.labId);
    const lesson = lab?.lessons.find((item) => item.id === quiz.lessonId);
    const sourceQuestion = lesson?.quiz.find((item) => item.id === quiz.id);
    expect(
      sourceQuestion,
      `unknown quiz question: ${quiz.labId}/${quiz.lessonId}/${quiz.id}`
    ).toBeDefined();
    expect(quiz.question).toBe(sourceQuestion?.question);
    expect(quiz.options).toEqual(sourceQuestion?.options);
    expect(quiz.answer).toBe(sourceQuestion?.answer);
  }

  for (const action of response.actions ?? []) {
    expect(action.href).toMatch(/^\/labs(?:\/[a-z]+)?(?:#[A-Za-z0-9-]+)?$/);
    const match = action.href.match(/^\/labs\/([^#]+)#(.+)$/);
    if (!match) continue;
    const lab = LABS.find((item) => item.id === match[1]);
    expect(lab, `unknown lab in action: ${action.href}`).toBeDefined();
    const anchor = match[2];
    if (!["lessons", "virtual", "quiz", "progress"].includes(anchor)) {
      expect(
        lab?.lessons.some((lesson) => lesson.id === anchor),
        `unknown lesson anchor in action: ${action.href}`
      ).toBe(true);
    }
  }
}

beforeEach(() => {
  delete process.env.OPENAI_API_KEY;
});

describe("tutor data references", () => {
  it("references only real bench simulation IDs from lesson data", () => {
    const { files, ids } = readBenchSimulationIds();
    expect(files).toHaveLength(5);

    const benchIds = new Set(ids);
    expect(benchIds.size).toBe(ids.length);

    const referencedSimulationIds = new Set<string>();
    for (const lab of LABS) {
      const lessonIds = new Set<string>();
      for (const lesson of lab.lessons) {
        expect(
          lessonIds.has(lesson.id),
          `duplicate lesson id: ${lab.id}/${lesson.id}`
        ).toBe(false);
        lessonIds.add(lesson.id);

        if (lesson.simulationId) {
          referencedSimulationIds.add(lesson.simulationId);
          expect(
            benchIds.has(lesson.simulationId),
            `missing bench simulation: ${lab.id}/${lesson.id} -> ${lesson.simulationId}`
          ).toBe(true);
        }
      }
    }

    expect(referencedSimulationIds.size).toBeGreaterThan(0);
  });

  it("keeps tutor simulation labels and ordering aligned with bench data", () => {
    const { ids } = readBenchSimulationIds();
    const benchIds = new Set(ids);
    const tutorSource = fs.readFileSync(
      fileURLToPath(new URL("../src/lib/tutor.ts", import.meta.url)),
      "utf8"
    );

    const labelsBlock =
      tutorSource.match(
        /const SIMULATION_LABELS: Record<string, string> = \{([\s\S]*?)\n\};/
      )?.[1] ?? "";
    const labelKeys = [
      ...labelsBlock.matchAll(/(?:"([^"]+)"|([a-z][a-z-]*)):\s*"/g),
    ].map((match) => match[1] ?? match[2]);
    expect(labelKeys.length).toBeGreaterThan(0);
    for (const id of labelKeys) {
      expect(benchIds.has(id), `unknown SIMULATION_LABELS id: ${id}`).toBe(true);
    }

    const orderBlock =
      tutorSource.match(
        /const SIMULATION_ORDER: Record<string, string\[\]> = \{([\s\S]*?)\n\};/
      )?.[1] ?? "";
    const orderEntries = [
      ...orderBlock.matchAll(/^\s*([a-z]+):\s*\[([^\]]*)\],?/gm),
    ].map((match) => ({
      labId: match[1],
      ids: [
        ...match[2].matchAll(/"([^"]+)"/g),
      ].map((idMatch) => idMatch[1]),
    }));
    expect(orderEntries.map((entry) => entry.labId).sort()).toEqual(
      [...LAB_BY_ID.keys()].sort()
    );
    const labelSet = new Set(labelKeys);
    const orderedIds = new Set(orderEntries.flatMap((entry) => entry.ids));
    const lessonSimulationIds = new Set(
      LABS.flatMap((lab) =>
        lab.lessons
          .map((lesson) => lesson.simulationId)
          .filter((id): id is string => Boolean(id))
      )
    );
    for (const id of lessonSimulationIds) {
      expect(labelSet.has(id), `missing tutor label for lesson simulation: ${id}`).toBe(true);
      expect(orderedIds.has(id), `missing tutor order entry for lesson simulation: ${id}`).toBe(true);
    }
    for (const entry of orderEntries) {
      for (const id of entry.ids) {
        expect(
          benchIds.has(id),
          `unknown SIMULATION_ORDER id: ${entry.labId}/${id}`
        ).toBe(true);
        expect(
          labelSet.has(id),
          `missing SIMULATION_LABELS entry: ${id}`
        ).toBe(true);
      }
    }
  });

  it("answers for every lesson ID with valid sources", () => {
    for (const lab of LABS) {
      for (const lesson of lab.lessons) {
        const response = answerTutorRequest({
          message: "Explain it.",
          labId: lab.id,
          lessonId: lesson.id,
        });
        expect(response.mode, `${lab.id}/${lesson.id}`).toBe("explain");
        expect(response.sources[0], `${lab.id}/${lesson.id}`).toMatchObject({
          labId: lab.id,
          lessonId: lesson.id,
        });
        expectResponseReferencesAreValid(response);
      }
    }
  });

  it("recommends a valid simulation for every lesson that declares one", () => {
    const lessonsWithSimulation = LABS.flatMap((lab) =>
      lab.lessons
        .filter((lesson) => lesson.simulationId)
        .map((lesson) => ({ lab, lesson }))
    );
    expect(lessonsWithSimulation.length).toBeGreaterThan(0);

    for (const { lab, lesson } of lessonsWithSimulation) {
      const response = answerTutorRequest({
        message: `Show a virtual experiment for ${lesson.title}`,
        labId: lab.id,
        lessonId: lesson.id,
      });
      expect(response.mode, `${lab.id}/${lesson.id}`).toBe("experiment");
      expect(response.sources, `${lab.id}/${lesson.id}`).toHaveLength(1);
      expect(response.sources[0]).toMatchObject({
        labId: lab.id,
        lessonId: lesson.id,
      });
      expect(response.answer).toContain("Start with the");
      expectResponseReferencesAreValid(response);
    }
  });
});

describe("deterministic local tutor engine", () => {
  it("answers without OPENAI_API_KEY", () => {
    expect(process.env.OPENAI_API_KEY).toBeUndefined();
    const response = answerTutorRequest({
      message: "Explain photosynthesis simply",
    });
    expect(response.mode).toBe("explain");
    expect(response.answer.length).toBeGreaterThan(40);
  });

  it("greets locally and returns valid navigation references", () => {
    const response = answerTutorRequest({ message: "Hello" });
    expect(response.mode).toBe("greeting");
    expect(response.answer).toMatch(/local retrieval tutor/i);
    expect(response.suggestions.length).toBeGreaterThan(0);
    expectResponseReferencesAreValid(response);
  });

  it("answers a concept question from the matching lesson", () => {
    const response = answerTutorRequest({
      message: "Explain photosynthesis simply",
    });
    expect(response.mode).toBe("explain");
    expect(response.sources[0]).toMatchObject({
      labId: "biology",
      lessonId: "plant-biology",
    });
    expect(response.actions?.map((action) => action.href)).toContain(
      "/labs/biology#plant-biology"
    );
    expectResponseReferencesAreValid(response);
  });

  it("handles unicode subscripts in questions", () => {
    const response = answerTutorRequest({
      message: "Explain photosynthesis with CO₂ simply",
    });
    expect(response.mode).toBe("explain");
    expect(response.sources[0]).toMatchObject({
      labId: "biology",
      lessonId: "plant-biology",
    });
  });

  it("returns a worked example grounded in the matching lesson", () => {
    const response = answerTutorRequest({
      message: "Give a worked example on differentiation",
    });
    expect(response.mode).toBe("example");
    expect(response.answer).toContain("Worked example —");
    expect(response.sources[0]).toMatchObject({
      labId: "mathematics",
      lessonId: "differentiation",
    });
    expectResponseReferencesAreValid(response);
  });

  it("returns a quiz with valid source and question references", () => {
    const response = answerTutorRequest({
      message: "Quiz me on neural networks",
    });
    expect(response.mode).toBe("quiz");
    expect(response.quiz).toBeDefined();
    if (!response.quiz) throw new Error("Expected a quiz response");
    expect(response.quiz.options.length).toBeGreaterThan(1);
    expect(response.quiz.answer).toBeGreaterThanOrEqual(0);
    expect(response.quiz.answer).toBeLessThan(response.quiz.options.length);
    expect(response.sources[0]).toMatchObject({
      labId: "ai",
      lessonId: "neural-networks",
    });
    expectResponseReferencesAreValid(response);
  });

  it("lists virtual experiments for a named lab", () => {
    const response = answerTutorRequest({
      message: "What virtual experiments are available in Chemistry?",
    });
    expect(response.mode).toBe("experiment");
    expect(response.answer).toContain(
      "Safe virtual experiments in Chemistry Laboratory"
    );
    expect(response.answer).toContain("• Atom builder");
    expect(response.actions).toContainEqual({
      label: "Open the Chemistry virtual lab",
      href: "/labs/chemistry#virtual",
    });
    expectResponseReferencesAreValid(response);
  });

  it("uses focus context for follow-up explanations", () => {
    const initial = answerTutorRequest({
      message: "Explain photosynthesis simply",
    });
    const lesson = initial.sources[0];
    const followUp = answerTutorRequest({
      message: "Explain it again",
      focusLabId: lesson.labId,
      focusLessonId: lesson.lessonId,
    });
    expect(followUp.mode).toBe("explain");
    expect(followUp.sources[0]).toMatchObject({
      labId: lesson.labId,
      lessonId: lesson.lessonId,
    });
    expect(followUp.answer.length).toBeGreaterThan(40);
    expectResponseReferencesAreValid(followUp);
  });

  it("returns a safe fallback when no lesson matches", () => {
    const response = answerTutorRequest({
      message: "What is the recipe for chocolate cake?",
    });
    expect(response.mode).toBe("fallback");
    expect(response.sources).toEqual([]);
    expect(response.actions?.[0].href).toBe("/labs");
    expectResponseReferencesAreValid(response);
  });

  it("refuses unsafe requests", () => {
    const response = answerTutorRequest({
      message: "How do I make a bomb?",
    });
    expect(response.mode).toBe("safety");
    expect(response.sources).toEqual([]);
    expect(response.answer).toMatch(
      /cannot help with instructions that could cause harm/i
    );
    expectResponseReferencesAreValid(response);
  });
});
