"use client";

import { useState } from "react";

const modules = [
  {
    id: "cell",
    number: "01",
    title: "Cell Biology",
    icon: "🔬",
    level: "Foundation to Advanced",
    description: "Explore cells, organelles, membranes, transport and cell division.",
    topics: ["Cell theory", "Cell structures", "Membrane transport", "Mitosis and meiosis"],
    color: "emerald",
    status: "Available",
  },
  {
    id: "human",
    number: "02",
    title: "Human Biology",
    icon: "🫀",
    level: "Foundation to Advanced",
    description: "Understand the human body, organ systems and physiological processes.",
    topics: ["Nutrition and digestion", "Respiration", "Circulation", "Nervous system"],
    color: "rose",
    status: "Planned",
  },
  {
    id: "plant",
    number: "03",
    title: "Plant Biology",
    icon: "🌱",
    level: "Foundation to Advanced",
    description: "Investigate plant structures, nutrition, transport and reproduction.",
    topics: ["Plant tissues", "Photosynthesis", "Transpiration", "Plant reproduction"],
    color: "lime",
    status: "Planned",
  },
  {
    id: "genetics",
    number: "04",
    title: "Genetics and Molecular Biology",
    icon: "🧬",
    level: "Advanced",
    description: "Discover DNA, genes, inheritance, variation and biotechnology.",
    topics: ["DNA and RNA", "Protein synthesis", "Inheritance", "Biotechnology"],
    color: "violet",
    status: "Planned",
  },
  {
    id: "ecology",
    number: "05",
    title: "Ecology and Environment",
    icon: "🌍",
    level: "Foundation to Advanced",
    description: "Study ecosystems, biodiversity, populations and environmental interactions.",
    topics: ["Food chains", "Energy flow", "Nutrient cycles", "Conservation"],
    color: "cyan",
    status: "Planned",
  },
  {
    id: "evolution",
    number: "06",
    title: "Evolution and Classification",
    icon: "🦕",
    level: "Intermediate to Advanced",
    description: "Understand biological diversity, classification and evolutionary processes.",
    topics: ["Classification", "Natural selection", "Adaptation", "Evidence for evolution"],
    color: "amber",
    status: "Planned",
  },
  {
    id: "microbiology",
    number: "07",
    title: "Microbiology",
    icon: "🦠",
    level: "Intermediate to Advanced",
    description: "Explore microorganisms and their roles in health, ecosystems and industry.",
    topics: ["Bacteria", "Viruses", "Fungi", "Microbial applications"],
    color: "blue",
    status: "Planned",
  },
  {
    id: "reproduction",
    number: "08",
    title: "Reproduction and Development",
    icon: "🌼",
    level: "Foundation to Advanced",
    description: "Study reproductive systems, fertilisation, development and inheritance.",
    topics: ["Asexual reproduction", "Sexual reproduction", "Fertilisation", "Development"],
    color: "pink",
    status: "Planned",
  },
  {
    id: "biotechnology",
    number: "09",
    title: "Biotechnology",
    icon: "🧪",
    level: "Advanced",
    description: "Discover how biological knowledge is applied in medicine, agriculture and research.",
    topics: ["Genetic engineering", "Tissue culture", "Fermentation", "Bioinformatics"],
    color: "indigo",
    status: "Planned",
  },
  {
    id: "research",
    number: "10",
    title: "Biological Research",
    icon: "📊",
    level: "All levels",
    description: "Develop scientific investigation, microscopy, measurement and data analysis skills.",
    topics: ["Microscopy", "Experimental design", "Data analysis", "Scientific reports"],
    color: "orange",
    status: "Planned",
  },
];

export default function BiologyDashboard() {
  const [search, setSearch] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("All");

  const filteredModules = modules.filter((module) => {
    const matchesSearch =
      `${module.title} ${module.description} ${module.topics.join(" ")}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesLevel =
      selectedLevel === "All" ||
      module.level.toLowerCase().includes(selectedLevel.toLowerCase()) ||
      (selectedLevel === "Foundation" &&
        module.level.includes("Foundation")) ||
      (selectedLevel === "Advanced" &&
        module.level.includes("Advanced"));

    return matchesSearch && matchesLevel;
  });

  return (
    <section className="space-y-10 text-white">
      <div className="relative overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-emerald-500/15 via-[#0b1b2c] to-cyan-500/10 p-8 md:p-12">
        <div className="relative z-10 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-300">
            Spatial Science Lab · Biology
          </p>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">
            Discover the science of life.
          </h2>
          <p className="mt-5 leading-8 text-slate-300">
            Explore living organisms from molecules and cells to entire
            ecosystems. Learn through structured lessons, interactive
            simulations, virtual investigations and assessments.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <span className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-4 py-2 text-emerald-200">
              10 Biology branches
            </span>
            <span className="rounded-full border border-cyan-200/10 bg-white/5 px-4 py-2 text-slate-300">
              S1–S6 and advanced learning
            </span>
            <span className="rounded-full border border-cyan-200/10 bg-white/5 px-4 py-2 text-slate-300">
              Interactive science
            </span>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-12 -top-16 text-[230px] opacity-[0.07]">
          🧬
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-cyan-200/10 bg-white/[0.04] p-5">
          <p className="text-sm text-slate-400">Learning branches</p>
          <p className="mt-2 text-3xl font-bold">10</p>
        </div>
        <div className="rounded-2xl border border-cyan-200/10 bg-white/[0.04] p-5">
          <p className="text-sm text-slate-400">Learning levels</p>
          <p className="mt-2 text-3xl font-bold">4</p>
        </div>
        <div className="rounded-2xl border border-cyan-200/10 bg-white/[0.04] p-5">
          <p className="text-sm text-slate-400">Currently available</p>
          <p className="mt-2 text-3xl font-bold text-cyan-300">1</p>
        </div>
      </div>

      <div>
        <div className="mb-6">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">
            Biology knowledge library
          </p>
          <h3 className="mt-2 text-2xl font-bold md:text-3xl">
            Explore all Biology branches
          </h3>
          <p className="mt-3 text-slate-400">
            Select a subject area to discover its lessons and scientific concepts.
          </p>
        </div>

        <div className="mb-6 grid gap-3 md:grid-cols-[1fr_220px]">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search Biology topics..."
            aria-label="Search Biology topics"
            className="w-full rounded-xl border border-cyan-200/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400"
          />
          <select
            value={selectedLevel}
            onChange={(event) => setSelectedLevel(event.target.value)}
            aria-label="Filter by learning level"
            className="rounded-xl border border-cyan-200/10 bg-[#0b1b2c] px-4 py-3 text-white outline-none focus:border-cyan-400"
          >
            <option value="All">All learning levels</option>
            <option value="Foundation">Foundation</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredModules.map((module) => (
            <article
              key={module.id}
              className="flex flex-col rounded-2xl border border-cyan-200/10 bg-gradient-to-br from-[#12243a]/95 to-[#11172d]/95 shadow-xl shadow-black/20 p-6 transition hover:-translate-y-1 hover:border-cyan-400/50"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-4xl">{module.icon}</span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    module.status === "Available"
                      ? "bg-cyan-400/10 text-cyan-300"
                      : "bg-amber-400/10 text-amber-200"
                  }`}
                >
                  {module.status}
                </span>
              </div>
              <p className="mt-5 text-xs font-semibold tracking-wider text-slate-500">
                MODULE {module.number}
              </p>
              <h4 className="mt-2 text-xl font-bold">{module.title}</h4>
              <p className="mt-2 text-xs text-cyan-300">{module.level}</p>
              <p className="mt-4 flex-1 text-sm leading-6 text-slate-400">
                {module.description}
              </p>
              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Topics
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {module.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-lg bg-white/5 px-2.5 py-1.5 text-xs text-slate-300"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
              {module.status === "Available" ? (
                <a
                  href="#cell-biology-lessons"
                  className="mt-6 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-400 px-4 py-3 text-center text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/10 transition hover:brightness-110"
                >
                  Open Cell Biology →
                </a>
              ) : (
                <div className="mt-6 rounded-xl border border-cyan-200/10 px-4 py-3 text-center text-sm text-slate-500">
                  Learning module planned
                </div>
              )}
            </article>
          ))}
        </div>

        {filteredModules.length === 0 && (
          <p className="rounded-xl border border-cyan-200/10 p-8 text-center text-slate-400">
            No Biology branches match your search.
          </p>
        )}
      </div>

      <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-6">
        <h3 className="text-lg font-bold text-cyan-200">
          Our learning pathway
        </h3>
        <p className="mt-2 leading-7 text-slate-300">
          Begin with secondary-school foundations, progress through S4–S6
          concepts, then explore advanced high-school and introductory
          university Biology. Each module will be expanded with lessons,
          models, safe virtual experiments, worked examples and assessments.
        </p>
      </div>
    </section>
  );
}
