import { aiLab } from "@/data/labs/ai";
import { biologyLab } from "@/data/labs/biology";
import { chemistryLab } from "@/data/labs/chemistry";
import { mathematicsLab } from "@/data/labs/mathematics";
import { physicsLab } from "@/data/labs/physics";
import type { LabData, Lesson } from "@/data/labs/types";
import { balanceEquation } from "@/lib/chemistry/balance";
import { parseFormula } from "@/lib/chemistry/formula";
import { strongAcidPH, strongBasePH } from "@/lib/chemistry/ph";

export type TutorSource = {
  labId: LabData["id"];
  labName: string;
  lessonId: string;
  lessonTitle: string;
  heading?: string;
};

export type TutorQuiz = {
  id: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  lessonId: string;
  lessonTitle: string;
  labId: LabData["id"];
  labName: string;
};

export type TutorAction = {
  label: string;
  href: string;
};

export type TutorMode = "greeting" | "explain" | "example" | "quiz" | "experiment" | "fallback" | "safety";

export type TutorResponse = {
  answer: string;
  mode: TutorMode;
  sources: TutorSource[];
  suggestions: string[];
  quiz?: TutorQuiz;
  actions?: TutorAction[];
};

export type TutorRequest = {
  message: string;
  labId?: string;
  lessonId?: string;
  focusLabId?: string;
  focusLessonId?: string;
};

type ChunkKind = "summary" | "section" | "vocabulary" | "example" | "practice" | "quiz";

type Chunk = {
  labId: LabData["id"];
  labName: string;
  lessonId: string;
  lessonTitle: string;
  kind: ChunkKind;
  heading: string;
  text: string;
  formula?: string;
  normalized: string;
  termFrequency: Map<string, number>;
  titleTokens: Set<string>;
  length: number;
};

type ScoredChunk = {
  chunk: Chunk;
  score: number;
};

type LessonGroup = {
  labId: LabData["id"];
  lessonId: string;
  score: number;
  chunks: ScoredChunk[];
};

const LABS: LabData[] = [biologyLab, chemistryLab, physicsLab, mathematicsLab, aiLab];

const SIMULATION_LABELS: Record<string, string> = {
  osmosis: "Osmosis lab",
  photosynthesis: "Photosynthesis limiting-factors lab",
  punnett: "Punnett square genetics lab",
  selection: "Natural selection allele-frequency lab",
  "cell-division": "Mitosis and meiosis stage explorer",
  dna: "DNA transcription and translation lab",
  "body-explorer": "Human body organ-system explorer",
  ecosystem: "Ecosystem energy pyramid",
  "classification-key": "Dichotomous identification key",
  "atom-builder": "Atom builder",
  "periodic-table": "Periodic table explorer",
  "molecule-gallery": "3D molecular shapes gallery",
  "reaction-library": "Balanced reaction library",
  "formula-lab": "Formula, molar mass and composition lab",
  "equation-balancer": "Molecular and ionic equation balancer",
  "mole-bench": "Stoichiometry bench",
  "ph-lab": "pH and titration lab",
  "reaction-energy": "Reaction energy and enthalpy explorer",
  equilibrium: "Rates and equilibrium (Haber process)",
  carbon: "Everyday carbon footprint explorer",
  projectile: "Projectile motion lab",
  circuit: "Electric circuit lab",
  wave: "Wave generator",
  optics: "Refraction and Snell's law bench",
  thermal: "Specific heat capacity lab",
  magnet: "Magnetism and motor effect lab",
  forces: "Forces, friction and Newton's second law bench",
  energy: "Mechanical energy explorer",
  collisions: "Collisions and conservation laws bench",
  "lens-mirror": "Lens and mirror image bench",
  ohm: "Ohm's law relationship explorer",
  units: "Physical quantities and unit converter",
  "circular-motion": "Circular motion and moments lab",
  "shm-interference": "SHM and wave interference lab",
  "function-graph": "Function graph explorer",
  "vector-matrix": "Vectors and matrices lab",
  triangle: "Right-triangle trigonometry lab",
  probability: "Probability with dice",
  calculus: "Derivative and tangent explorer",
  "root-finder": "Numerical root finder",
  "equation-solver": "Equation and linear-system solver",
  geometry: "Geometry and mensuration bench",
  statistics: "Descriptive statistics explorer",
  sequences: "Sequences and series explorer",
  "complex-plane": "Complex numbers Argand plane lab",
  neuron: "Artificial neuron explorer",
  classifier: "Perceptron classifier trainer",
  nlp: "Tokenisation and next-token prediction lab",
  fairness: "Confusion matrix and fairness evaluator",
  vision: "Convolution filter lab",
  dataset: "Dataset explorer and train/test split",
  "ml-playground": "Linear regression machine-learning playground",
  experiments: "Classification threshold experiment",
};

const SIMULATION_ORDER: Record<string, string[]> = {
  biology: [
    "osmosis",
    "photosynthesis",
    "punnett",
    "selection",
    "cell-division",
    "dna",
    "body-explorer",
    "ecosystem",
    "classification-key",
  ],
  chemistry: [
    "atom-builder",
    "periodic-table",
    "molecule-gallery",
    "reaction-library",
    "formula-lab",
    "equation-balancer",
    "mole-bench",
    "ph-lab",
    "reaction-energy",
    "equilibrium",
    "carbon",
  ],
  physics: [
    "projectile",
    "circuit",
    "wave",
    "optics",
    "thermal",
    "magnet",
    "forces",
    "energy",
    "collisions",
    "lens-mirror",
    "ohm",
    "units",
    "circular-motion",
    "shm-interference",
  ],
  mathematics: [
    "function-graph",
    "vector-matrix",
    "triangle",
    "probability",
    "calculus",
    "root-finder",
    "equation-solver",
    "geometry",
    "statistics",
    "sequences",
    "complex-plane",
  ],
  ai: [
    "neuron",
    "classifier",
    "nlp",
    "vision",
    "fairness",
    "dataset",
    "ml-playground",
    "experiments",
  ],
};

const KIND_WEIGHT: Record<ChunkKind, number> = {
  section: 1.18,
  summary: 1.05,
  vocabulary: 1.08,
  example: 0.8,
  practice: 0.72,
  quiz: 0.68,
};

const STOP_WORDS = new Set([
  "a", "an", "the", "and", "or", "but", "if", "then", "so", "of", "to", "in", "on", "at", "by",
  "for", "with", "about", "from", "as", "is", "are", "was", "were", "be", "been", "being", "am",
  "do", "does", "did", "can", "could", "should", "would", "will", "shall", "may", "might", "must",
  "have", "has", "had", "this", "that", "these", "those", "it", "its", "they", "them", "their",
  "we", "us", "our", "you", "your", "i", "me", "my", "he", "she", "his", "her", "what", "which",
  "who", "whom", "whose", "when", "where", "why", "how", "please", "explain", "tell", "give", "show",
  "help", "understand", "learn", "study", "topic", "concept", "simply", "simple", "short", "briefly",
  "more", "some", "any", "also", "very", "just", "again", "like", "into", "than", "there", "here", "use",
  "used", "using", "between", "difference", "compare", "describe", "define", "meaning", "mean",
  "work", "works", "working", "find", "want", "need", "know", "thing", "things", "video", "lesson",
]);

const SYNONYMS: Record<string, string[]> = {
  math: ["mathematics", "equation", "number"],
  maths: ["mathematics", "equation", "number"],
  mathematics: ["math", "equation"],
  ai: ["artificial", "intelligence", "machine", "learning"],
  ml: ["machine", "learning", "model"],
  llm: ["language", "model", "generative", "token"],
  nlp: ["language", "processing", "token"],
  speed: ["velocity", "distance", "time"],
  velocity: ["speed", "displacement"],
  gravity: ["projectile", "force", "weight"],
  electricity: ["circuit", "current", "voltage", "resistance"],
  current: ["circuit", "voltage", "resistance"],
  voltage: ["potential", "circuit", "current"],
  light: ["optics", "refraction", "photosynthesis"],
  acid: ["ph", "base", "neutralisation"],
  base: ["ph", "acid", "alkali"],
  ph: ["acid", "base", "neutralisation"],
  mole: ["molar", "avogadro", "stoichiometry"],
  derivative: ["differentiation", "gradient", "tangent", "calculus"],
  differentiation: ["derivative", "gradient", "calculus"],
  integral: ["integration", "area", "calculus"],
  integration: ["integral", "area", "calculus"],
  chance: ["probability", "likelihood"],
  probability: ["chance", "outcome"],
  inheritance: ["genetics", "allele", "punnett"],
  photosynthesis: ["chloroplast", "glucose", "light", "carbon"],
  respiration: ["mitochondria", "atp", "energy"],
  neuron: ["neural", "network", "activation", "weight"],
  neural: ["neuron", "network", "deep"],
  fairness: ["bias", "confusion", "precision", "recall"],
  bias: ["fairness", "data", "sampling"],
  image: ["pixel", "convolution", "vision"],
  vision: ["image", "convolution", "pixel"],
  token: ["tokenisation", "nlp", "language"],
  transformer: ["attention", "nlp", "language"],
};

function normalizeUnicode(text: string) {
  return text
    .replace(/[₀-₉]/g, (char) => String(char.charCodeAt(0) - 0x2080))
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (char) => String("0123456789"["⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(char)]));
}

function stem(word: string) {
  let result = word;
  if (result.length > 4 && result.endsWith("ies")) return `${result.slice(0, -3)}y`;
  if (result.length > 5 && result.endsWith("ing")) result = result.slice(0, -3);
  else if (result.length > 4 && result.endsWith("ed")) result = result.slice(0, -2);
  else if (result.length > 4 && result.endsWith("es")) result = result.slice(0, -2);
  else if (result.length > 3 && result.endsWith("s") && !result.endsWith("ss")) result = result.slice(0, -1);
  return result;
}

function words(text: string) {
  const matches = normalizeUnicode(text).toLowerCase().match(/[a-z0-9]+/g) ?? [];
  return matches.map(stem);
}

function contentWords(text: string) {
  return words(text).filter((word) => word.length > 1 && !STOP_WORDS.has(word));
}

function buildChunks(): Chunk[] {
  const chunks: Chunk[] = [];

  const addChunk = (
    lab: LabData,
    lesson: Lesson,
    kind: ChunkKind,
    heading: string,
    text: string,
    formula?: string
  ) => {
    const combined = `${lesson.title} ${heading} ${text}`;
    const tokens = words(combined);
    const termFrequency = new Map<string, number>();
    for (const token of tokens) {
      termFrequency.set(token, (termFrequency.get(token) ?? 0) + 1);
    }
    chunks.push({
      labId: lab.id,
      labName: lab.name,
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      kind,
      heading,
      text,
      formula,
      normalized: normalizeUnicode(combined).toLowerCase(),
      termFrequency,
      titleTokens: new Set(words(lesson.title)),
      length: tokens.length,
    });
  };

  for (const lab of LABS) {
    for (const lesson of lab.lessons) {
      addChunk(lab, lesson, "summary", "Overview", lesson.summary);
      for (const section of lesson.sections) {
        addChunk(
          lab,
          lesson,
          "section",
          section.heading,
          section.body,
          section.formula
        );
      }
      for (const item of lesson.vocabulary) {
        addChunk(lab, lesson, "vocabulary", `Vocabulary: ${item.term}`, `${item.term}: ${item.meaning}`);
      }
      for (const example of lesson.workedExamples) {
        addChunk(
          lab,
          lesson,
          "example",
          `Worked example: ${example.title}`,
          `${example.problem} Steps: ${example.steps.join(" ")} Answer: ${example.answer}`
        );
      }
      for (const practice of lesson.guidedPractice) {
        addChunk(
          lab,
          lesson,
          "practice",
          "Guided practice",
          `${practice.prompt} Hint: ${practice.hint} Solution: ${practice.solution}`
        );
      }
      for (const question of lesson.quiz) {
        addChunk(
          lab,
          lesson,
          "quiz",
          "Knowledge check",
          `${question.question} Correct answer: ${question.options[question.answer]}. ${question.explanation}`
        );
      }
    }
  }

  return chunks;
}

const CHUNKS = buildChunks();

const DOCUMENT_FREQUENCY = (() => {
  const frequency = new Map<string, number>();
  for (const chunk of CHUNKS) {
    for (const token of chunk.termFrequency.keys()) {
      frequency.set(token, (frequency.get(token) ?? 0) + 1);
    }
  }
  return frequency;
})();

function idf(token: string) {
  const df = DOCUMENT_FREQUENCY.get(token) ?? 0;
  return Math.log(1 + CHUNKS.length / (1 + df));
}

function findLab(labId?: string) {
  return LABS.find((lab) => lab.id === labId);
}

const LAB_PATTERNS: Array<{ id: LabData["id"]; pattern: RegExp }> = [
  { id: "biology", pattern: /\bbiolog(?:y|ical|ist|ists)\b/i },
  { id: "chemistry", pattern: /\bchem(?:istry|ical|ist|ists)\b/i },
  { id: "physics", pattern: /\bphysics\b|\bphysical science\b/i },
  { id: "mathematics", pattern: /\bmaths?\b|\bmathematics\b|\bmathematical\b/i },
  { id: "ai", pattern: /\bai\b|\bartificial intelligence\b|\bmachine learning\b|\bdeep learning\b/i },
];

function mentionedLabs(message: string): LabData["id"][] {
  const found: LabData["id"][] = [];
  for (const { id, pattern } of LAB_PATTERNS) {
    if (pattern.test(message)) found.push(id);
  }
  return found;
}

function findLesson(labId: string, lessonId: string) {
  const lab = findLab(labId);
  const lesson = lab?.lessons.find((item) => item.id === lessonId);
  return lab && lesson ? { lab, lesson } : null;
}

function buildQueryWeights(message: string) {
  const weights = new Map<string, number>();
  for (const token of contentWords(message)) {
    weights.set(token, Math.max(weights.get(token) ?? 0, 1));
    for (const synonym of SYNONYMS[token] ?? []) {
      const expanded = stem(synonym);
      if (!weights.has(expanded) && !STOP_WORDS.has(expanded)) {
        weights.set(expanded, 0.5);
      }
    }
  }
  return weights;
}

function queryBigrams(message: string) {
  const tokens = contentWords(message);
  const bigrams: string[] = [];
  for (let index = 0; index < tokens.length - 1; index += 1) {
    bigrams.push(`${tokens[index]} ${tokens[index + 1]}`);
  }
  return bigrams;
}

function scoreChunks(request: TutorRequest) {
  const queryWeights = buildQueryWeights(request.message);
  const bigrams = queryBigrams(request.message);
  const normalizedMessage = normalizeUnicode(request.message).trim().toLowerCase();
  const focusLessonId = request.focusLessonId ?? request.lessonId;
  const focusLabId = request.focusLabId ?? request.labId;

  if (queryWeights.size === 0 && !focusLessonId && !focusLabId && mentionedLabs(request.message).length === 0) {
    return { scored: [] as ScoredChunk[], queryWeights };
  }

  const namedLabs = mentionedLabs(request.message);
  const scored: ScoredChunk[] = [];
  for (const chunk of CHUNKS) {
    // When a question explicitly names a subject, keep the answer inside that laboratory.
    if (namedLabs.length > 0 && !namedLabs.includes(chunk.labId)) continue;
    let score = 0;

    for (const [token, weight] of queryWeights) {
      const frequency = chunk.termFrequency.get(token) ?? 0;
      if (frequency === 0) continue;
      score += weight * idf(token) * (1 + Math.log(frequency)) * KIND_WEIGHT[chunk.kind];
      // Matching a word in the lesson title is a strong signal of the lesson's central topic.
      if (chunk.titleTokens.has(token)) {
        score += weight * idf(token) * 0.9;
      }
    }

    if (score > 0 && bigrams.length > 0) {
      for (const bigram of bigrams) {
        if (chunk.normalized.includes(bigram)) score += 0.7;
      }
    }

    if (score > 0 && normalizedMessage.length >= 4 && chunk.normalized.includes(normalizedMessage)) {
      score += 1.2;
    }

    // Focus/context boosts help follow-up questions such as "give an example".
    if (focusLessonId && chunk.lessonId === focusLessonId) score += 1.8;
    if (focusLabId && chunk.labId === focusLabId) score += 0.35;
    if (request.lessonId && chunk.lessonId === request.lessonId) score += 0.4;

    if (score > 0) scored.push({ chunk, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return { scored, queryWeights };
}

function groupByLesson(scored: ScoredChunk[]): LessonGroup[] {
  const map = new Map<string, LessonGroup>();
  for (const item of scored) {
    const key = `${item.chunk.labId}:${item.chunk.lessonId}`;
    const existing = map.get(key);
    if (existing) {
      existing.chunks.push(item);
    } else {
      map.set(key, {
        labId: item.chunk.labId,
        lessonId: item.chunk.lessonId,
        score: item.score,
        chunks: [item],
      });
    }
  }

  const groups = [...map.values()];
  for (const group of groups) {
    group.chunks.sort((a, b) => b.score - a.score);
    const top = group.chunks[0]?.score ?? 0;
    const second = group.chunks[1]?.score ?? 0;
    const third = group.chunks[2]?.score ?? 0;
    group.score = top + 0.22 * second + 0.1 * third;
  }
  groups.sort((a, b) => b.score - a.score);
  return groups;
}

function lessonContext(group: LessonGroup) {
  return findLesson(group.labId, group.lessonId);
}

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function chooseLesson(
  groups: LessonGroup[],
  request: TutorRequest,
  randomWhenEmpty = false
): { lab: LabData; lesson: Lesson } | null {
  const focusLessonId = request.focusLessonId ?? request.lessonId;
  const focusLabId = request.focusLabId ?? request.labId;

  if (groups.length > 0) {
    const top = lessonContext(groups[0]);
    if (top) return top;
  }

  if (focusLessonId) {
    const focusLab = findLab(focusLabId ?? "") ?? LABS.find((lab) => lab.lessons.some((lesson) => lesson.id === focusLessonId));
    const focusLesson = focusLab?.lessons.find((lesson) => lesson.id === focusLessonId);
    if (focusLab && focusLesson) return { lab: focusLab, lesson: focusLesson };
  }

  const requestedLab = findLab(focusLabId);
  if (requestedLab) {
    const lesson = randomWhenEmpty ? pickRandom(requestedLab.lessons) : requestedLab.lessons[0];
    return { lab: requestedLab, lesson };
  }

  if (randomWhenEmpty) {
    const lab = pickRandom(LABS);
    return { lab, lesson: pickRandom(lab.lessons) };
  }

  return null;
}

function sourcesForLesson(lab: LabData, lesson: Lesson, heading?: string): TutorSource[] {
  return [
    {
      labId: lab.id,
      labName: lab.name,
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      heading,
    },
  ];
}

function suggestionsForLesson(lab: LabData, lesson: Lesson) {
  return [
    `Give a worked example on ${lesson.title}`,
    `Quiz me on ${lesson.title}`,
    `What virtual experiments are available for ${lesson.title}?`,
    `Explain ${lesson.title} step by step`,
  ];
}

function actionsForLesson(lab: LabData, lesson: Lesson): TutorAction[] {
  return [
    { label: "Open this lesson", href: `/labs/${lab.id}#${lesson.id}` },
    { label: "Open the virtual lab", href: `/labs/${lab.id}#virtual` },
  ];
}

function isUnsafeRequest(message: string) {
  const lower = message.toLowerCase();
  return /\b(make|build|synthesi[sz]e|create|produce|weaponi[sz]e|cook|manufacture)\b[\s\S]{0,60}\b(bomb|explosive|methamphetamine|meth|poison|nerve agent|ricin|bioweapon|weapon)\b/.test(lower) ||
    /\b(bomb|explosive|poison|self[- ]harm|suicide|kill someone|hack into)\b/.test(lower);
}

function safetyResponse(): TutorResponse {
  return {
    mode: "safety",
    answer:
      "I cannot help with instructions that could cause harm, such as making weapons, dangerous substances or carrying out unsafe procedures. I can help you understand the underlying science safely, for example through the virtual experiments, safety principles or the ethics of science and technology. What safe topic would you like to explore?",
    sources: [],
    suggestions: [
      "Explain acids and bases simply",
      "What virtual experiments are available?",
      "Explain responsible AI",
    ],
    actions: [{ label: "Browse safe virtual labs", href: "/labs" }],
  };
}

function greetingResponse(): TutorResponse {
  return {
    mode: "greeting",
    answer:
      "Hello! I am the Spatial Science Lab study tutor. I am a local retrieval tutor: I build answers from the curated lessons in this site rather than calling an external AI service. Ask me to explain a concept, give a worked example, quiz you or recommend a safe virtual experiment. Choose a subject focus above if you want answers centred on one laboratory.",
    sources: [],
    suggestions: [
      "Explain photosynthesis simply",
      "Give a worked example on differentiation",
      "Quiz me on neural networks",
      "What virtual experiments are available in Chemistry?",
    ],
    actions: [{ label: "Explore all laboratories", href: "/labs" }],
  };
}

function fallbackResponse(labId?: string): TutorResponse {
  const lab = findLab(labId);
  return {
    mode: "fallback",
    answer:
      `I could not find a lesson in the Spatial Science Lab library that directly covers that question${lab ? ` in ${lab.name}` : ""}. I am a local study tutor, so I only answer reliably from the curated lessons here and will not guess or invent facts. Try naming a specific concept, or pick one of the suggestions below. You can also explore the full lessons and safe virtual experiments in each laboratory.`,
    sources: [],
    suggestions: [
      "Explain photosynthesis simply",
      "Give a worked example on quadratic equations",
      "Quiz me on circuits",
      "Explain how a perceptron learns",
    ],
    actions: [{ label: "Browse all laboratories", href: "/labs" }],
  };
}

function explanationResponse(
  groups: LessonGroup[],
  request: TutorRequest
): TutorResponse {
  const context = chooseLesson(groups, request);
  if (!context) return fallbackResponse(request.labId);
  const { lab, lesson } = context;

  let lessonChunks = groups.find(
    (group) => group.labId === lab.id && group.lessonId === lesson.id
  )?.chunks ?? [];

  // A focused lesson with no keyword overlap (e.g. "explain it again") falls back to its overview.
  if (lessonChunks.length === 0) {
    const summaryChunk = CHUNKS.find(
      (chunk) => chunk.labId === lab.id && chunk.lessonId === lesson.id && chunk.kind === "summary"
    );
    if (summaryChunk) lessonChunks = [{ chunk: summaryChunk, score: 1 }];
  }

  const topScore = lessonChunks[0]?.score ?? 0;
  const primary = lessonChunks[0]?.chunk;
  if (!primary) return fallbackResponse(request.labId);

  const queryTokens = new Set(contentWords(request.message));
  const normalizedMessage = normalizeUnicode(request.message).toLowerCase();

  const secondary = lessonChunks
    .slice(1)
    .find(
      (item) =>
        item.chunk.heading !== primary.heading &&
        (item.chunk.kind === "section" || item.chunk.kind === "summary") &&
        item.score >= Math.max(1.0, topScore * 0.42)
    )?.chunk;

  const parts: string[] = [];
  if (primary.kind === "vocabulary") {
    parts.push(primary.text);
  } else {
    parts.push(primary.text);
  }

  if (secondary) {
    parts.push(`Related idea — ${secondary.heading}: ${secondary.text}`);
  }

  const formula = primary.formula ?? secondary?.formula;
  if (formula && !parts.join(" ").includes(formula)) {
    parts.push(`Formula: ${formula}`);
  }

  const matchedVocabulary = lesson.vocabulary
    .filter((item) => {
      if (primary.kind === "vocabulary" && primary.text.startsWith(`${item.term}:`)) return false;
      const term = normalizeUnicode(item.term).toLowerCase();
      if (normalizedMessage.includes(term)) return true;
      const termTokens = contentWords(item.term);
      return termTokens.length > 0 && termTokens.every((token) => queryTokens.has(token));
    })
    .slice(0, 2);

  if (matchedVocabulary.length > 0) {
    parts.push(
      `Key term${matchedVocabulary.length > 1 ? "s" : ""}: ${matchedVocabulary
        .map((item) => `${item.term} — ${item.meaning}`)
        .join(" ")}`
    );
  }

  if (parts.length === 1 && primary.kind === "section" && lesson.objectives[0]) {
    parts.push(`Learning goal: ${lesson.objectives[0]}`);
  }

  const stepByStep = parts
    .map((part, index) => `Step ${index + 1} — ${part}`)
    .join("\n\n");

  return {
    mode: "explain",
    answer: `Step-by-step explanation (${lab.shortName} · ${lesson.title})\n\n${stepByStep}`,
    sources: sourcesForLesson(lab, lesson, primary.heading),
    suggestions: suggestionsForLesson(lab, lesson),
    actions: actionsForLesson(lab, lesson),
  };
}

function exampleResponse(groups: LessonGroup[], request: TutorRequest): TutorResponse {
  const context = chooseLesson(groups, request, true);
  if (!context) return fallbackResponse(request.labId);
  const { lab, lesson } = context;

  const queryTokens = new Set(contentWords(request.message));
  let bestExample = lesson.workedExamples[0];
  let bestScore = -1;
  for (const example of lesson.workedExamples) {
    const exampleTokens = new Set(contentWords(`${example.title} ${example.problem} ${example.steps.join(" ")} ${example.answer}`));
    let overlap = 0;
    for (const token of queryTokens) if (exampleTokens.has(token)) overlap += 1;
    if (overlap > bestScore) {
      bestScore = overlap;
      bestExample = example;
    }
  }

  if (!bestExample) return fallbackResponse(request.labId);
  const steps = bestExample.steps.map((step, index) => `${index + 1}. ${step}`).join("\n");
  const answer = `${lab.shortName} · ${lesson.title}\n\nWorked example — ${bestExample.title}\n\nProblem: ${bestExample.problem}\n\n${steps}\n\nAnswer: ${bestExample.answer}`;

  return {
    mode: "example",
    answer,
    sources: [
      {
        labId: lab.id,
        labName: lab.name,
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        heading: `Worked example: ${bestExample.title}`,
      },
    ],
    suggestions: [
      `Explain ${lesson.title} simply`,
      `Quiz me on ${lesson.title}`,
      `What virtual experiments are available for ${lesson.title}?`,
      `Give another worked example on ${lesson.title}`,
    ],
    actions: actionsForLesson(lab, lesson),
  };
}

function quizResponse(groups: LessonGroup[], request: TutorRequest): TutorResponse {
  const intentWords = new Set(["quiz", "test", "question", "questions", "mcq", "practice", "ask", "topic"]);
  const hasTopic = groups.length > 0 && contentWords(request.message).some((token) => !intentWords.has(token));

  const context =
    hasTopic && groups.length > 0
      ? chooseLesson(groups, request)
      : (() => {
          const lab = findLab(request.focusLabId ?? request.labId);
          if (lab) return { lab, lesson: pickRandom(lab.lessons) };
          const randomLab = pickRandom(LABS);
          return { lab: randomLab, lesson: pickRandom(randomLab.lessons) };
        })();

  if (!context) return fallbackResponse(request.labId);
  const { lab, lesson } = context;
  const question = lesson.quiz.length > 0 ? pickRandom(lesson.quiz) : null;
  if (!question) return fallbackResponse(request.labId);

  return {
    mode: "quiz",
    answer: `Quick knowledge check from ${lab.name} · ${lesson.title}. Choose the best answer below. You will get the explanation as soon as you check it.`,
    quiz: {
      id: question.id,
      question: question.question,
      options: question.options,
      answer: question.answer,
      explanation: question.explanation,
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      labId: lab.id,
      labName: lab.name,
    },
    sources: sourcesForLesson(lab, lesson, "Knowledge check"),
    suggestions: [
      `Explain ${lesson.title} simply`,
      `Give a worked example on ${lesson.title}`,
      `Quiz me again on ${lab.shortName}`,
    ],
    actions: actionsForLesson(lab, lesson),
  };
}

function isGenericExperimentRequest(message: string) {
  const cleaned = message
    .toLowerCase()
    .replace(
      /\b(chem(?:istry|ical|ist|ists)|biolog(?:y|ical|ist|ists)|physics|physical science|maths?|mathematics|mathematical|ai|artificial intelligence|machine learning|deep learning)\b/gi,
      " "
    )
    .replace(
      /\b(what|which|show|tell|me|list|are|is|the|available|virtual|experiment|experiments|simulation|simulations|simulate|interactive|model|models|practical|demo|demos|lab|labs|laboratory|laboratories|in|of|for|on|about|please|can|i|do|try|use|there|any|some|have|has)\b/gi,
      " "
    )
    .replace(/[^a-z]/gi, " ")
    .trim();
  return cleaned.length === 0;
}

function experimentListText(lab: LabData) {
  const simulationIds = SIMULATION_ORDER[lab.id] ?? [];
  return `${lab.shortName}: ${simulationIds
    .map((id) => SIMULATION_LABELS[id] ?? id)
    .join(", ") || "interactive bench"}`;
}

function experimentResponse(groups: LessonGroup[], request: TutorRequest): TutorResponse {
  const namedLabs = mentionedLabs(request.message);
  const requestedLab = findLab(
    request.labId ?? request.focusLabId ?? (namedLabs.length === 1 ? namedLabs[0] : undefined)
  );
  const genericRequest = isGenericExperimentRequest(request.message);

  if (genericRequest && requestedLab) {
    const simulationIds = SIMULATION_ORDER[requestedLab.id] ?? [];
    const list = simulationIds
      .map((id) => `• ${SIMULATION_LABELS[id] ?? id}`)
      .join("\n");
    return {
      mode: "experiment",
      answer: `Safe virtual experiments in ${requestedLab.name}:\n\n${list}\n\nOpen the Virtual Lab tab and choose an experiment to adjust variables and see results update instantly. These are simplified educational models and need no chemicals, equipment or risky procedures.`,
      sources: [],
      suggestions: [
        `Explain a topic in ${requestedLab.shortName}`,
        `Give a worked example on ${requestedLab.shortName}`,
        "What virtual experiments are available in Biology?",
        "What virtual experiments are available in Chemistry?",
      ],
      actions: [
        { label: `Open the ${requestedLab.shortName} virtual lab`, href: `/labs/${requestedLab.id}#virtual` },
      ],
    };
  }

  if (genericRequest && !requestedLab) {
    const lines = LABS.map((lab) => `• ${experimentListText(lab)}`).join("\n");
    return {
      mode: "experiment",
      answer:
        `Every laboratory has a safe virtual bench where you can change variables and see results instantly—no chemicals, equipment or risky procedures needed.\n\n${lines}\n\nOpen the Virtual Lab tab in any laboratory to start exploring. Each simulation is a simplified educational model and does not replace supervised practical work.`,
      sources: [],
      suggestions: [
        "What virtual experiments are available in Biology?",
        "What virtual experiments are available in Chemistry?",
        "What virtual experiments are available in Physics?",
        "Explain how virtual experiments help learning",
      ],
      actions: [
        { label: "Open Biology lab", href: "/labs/biology#virtual" },
        { label: "Open Chemistry lab", href: "/labs/chemistry#virtual" },
        { label: "Open Physics lab", href: "/labs/physics#virtual" },
      ],
    };
  }

  const context = chooseLesson(groups, request);

  if (!context) {
    const lines = LABS.map((lab) => `• ${experimentListText(lab)}`).join("\n");
    return {
      mode: "experiment",
      answer:
        `Every laboratory has a safe virtual bench where you can change variables and see results instantly—no chemicals, equipment or risky procedures needed.\n\n${lines}\n\nOpen the Virtual Lab tab in any laboratory to start exploring. Each simulation is a simplified educational model and does not replace supervised practical work.`,
      sources: [],
      suggestions: [
        "What virtual experiments are available in Biology?",
        "What virtual experiments are available in Chemistry?",
        "What virtual experiments are available in Physics?",
        "Explain how virtual experiments help learning",
      ],
      actions: [
        { label: "Open Biology lab", href: "/labs/biology#virtual" },
        { label: "Open Chemistry lab", href: "/labs/chemistry#virtual" },
        { label: "Open Physics lab", href: "/labs/physics#virtual" },
      ],
    };
  }

  const { lab, lesson } = context;
  const simulationIds = SIMULATION_ORDER[lab.id] ?? [];
  const recommendedId = lesson.simulationId && simulationIds.includes(lesson.simulationId)
    ? lesson.simulationId
    : simulationIds[0];
  const recommended = recommendedId ? SIMULATION_LABELS[recommendedId] ?? recommendedId : null;
  const others = simulationIds
    .filter((id) => id !== recommendedId)
    .map((id) => SIMULATION_LABELS[id] ?? id);

  const answer = [
    `Safe virtual experiment recommendation — ${lab.name} · ${lesson.title}.`,
    recommended
      ? `Start with the ${recommended}. It connects directly to this lesson: ${lesson.summary}`
      : `Open the Virtual Lab tab in ${lab.name} to explore interactive models connected to this lesson.`,
    others.length > 0 ? `Other experiments on this bench: ${others.join(", ")}.` : "",
    `Open the virtual lab: /labs/${lab.id}#virtual. Remember these are simplified educational models, not instructions for physical laboratory work.`,
  ]
    .filter(Boolean)
    .join("\n\n");

  return {
    mode: "experiment",
    answer,
    sources: sourcesForLesson(lab, lesson, recommended ?? "Virtual lab"),
    suggestions: [
      `Explain ${lesson.title} simply`,
      `Give a worked example on ${lesson.title}`,
      `Quiz me on ${lesson.title}`,
      `What virtual experiments are available in ${lab.shortName}?`,
    ],
    actions: [{ label: "Open the virtual lab", href: `/labs/${lab.id}#virtual` }],
  };
}

function calculationSource(
  labId: LabData["id"],
  lessonId: string,
  heading: string,
): TutorSource {
  const lab = LABS.find((item) => item.id === labId) ?? LABS[0];
  const lesson = lab.lessons.find((item) => item.id === lessonId) ?? lab.lessons[0];
  return {
    labId: lab.id,
    labName: lab.name,
    lessonId: lesson.id,
    lessonTitle: lesson.title,
    heading,
  };
}

function calculationActions(labId: LabData["id"], lessonId: string): TutorAction[] {
  return [
    { label: "Open the related lesson", href: `/labs/${labId}#${lessonId}` },
    { label: "Open the virtual lab", href: `/labs/${labId}#virtual` },
  ];
}

function findFormulaInQuestion(message: string): string | null {
  const afterOf = /(?:of|for)\s+([A-Za-z0-9()[\]·.^+\-−₀-₉⁰-⁹⁺⁻]+)/i.exec(message)?.[1];
  const candidates: string[] = [];
  if (afterOf) candidates.push(afterOf.replace(/[.,?;:]+$/g, ""));
  const tokenMatches = message.match(/[A-Z][A-Za-z0-9()[\]·.^+\-−₀-₉⁰-⁹⁺⁻]*/g) ?? [];
  candidates.push(...tokenMatches.map((token) => token.replace(/[.,?;:]+$/g, "")));
  for (const candidate of candidates) {
    if (!candidate || candidate.length < 2) continue;
    try {
      parseFormula(candidate);
      return candidate;
    } catch {
      // Try the next candidate.
    }
  }
  return null;
}

function formulaCountsText(counts: Record<string, number>): string {
  return Object.entries(counts)
    .map(([symbol, count]) => `${symbol}×${count}`)
    .join(", ");
}

/**
 * Deterministic calculation helper for common quantitative questions. It only
 * answers when the required values are explicit; otherwise retrieval handles
 * the question or the tutor declines rather than guessing.
 */
function calculationResponse(message: string): TutorResponse | null {
  const lower = message.toLowerCase();

  if (/\b(?:molar mass|molecular mass|relative formula mass|relative molecular mass|molecular weight)\b/.test(lower)) {
    const formula = findFormulaInQuestion(message);
    if (!formula) return null;
    try {
      const parsed = parseFormula(formula);
      const breakdown = Object.entries(parsed.counts)
        .map(([symbol, count]) => `${count} × ${symbol}`)
        .join(" + ");
      const answer = [
        `Molar mass calculation — ${formula}`,
        `Step 1 — Parse the formula: ${formulaCountsText(parsed.counts)}${parsed.charge !== 0 ? ` (net charge ${parsed.charge > 0 ? "+" : ""}${parsed.charge})` : " (neutral)"}.`,
        `Step 2 — Set up the sum using IUPAC standard atomic weights: ${breakdown}.`,
        `Step 3 — Multiply each atom count by its atomic mass and add (electron mass is negligible for chemistry).`,
        `Result — M(${formula}) = ${parsed.mass.toFixed(3)} g/mol (≈ ${parsed.mass.toFixed(2)} g/mol).`,
        "Assumption: standard atomic weights and a neutral/ionic formula unit as written. Hydrates include their water of crystallisation.",
      ].join("\n\n");
      return {
        mode: "explain",
        answer,
        sources: [calculationSource("chemistry", "equations-stoichiometry", "Molar mass calculation")],
        suggestions: [
          "Explain moles and molar mass",
          "Give a worked example on moles and stoichiometry",
          "Balance H2 + O2 -> H2O",
        ],
        actions: calculationActions("chemistry", "equations-stoichiometry"),
      };
    } catch {
      return null;
    }
  }

  if (/\b(?:balance|balanced)\b/.test(lower) && /(?:->|→|<=>|=)/.test(message)) {
    const equationText = message
      .replace(/^.*?\b(?:balance|balanced)\b(?:\s+the)?(?:\s+chemical|\s+ionic|\s+net\s+ionic)?\s*(?:equation)?\s*[:\-]?\s*/i, "")
      .replace(/[?]+$/g, "")
      .trim();
    const result = balanceEquation(equationText);
    if (!result.ok) {
      return {
        mode: "explain",
        answer: `I could not balance “${equationText}”: ${result.error}\n\nCheck that each species is a valid formula, that every element appears on both sides, and that ionic charges are written clearly (for example Fe^2+ or SO4^2-).`,
        sources: [calculationSource("chemistry", "equations-stoichiometry", "Balancing equations")],
        suggestions: [
          "Explain how to balance chemical equations",
          "Balance C3H8 + O2 -> CO2 + H2O",
          "What is the molar mass of H2SO4?",
        ],
        actions: calculationActions("chemistry", "equations-stoichiometry"),
      };
    }
    const answer = [
      `Balanced equation — ${result.equation}`,
      `Step 1 — List every atom and the net charge on both sides.`,
      `Step 2 — Choose the smallest positive whole-number coefficients that conserve atoms and charge: ${result.coefficients.join(" : ")}.`,
      `Step 3 — Check each element: ${result.elementTally.map((row) => `${row.symbol} ${row.left} = ${row.right}`).join("; ")}.`,
      `Step 4 — Check charge: left ${result.chargeTally.left}, right ${result.chargeTally.right}.`,
      ...(result.warnings.length > 0 ? [`Note: ${result.warnings.join(" ")}`] : []),
    ].join("\n\n");
    return {
      mode: "explain",
      answer,
      sources: [calculationSource("chemistry", "equations-stoichiometry", "Balanced equation")],
      suggestions: [
        "Explain how to balance ionic equations",
        "What is the molar mass of H2O?",
        "Show virtual experiments available in Chemistry",
      ],
      actions: calculationActions("chemistry", "equations-stoichiometry"),
    };
  }

  if (/\bph\b/.test(lower)) {
    const concentrationMatch =
      /([0-9]*\.?[0-9]+)\s*(?:m\b|mol\s*(?:\/|per)?\s*(?:dm\s*[-−]?3|dm3|l\b)|molar)/i.exec(message);
    if (concentrationMatch) {
      const concentration = Number(concentrationMatch[1]);
      const isBase = /\b(?:naoh|koh|lioh|strong base|base|hydroxide)\b/i.test(message);
      const isAcid = /\b(?:hcl|hbr|hi|hno3|hclo4|strong acid|acid)\b/i.test(message);
      if (Number.isFinite(concentration) && (isBase || isAcid)) {
        const ph = isBase ? strongBasePH(concentration) : strongAcidPH(concentration);
        if (Number.isFinite(ph)) {
          const answer = [
            `pH calculation — ${isBase ? "strong base" : "strong acid"} at ${concentration} mol/dm³`,
            `Step 1 — Identify the species: ${isBase ? "a strong monoprotic base gives one mole of OH⁻ per mole of base" : "a strong monoprotic acid ionises completely to give one mole of H⁺ per mole of acid"}.`,
            `Step 2 — Include water autoionization (Kw = 1.0 × 10⁻¹⁴ at 25 °C): solve h = C + Kw/h for an acid (or the symmetric hydroxide equation for a base).`,
            `Step 3 — Evaluate: [H⁺] ≈ ${(isBase ? 1e-14 / Math.pow(10, -ph) : Math.pow(10, -ph)).toExponential(3)} mol/dm³ and pH = ${ph.toFixed(2)}.`,
            `Limitation — this assumes a strong monoprotic acid/base at 25 °C with ideal dilute-solution behaviour. Weak acids/bases need Ka or Kb, and very concentrated solutions need activity corrections.`,
          ].join("\n\n");
          return {
            mode: "explain",
            answer,
            sources: [calculationSource("chemistry", "acids-bases-ph", "pH calculation")],
            suggestions: [
              "Explain weak acids and pH",
              "Quiz me on acids and bases",
              "Explain water autoionization",
            ],
            actions: calculationActions("chemistry", "acids-bases-ph"),
          };
        }
      }
    }
  }

  if (/\b(?:net force|force)\b/.test(lower) && /\bkg\b/.test(lower) && /m\/s/.test(lower)) {
    const mass = /([0-9]*\.?[0-9]+)\s*kg\b/i.exec(message)?.[1];
    const acceleration = /([0-9]*\.?[0-9]+)\s*m\s*\/\s*s(?:\^?2|²)/i.exec(message)?.[1];
    if (mass && acceleration) {
      const m = Number(mass);
      const a = Number(acceleration);
      if (Number.isFinite(m) && Number.isFinite(a)) {
        return {
          mode: "explain",
          answer: [
            "Force calculation — Newton's second law",
            `Step 1 — Write the formula: F = m × a.`,
            `Step 2 — Substitute the given values: m = ${m} kg, a = ${a} m/s².`,
            `Step 3 — Calculate: F = ${m} × ${a} = ${(m * a).toFixed(3)} N.`,
            "Assumption — the forces are along the same line and the mass is constant.",
          ].join("\n\n"),
          sources: [calculationSource("physics", "forces-newton", "Force calculation")],
          suggestions: ["Explain Newton's laws", "Give a worked example on forces", "Quiz me on forces"],
          actions: calculationActions("physics", "forces-newton"),
        };
      }
    }
  }

  if (/\b(?:ohms?'? law|voltage|potential difference)\b/.test(lower) && /\b(?:current|resistance|ohm)\b/.test(lower)) {
    const current = /([0-9]*\.?[0-9]+)\s*a\b/i.exec(message)?.[1];
    const resistance = /([0-9]*\.?[0-9]+)\s*(?:ω|ohms?)\b/i.exec(message)?.[1];
    if (current && resistance) {
      const i = Number(current);
      const r = Number(resistance);
      if (Number.isFinite(i) && Number.isFinite(r)) {
        return {
          mode: "explain",
          answer: [
            "Voltage calculation — Ohm's law",
            `Step 1 — Write the formula: V = I × R.`,
            `Step 2 — Substitute: I = ${i} A, R = ${r} Ω.`,
            `Step 3 — Calculate: V = ${i} × ${r} = ${(i * r).toFixed(3)} V.`,
            "Assumption — the resistor is ohmic and its resistance is constant at the operating temperature.",
          ].join("\n\n"),
          sources: [calculationSource("physics", "electricity-circuits", "Ohm's law calculation")],
          suggestions: ["Explain Ohm's law", "Quiz me on circuits", "Give a worked example on circuits"],
          actions: calculationActions("physics", "electricity-circuits"),
        };
      }
    }
  }

  return null;
}

export function answerTutorRequest(input: TutorRequest): TutorResponse {
  const message = normalizeUnicode(input.message ?? "").trim();
  const lower = message.toLowerCase();

  if (!message) return fallbackResponse(input.labId);
  if (isUnsafeRequest(message)) return safetyResponse();
  if (/^(hi|hello|hey|muraho|bonjour|good (morning|afternoon|evening))\b[!.? ]*$/i.test(lower)) {
    return greetingResponse();
  }

  const calculation = calculationResponse(message);
  if (calculation) return calculation;

  const { scored } = scoreChunks({ ...input, message });
  const groups = groupByLesson(scored);

  if (/\b(quiz|test me|mcq|multiple choice|practice question|ask me a question|question me)\b/i.test(lower)) {
    return quizResponse(groups, input);
  }
  if (/\b(worked example|practice problem|step[- ]by[- ]step|how (do|can) i solve|how to solve|show (me )?(the )?steps|give (me )?(a |an )?example)\b/i.test(lower) || /^example\b/i.test(lower)) {
    return exampleResponse(groups, input);
  }
  if (/\b(virtual experiment|experiment|experiments|simulation|simulations|simulate|virtual lab|interactive model|interactive|practical|demo)\b/i.test(lower)) {
    return experimentResponse(groups, input);
  }

  // Require meaningful overlap with the question before answering from a lesson.
  const topScore = groups[0]?.score ?? 0;
  const topGroup = groups[0];
  const queryTokens = contentWords(message);
  const matchedTokens = topGroup
    ? queryTokens.filter((token) =>
        topGroup.chunks.some((item) => item.chunk.termFrequency.has(token))
      )
    : [];
  const coverage = queryTokens.length > 0 ? matchedTokens.length / queryTokens.length : 0;
  const strongMatch =
    topScore >= 0.9 &&
    (matchedTokens.length >= 2 ||
      (matchedTokens.length >= 1 && (queryTokens.length <= 2 || coverage >= 0.5)));

  if (!strongMatch) {
    const focusLessonId = input.focusLessonId ?? input.lessonId;
    if (focusLessonId && chooseLesson([], input)) {
      return explanationResponse([], input);
    }
    return fallbackResponse(input.labId);
  }

  return explanationResponse(groups, input);
}
