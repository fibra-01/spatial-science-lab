import { aiLab } from "./labs/ai";
import { biologyLab } from "./labs/biology";
import { chemistryLab } from "./labs/chemistry";
import { mathematicsLab } from "./labs/mathematics";
import { physicsLab } from "./labs/physics";
import type { LabData, LabId, Lesson, LessonLevel } from "./labs/types";

export type CurriculumUnit = {
  /** Stable topic ID, equal to `${labId}:${lessonId}` so it matches progress keys. */
  id: string;
  labId: LabId;
  lessonId: string;
  href: string;
  lab: string;
  title: string;
  level: LessonLevel;
  overview: string;
  concepts: string;
  example: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  simulationId?: string;
  objectives: string[];
};

const LABS: LabData[] = [biologyLab, chemistryLab, physicsLab, mathematicsLab, aiLab];

function lessonToUnit(lab: LabData, lesson: Lesson): CurriculumUnit {
  const firstQuiz = lesson.quiz[0];
  const firstExample = lesson.workedExamples[0];
  const unit: CurriculumUnit = {
    id: `${lab.id}:${lesson.id}`,
    labId: lab.id,
    lessonId: lesson.id,
    href: `/labs/${lab.id}#${lesson.id}`,
    lab: lab.shortName === "Mathematics" ? "Mathematics" : lab.shortName,
    title: lesson.title,
    level: lesson.level,
    overview: lesson.summary,
    concepts: lesson.vocabulary.map((item) => item.term).join("; "),
    example: firstExample
      ? `${firstExample.problem} ${firstExample.answer}`
      : lesson.summary,
    question: firstQuiz?.question ?? "",
    options: firstQuiz?.options ?? [],
    answer: firstQuiz?.answer ?? 0,
    explanation: firstQuiz?.explanation ?? lesson.summary,
    objectives: lesson.objectives,
  };
  if (lesson.simulationId) unit.simulationId = lesson.simulationId;
  return unit;
}

/**
 * The single curriculum view of the real lessons. Units are derived from the
 * lab lesson datasets, so topics can never drift from the lessons students
 * actually study and complete.
 */
export const curriculum: CurriculumUnit[] = LABS.flatMap((lab) =>
  lab.lessons.map((lesson) => lessonToUnit(lab, lesson)),
);

export const curriculumById: Map<string, CurriculumUnit> = new Map(
  curriculum.map((unit) => [unit.id, unit] as const),
);

export function unitsForLab(labId: LabId): CurriculumUnit[] {
  return curriculum.filter((unit) => unit.labId === labId);
}

/**
 * Old Learning Hub IDs mapped onto the real lesson keys that now hold the
 * same study record. Used only to migrate saved progress once.
 */
export const LEGACY_CURRICULUM_ID_MAP: Record<string, string> = {
  "biology-cell-theory": "biology:cell-biology",
  "biology-cell-structure-and-organelles": "biology:cell-biology",
  "biology-cell-membrane-and-transport": "biology:cell-biology",
  "biology-mitosis-and-meiosis": "biology:cell-biology",
  "biology-human-biology-and-organ-systems": "biology:human-biology",
  "biology-nutrition-and-digestion": "biology:human-biology",
  "biology-plant-biology-and-transport": "biology:plant-biology",
  "biology-photosynthesis-and-plant-nutrition": "biology:plant-biology",
  "biology-genetics-and-molecular-biology": "biology:genetics",
  "biology-ecology-evolution-and-biodiversity": "biology:ecology",
  "biology-microbiology-and-biotechnology": "biology:microbiology",
  "chemistry-atomic-structure": "chemistry:atomic-structure",
  "chemistry-periodic-table-and-periodicity": "chemistry:periodic-table",
  "chemistry-chemical-bonding-and-structure": "chemistry:chemical-bonding",
  "chemistry-chemical-formulae-and-equations": "chemistry:equations-stoichiometry",
  "chemistry-moles-and-stoichiometry": "chemistry:equations-stoichiometry",
  "chemistry-acids-bases-and-ph": "chemistry:acids-bases-ph",
  "chemistry-reaction-rates-and-equilibrium": "chemistry:rates-equilibrium",
  "chemistry-organic-and-environmental-chemistry": "chemistry:organic-chemistry",
  "physics-measurements-units-and-vectors": "physics:measurements-vectors",
  "physics-motion-and-kinematics": "physics:kinematics",
  "physics-forces-and-newton-s-laws": "physics:forces-newton",
  "physics-work-energy-and-power": "physics:work-energy-power",
  "physics-electricity-and-circuits": "physics:electricity-circuits",
  "physics-waves-sound-and-optics": "physics:waves-sound",
  "physics-thermal-magnetic-and-modern-physics": "physics:thermal-physics",
  "mathematics-algebra-and-equations": "mathematics:algebra-equations",
  "mathematics-geometry-and-trigonometry": "mathematics:geometry",
  "mathematics-functions-graphs-and-coordinate-geometry": "mathematics:functions-graphs",
  "mathematics-sequences-and-series": "mathematics:sequences-series",
  "mathematics-statistics-and-probability": "mathematics:statistics",
  "mathematics-calculus-differentiation-and-integration": "mathematics:differentiation",
  "mathematics-computational-and-numerical-methods": "mathematics:numerical-methods",
  "ai-science-artificial-intelligence-foundations": "ai:ai-foundations",
  "ai-science-data-science-and-data-preparation": "ai:data-science",
  "ai-science-supervised-and-unsupervised-learning": "ai:machine-learning",
  "ai-science-neural-networks-and-deep-learning": "ai:neural-networks",
  "ai-science-natural-language-processing-and-generative-ai": "ai:nlp",
  "ai-science-computer-vision-and-scientific-ai": "ai:computer-vision",
  "ai-science-responsible-ai-evaluation-and-research": "ai:responsible-ai",
};
