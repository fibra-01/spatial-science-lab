"use client";

import { useState } from "react";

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

export default function CellBiologyLessons() {
  const [activeId, setActiveId] = useState(lessons[0].id);
  const [completed, setCompleted] = useState<string[]>([]);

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
              onClick={() => setActiveId(lesson.id)}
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
