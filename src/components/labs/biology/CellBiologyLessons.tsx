"use client";

import { useEffect, useState } from "react";

const lessons = [
  {
    id: "cell-theory",
    title: "1. Cell Theory",
    level: "Foundation",
    introduction:
      "Cell theory is a fundamental principle of biology. It explains the relationship between cells and living organisms.",
    sections: [
      {
        heading: "The three principles",
        content:
          "All living organisms are made of one or more cells. The cell is the basic structural and functional unit of life. All cells arise from pre-existing cells through cell division.",
      },
      {
        heading: "Why cell theory matters",
        content:
          "Cell theory provides a foundation for understanding growth, reproduction, development, disease and the organisation of living things.",
      },
      {
        heading: "Unicellular and multicellular organisms",
        content:
          "Unicellular organisms consist of one cell that performs all essential life processes. Multicellular organisms contain many specialised cells that work together.",
      },
    ],
    keyPoint:
      "The cell is the smallest unit capable of carrying out all essential processes of life.",
  },
  {
    id: "cell-types",
    title: "2. Types of Cells",
    level: "Foundation",
    introduction:
      "Cells can be classified into two major groups: prokaryotic cells and eukaryotic cells.",
    sections: [
      {
        heading: "Prokaryotic cells",
        content:
          "Prokaryotic cells do not have a membrane-bound nucleus. Their DNA is located in a region called the nucleoid. Bacteria are examples of prokaryotes.",
      },
      {
        heading: "Eukaryotic cells",
        content:
          "Eukaryotic cells have a membrane-bound nucleus and specialised membrane-bound organelles. Animals, plants, fungi and protists are eukaryotes.",
      },
      {
        heading: "Plant and animal cells",
        content:
          "Plant cells typically have a cellulose cell wall, chloroplasts and a large permanent vacuole. Animal cells lack a cellulose cell wall and chloroplasts.",
      },
    ],
    keyPoint:
      "The presence or absence of a membrane-bound nucleus distinguishes eukaryotic cells from prokaryotic cells.",
  },
  {
    id: "organelles",
    title: "3. Cell Organelles",
    level: "Intermediate",
    introduction:
      "Eukaryotic cells contain specialised structures called organelles. Each structure performs particular functions.",
    sections: [
      {
        heading: "Nucleus",
        content:
          "Contains most of the cell's DNA and regulates gene expression. The nuclear envelope separates its contents from the cytoplasm.",
      },
      {
        heading: "Mitochondria",
        content:
          "Mitochondria are major sites of aerobic respiration and ATP production. Their inner membrane contains folds called cristae.",
      },
      {
        heading: "Endoplasmic reticulum",
        content:
          "Rough endoplasmic reticulum has ribosomes and is involved in producing and processing proteins. Smooth endoplasmic reticulum participates in lipid synthesis and other processes.",
      },
      {
        heading: "Golgi apparatus and lysosomes",
        content:
          "The Golgi apparatus modifies, sorts and packages molecules. Lysosomes contain enzymes that digest materials within the cell.",
      },
      {
        heading: "Ribosomes",
        content:
          "Ribosomes translate messenger RNA and assemble amino acids into proteins. They can be free in the cytoplasm or attached to rough ER.",
      },
    ],
    keyPoint:
      "Cell organelles work together. Their functions are coordinated rather than independent.",
  },
  {
    id: "membrane",
    title: "4. Cell Membrane",
    level: "Advanced",
    introduction:
      "The cell membrane forms a selectively permeable boundary between the cell and its environment.",
    sections: [
      {
        heading: "Phospholipid bilayer",
        content:
          "The membrane consists mainly of two layers of phospholipids. Hydrophilic heads face watery environments, while hydrophobic tails face inward.",
      },
      {
        heading: "Membrane proteins",
        content:
          "Membrane proteins perform functions including transport, cell signalling, recognition and attachment.",
      },
      {
        heading: "Selective permeability",
        content:
          "The membrane controls which substances enter and leave the cell. Small non-polar molecules can cross the lipid bilayer more easily than many ions and large polar molecules.",
      },
      {
        heading: "Fluid mosaic model",
        content:
          "The fluid mosaic model describes a flexible phospholipid bilayer containing proteins and other components that can move within the membrane.",
      },
    ],
    keyPoint:
      "The cell membrane regulates exchange between the cell and its surroundings.",
  },
  {
    id: "transport",
    title: "5. Membrane Transport",
    level: "Advanced",
    introduction:
      "Substances move across cell membranes through several transport mechanisms.",
    sections: [
      {
        heading: "Simple diffusion",
        content:
          "Net movement of particles from a region of higher concentration to a region of lower concentration due to random motion. It does not require cellular ATP.",
      },
      {
        heading: "Osmosis",
        content:
          "Net movement of water across a selectively permeable membrane from higher water potential to lower water potential.",
      },
      {
        heading: "Facilitated diffusion",
        content:
          "Particles move down their concentration or electrochemical gradient through membrane proteins. No direct ATP input is required.",
      },
      {
        heading: "Active transport",
        content:
          "Active transport moves substances against their electrochemical gradient using energy, often through ATP-powered membrane proteins.",
      },
      {
        heading: "Bulk transport",
        content:
          "Endocytosis brings materials into a cell using membrane-bound vesicles. Exocytosis releases materials when vesicles fuse with the cell membrane.",
      },
    ],
    keyPoint:
      "Passive transport does not require direct cellular energy input; active transport requires an energy source.",
  },
  {
    id: "cell-division",
    title: "6. Cell Division",
    level: "Advanced",
    introduction:
      "Cell division allows organisms to grow, repair tissues and reproduce.",
    sections: [
      {
        heading: "The cell cycle",
        content:
          "The cell cycle includes interphase and the M phase. During interphase, the cell grows, performs its functions and replicates its DNA before division.",
      },
      {
        heading: "Mitosis",
        content:
          "Mitosis divides the nucleus through prophase, metaphase, anaphase and telophase. It normally produces two daughter nuclei with the same chromosome number as the original nucleus.",
      },
      {
        heading: "Cytokinesis",
        content:
          "Cytokinesis divides the cytoplasm to form separate daughter cells. Its process differs between animal and plant cells.",
      },
      {
        heading: "Meiosis",
        content:
          "Meiosis involves two successive nuclear divisions and normally produces four haploid cells. It contributes to genetic variation in sexually reproducing organisms.",
      },
    ],
    keyPoint:
      "Mitosis supports growth and repair, while meiosis produces haploid cells for sexual reproduction.",
  },
];


const learningExtensions: Record<string, {
  objectives: string[];
  vocabulary: { term: string; meaning: string }[];
  example: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}> = {
  "cell-theory": {
    objectives: [
      "State the three principles of cell theory.",
      "Distinguish unicellular from multicellular organisms.",
      "Explain why cells are considered the basic units of life."
    ],
    vocabulary: [
      { term: "Cell", meaning: "The smallest structural and functional unit of a living organism." },
      { term: "Unicellular", meaning: "An organism consisting of a single cell." },
      { term: "Multicellular", meaning: "An organism consisting of many cells, often with specialised functions." },
      { term: "Cell division", meaning: "The process by which a parent cell produces daughter cells." }
    ],
    example: "A bacterium is unicellular: one cell carries out all the processes needed for life. A human is multicellular: specialised cells work together in tissues, organs and organ systems.",
    question: "Which statement is part of the modern cell theory?",
    options: [
      "All cells arise from pre-existing cells.",
      "All cells contain a membrane-bound nucleus.",
      "All organisms are made of exactly one cell.",
      "Cells can only be observed without a microscope."
    ],
    answer: 0,
    explanation: "Cell theory states that living organisms are made of cells, the cell is the basic unit of life, and cells arise from pre-existing cells. Not all cells have a nucleus; prokaryotic cells do not."
  },
  "cell-types": {
    objectives: [
      "Compare prokaryotic and eukaryotic cells.",
      "Identify structures found in plant and animal cells.",
      "Explain the significance of the nucleus and membrane-bound organelles."
    ],
    vocabulary: [
      { term: "Prokaryote", meaning: "An organism whose cells lack a membrane-bound nucleus." },
      { term: "Eukaryote", meaning: "An organism whose cells contain a membrane-bound nucleus." },
      { term: "Nucleoid", meaning: "The region of a prokaryotic cell where its main DNA is located." },
      { term: "Chloroplast", meaning: "An organelle in plants and algae where photosynthesis occurs." }
    ],
    example: "Bacteria are prokaryotes. Plant and animal cells are eukaryotes. A typical plant cell has a cellulose cell wall, chloroplasts in photosynthetic tissues and a large permanent vacuole.",
    question: "Which feature is characteristic of eukaryotic cells?",
    options: [
      "A membrane-bound nucleus",
      "A nucleoid instead of a nucleus",
      "No genetic material",
      "No cell membrane"
    ],
    answer: 0,
    explanation: "Eukaryotic cells have a membrane-bound nucleus. Prokaryotic cells have DNA in a nucleoid region and lack a membrane-bound nucleus."
  },
  organelles: {
    objectives: [
      "Describe the functions of major cell organelles.",
      "Relate organelle structure to its function.",
      "Explain how organelles cooperate in cell activities."
    ],
    vocabulary: [
      { term: "Organelle", meaning: "A specialised structure within a cell that performs a particular function." },
      { term: "Mitochondrion", meaning: "An organelle where most aerobic respiration in eukaryotic cells occurs." },
      { term: "Ribosome", meaning: "A structure that synthesises proteins." },
      { term: "Golgi apparatus", meaning: "An organelle that modifies, sorts and packages molecules." }
    ],
    example: "A cell producing and exporting a protein may use ribosomes on rough ER to synthesise it, the ER to process it, transport vesicles to move it, and the Golgi apparatus to modify and package it.",
    question: "Which organelle is the main site of aerobic respiration in most eukaryotic cells?",
    options: ["Ribosome", "Mitochondrion", "Golgi apparatus", "Lysosome"],
    answer: 1,
    explanation: "Mitochondria are major sites of aerobic respiration and ATP production. Ribosomes synthesise proteins, the Golgi apparatus processes and packages molecules, and lysosomes contain digestive enzymes."
  },
  membrane: {
    objectives: [
      "Describe the phospholipid bilayer.",
      "Explain the roles of membrane proteins.",
      "Use the fluid mosaic model to describe membrane organisation."
    ],
    vocabulary: [
      { term: "Phospholipid", meaning: "A molecule with a hydrophilic phosphate-containing head and hydrophobic fatty-acid tails." },
      { term: "Hydrophilic", meaning: "Attracted to or compatible with water." },
      { term: "Hydrophobic", meaning: "Repelled by or poorly compatible with water." },
      { term: "Selectively permeable", meaning: "Allowing some substances to cross more easily than others." }
    ],
    example: "In a phospholipid bilayer, hydrophilic heads face the watery environments inside and outside the cell. Hydrophobic tails face inward, forming a barrier that affects which substances can cross.",
    question: "In a phospholipid bilayer, where are the hydrophobic tails located?",
    options: [
      "Facing the watery surroundings",
      "Facing inward, away from water",
      "Only on the outside of the cell",
      "Attached to the nucleus"
    ],
    answer: 1,
    explanation: "The hydrophobic tails face inward, away from the watery environments. The hydrophilic heads face the cytoplasm and the extracellular fluid."
  },
  transport: {
    objectives: [
      "Compare diffusion, osmosis and facilitated diffusion.",
      "Distinguish passive transport from active transport.",
      "Explain the roles of concentration gradients and energy."
    ],
    vocabulary: [
      { term: "Diffusion", meaning: "The net movement of particles from higher to lower concentration due to random motion." },
      { term: "Osmosis", meaning: "The net movement of water across a selectively permeable membrane from higher to lower water potential." },
      { term: "Active transport", meaning: "Movement against an electrochemical gradient using an energy source." },
      { term: "Concentration gradient", meaning: "A difference in concentration between two regions." }
    ],
    example: "If a substance is more concentrated outside a cell than inside, it may diffuse into the cell through a suitable pathway. If a cell must move a substance against its gradient, an energy-dependent transport process may be required.",
    question: "Which transport process directly requires an energy source to move substances against a gradient?",
    options: ["Simple diffusion", "Osmosis", "Facilitated diffusion", "Active transport"],
    answer: 3,
    explanation: "Active transport uses an energy source to move substances against their electrochemical gradient. Simple diffusion, osmosis and facilitated diffusion are passive processes."
  },
  "cell-division": {
    objectives: [
      "Describe the main stages of the cell cycle.",
      "Explain the roles of mitosis and cytokinesis.",
      "Compare mitosis with meiosis."
    ],
    vocabulary: [
      { term: "Interphase", meaning: "The part of the cell cycle when a cell grows, performs normal functions and replicates DNA." },
      { term: "Mitosis", meaning: "Division of a nucleus to produce daughter nuclei with the same chromosome number." },
      { term: "Cytokinesis", meaning: "Division of the cytoplasm to form separate daughter cells." },
      { term: "Haploid", meaning: "Having one set of chromosomes." }
    ],
    example: "A diploid body cell undergoing mitosis normally produces two daughter cells that retain the original chromosome number. Meiosis involves two divisions and normally produces four haploid cells.",
    question: "What is a typical outcome of meiosis?",
    options: [
      "Two genetically identical diploid cells",
      "Four haploid cells",
      "One cell with twice the chromosome number",
      "Four cells with no chromosomes"
    ],
    answer: 1,
    explanation: "Meiosis involves two successive divisions and normally produces four haploid cells. It contributes to genetic variation in organisms that reproduce sexually."
  }
};

export default function CellBiologyLessons() {
  const [activeId, setActiveId] = useState(lessons[0].id);
  const [completed, setCompleted] = useState<string[]>([]);
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answerSubmitted, setAnswerSubmitted] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem("spatial-science-cell-biology-progress");
        if (saved) {
          const parsed: unknown = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setCompleted(parsed.filter((id): id is string =>
              typeof id === "string" && lessons.some((lesson) => lesson.id === id)
            ));
          }
        }
      } catch {
        // Ignore unavailable or invalid saved progress.
      }
      setProgressLoaded(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!progressLoaded) return;
    try {
      window.localStorage.setItem(
        "spatial-science-cell-biology-progress",
        JSON.stringify(completed)
      );
    } catch {
      // The lesson remains usable if browser storage is unavailable.
    }
  }, [completed, progressLoaded]);

  function selectLesson(id: string) {
    setActiveId(id);
    setSelectedAnswer(null);
    setAnswerSubmitted(false);
  }

  const activeLesson =
    lessons.find((lesson) => lesson.id === activeId) ?? lessons[0];

  const isCompleted = completed.includes(activeId);
  const progress = Math.round((completed.length / lessons.length) * 100);

  function toggleCompleted() {
    setCompleted((previous) =>
      previous.includes(activeId)
        ? previous.filter((id) => id !== activeId)
        : [...previous, activeId]
    );
  }

  return (
    <section id="cell-biology-lessons" className="space-y-8 text-white">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
          Biology learning centre
        </p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
          Cell Biology
        </h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-400">
          Study the organisation, structures and processes of cells through
          structured lessons. Begin with the foundations and progress to
          advanced secondary-school biology.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400">Lesson completion</p>
            <p className="mt-1 text-xl font-bold text-emerald-300">
              {completed.length} / {lessons.length} lessons
            </p>
          </div>
          <p className="text-2xl font-bold text-emerald-300">{progress}%</p>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-emerald-400 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
        <nav
          aria-label="Cell Biology lessons"
          className="space-y-2"
        >
          {lessons.map((lesson) => (
            <button
              key={lesson.id}
              onClick={() => selectLesson(lesson.id)}
              className={`w-full rounded-xl border p-4 text-left transition ${
                activeId === lesson.id
                  ? "border-emerald-400 bg-emerald-400/10"
                  : "border-white/10 bg-white/[0.03] hover:border-emerald-400/40"
              }`}
            >
              <span className="block text-sm font-semibold">
                {lesson.title}
              </span>
              <span className="mt-1 block text-xs text-slate-400">
                {lesson.level}
                {completed.includes(lesson.id) ? " · Completed ✓" : ""}
              </span>
            </button>
          ))}
        </nav>

        <article className="rounded-2xl border border-white/10 bg-[#0b1b2c] p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
              {activeLesson.level}
            </span>
            {isCompleted && (
              <span className="text-sm text-emerald-300">
                Completed ✓
              </span>
            )}
          </div>

          <h3 className="mt-5 text-2xl font-bold md:text-3xl">
            {activeLesson.title}
          </h3>

          <p className="mt-4 leading-7 text-slate-300">
            {activeLesson.introduction}
          </p>

          <div className="mt-8 space-y-7">
            {activeLesson.sections.map((section) => (
              <section key={section.heading}>
                <h4 className="text-lg font-semibold text-emerald-200">
                  {section.heading}
                </h4>
                <p className="mt-2 leading-7 text-slate-300">
                  {section.content}
                </p>
              </section>
            ))}
          </div>


          <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.04] p-5">
            <h4 className="text-lg font-semibold text-emerald-200">
              Learning objectives
            </h4>
            <p className="mt-1 text-sm text-slate-400">
              By the end of this lesson, you should be able to:
            </p>
            <ul className="mt-4 space-y-2">
              {learningExtensions[activeId].objectives.map((objective) => (
                <li key={objective} className="flex gap-3 text-sm leading-6 text-slate-300">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  {objective}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <h4 className="text-lg font-semibold text-emerald-200">
              Scientific vocabulary
            </h4>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {learningExtensions[activeId].vocabulary.map((item) => (
                <div key={item.term} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="font-semibold text-slate-100">{item.term}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{item.meaning}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-[#a58a55]/30 bg-[#a58a55]/10 p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#d8c49a]">
              Worked example
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-200">
              {learningExtensions[activeId].example}
            </p>
          </div>

          <div className="mt-6 rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
              Knowledge check
            </p>
            <h4 className="mt-3 font-semibold text-white">
              {learningExtensions[activeId].question}
            </h4>
            <div className="mt-4 space-y-2">
              {learningExtensions[activeId].options.map((option, index) => (
                <button
                  key={option}
                  type="button"
                  disabled={answerSubmitted}
                  onClick={() => setSelectedAnswer(index)}
                  className={`w-full rounded-lg border p-3 text-left text-sm transition ${
                    selectedAnswer === index
                      ? "border-emerald-300 bg-emerald-300/10 text-white"
                      : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-emerald-300/50"
                  } ${answerSubmitted ? "cursor-default" : ""}`}
                >
                  <span className="mr-2 text-emerald-300">
                    {String.fromCharCode(65 + index)}.
                  </span>
                  {option}
                </button>
              ))}
            </div>

            {!answerSubmitted ? (
              <button
                type="button"
                disabled={selectedAnswer === null}
                onClick={() => setAnswerSubmitted(true)}
                className="mt-4 rounded-lg bg-emerald-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Check answer
              </button>
            ) : (
              <div className="mt-4 rounded-lg border border-white/10 bg-black/10 p-4">
                <p className={`font-semibold ${
                  selectedAnswer === learningExtensions[activeId].answer
                    ? "text-emerald-300"
                    : "text-amber-300"
                }`}>
                  {selectedAnswer === learningExtensions[activeId].answer
                    ? "Correct answer."
                    : "Not quite. Review the explanation below."}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {learningExtensions[activeId].explanation}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedAnswer(null);
                    setAnswerSubmitted(false);
                  }}
                  className="mt-3 text-sm font-semibold text-emerald-300 hover:text-emerald-200"
                >
                  Try again
                </button>
              </div>
            )}
          </div>

          <div className="mt-8 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Key learning point
            </p>
            <p className="mt-2 leading-7 text-slate-200">
              {activeLesson.keyPoint}
            </p>
          </div>

          <button
            onClick={toggleCompleted}
            className="mt-7 rounded-lg bg-emerald-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-300"
          >
            {isCompleted ? "Mark as not completed" : "Mark lesson as completed"}
          </button>
        </article>
      </div>
    </section>
  );
}
