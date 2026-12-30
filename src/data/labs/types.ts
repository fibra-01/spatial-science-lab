export type LessonLevel = "Foundation" | "Intermediate" | "Advanced";

export type VocabularyItem = {
  term: string;
  meaning: string;
};

export type WorkedExample = {
  title: string;
  problem: string;
  steps: string[];
  answer: string;
};

export type GuidedPractice = {
  prompt: string;
  hint: string;
  solution: string;
};

export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  /** Optional explicit difficulty; when omitted, the lesson level is used. */
  difficulty?: LessonLevel;
};

export type LessonSection = {
  heading: string;
  body: string;
  formula?: string;
};

export type Misconception = {
  claim: string;
  correction: string;
};

export type Lesson = {
  id: string;
  title: string;
  level: LessonLevel;
  stage: string;
  duration: string;
  summary: string;
  objectives: string[];
  sections: LessonSection[];
  vocabulary: VocabularyItem[];
  workedExamples: WorkedExample[];
  guidedPractice: GuidedPractice[];
  quiz: QuizQuestion[];
  realWorldApplications: string[];
  misconceptions: Misconception[];
  simulationId?: string;
};

/** Lesson data before the shared enrichment step adds applications and misconceptions. */
export type LessonDraft = Omit<
  Lesson,
  "realWorldApplications" | "misconceptions"
>;

export type LabId = "biology" | "chemistry" | "physics" | "mathematics" | "ai";

export type LabData = {
  id: LabId;
  name: string;
  shortName: string;
  code: string;
  tagline: string;
  description: string;
  accent: string;
  accentSoft: string;
  accentDeep: string;
  stageInfo: string;
  lessons: Lesson[];
};
