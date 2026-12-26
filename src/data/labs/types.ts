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
};

export type LessonSection = {
  heading: string;
  body: string;
  formula?: string;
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
  simulationId?: string;
};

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
