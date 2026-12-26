"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Microscope,
  HeartPulse,
  Sprout,
  Dna,
  Leaf,
  GitBranch,
  Bug,
  Flower2,
  FlaskConical,
  ChartBar,
  Search,
  BookOpen,
  ArrowUpRight,
  GraduationCap,
  ChevronDown,
  Sparkles,
} from "lucide-react";

const modules = [
  {
    id: "cell",
    number: "01",
    title: "Cell Biology",
    icon: Microscope,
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
    icon: HeartPulse,
    level: "Foundation to Advanced",
    description: "Understand the human body, organ systems and physiological processes.",
    topics: ["Nutrition and digestion", "Respiration", "Circulation", "Nervous system"],
    color: "rose",
    status: "Available",
  },
  {
    id: "plant",
    number: "03",
    title: "Plant Biology",
    icon: Sprout,
    level: "Foundation to Advanced",
    description: "Investigate plant structures, nutrition, transport and reproduction.",
    topics: ["Plant tissues", "Photosynthesis", "Transpiration", "Plant reproduction"],
    color: "lime",
    status: "Available",
  },
  {
    id: "genetics",
    number: "04",
    title: "Genetics and Molecular Biology",
    icon: Dna,
    level: "Advanced",
    description: "Discover DNA, genes, inheritance, variation and biotechnology.",
    topics: ["DNA and RNA", "Protein synthesis", "Inheritance", "Biotechnology"],
    color: "violet",
    status: "Available",
  },
  {
    id: "ecology",
    number: "05",
    title: "Ecology and Environment",
    icon: Leaf,
    level: "Foundation to Advanced",
    description: "Study ecosystems, biodiversity, populations and environmental interactions.",
    topics: ["Food chains", "Energy flow", "Nutrient cycles", "Conservation"],
    color: "cyan",
    status: "Available",
  },
  {
    id: "evolution",
    number: "06",
    title: "Evolution and Classification",
    icon: GitBranch,
    level: "Intermediate to Advanced",
    description: "Understand biological diversity, classification and evolutionary processes.",
    topics: ["Classification", "Natural selection", "Adaptation", "Evidence for evolution"],
    color: "amber",
    status: "Available",
  },
  {
    id: "microbiology",
    number: "07",
    title: "Microbiology",
    icon: Bug,
    level: "Intermediate to Advanced",
    description: "Explore microorganisms and their roles in health, ecosystems and industry.",
    topics: ["Bacteria", "Viruses", "Fungi", "Microbial applications"],
    color: "blue",
    status: "Available",
  },
  {
    id: "reproduction",
    number: "08",
    title: "Reproduction and Development",
    icon: Flower2,
    level: "Foundation to Advanced",
    description: "Study reproductive systems, fertilisation, development and inheritance.",
    topics: ["Asexual reproduction", "Sexual reproduction", "Fertilisation", "Development"],
    color: "pink",
    status: "Available",
  },
  {
    id: "biotechnology",
    number: "09",
    title: "Biotechnology",
    icon: FlaskConical,
    level: "Advanced",
    description: "Discover how biological knowledge is applied in medicine, agriculture and research.",
    topics: ["Genetic engineering", "Tissue culture", "Fermentation", "Bioinformatics"],
    color: "indigo",
    status: "Available",
  },
  {
    id: "research",
    number: "10",
    title: "Biological Research",
    icon: ChartBar,
    level: "All levels",
    description: "Develop scientific investigation, microscopy, measurement and data analysis skills.",
    topics: ["Microscopy", "Experimental design", "Data analysis", "Scientific reports"],
    color: "orange",
    status: "Available",
  },
];

const moduleLessonIds: Record<string, string> = {
  cell: "cell-biology",
  human: "human-biology",
  plant: "plant-biology",
  genetics: "genetics",
  ecology: "ecology",
  evolution: "evolution",
  microbiology: "microbiology",
  reproduction: "reproduction",
  biotechnology: "biotechnology",
  research: "research",
};

const accents: Record<string, { icon: string; surface: string; border: string; line: string }> = {
  emerald: {
    icon: "text-emerald-700",
    surface: "bg-emerald-50",
    border: "border-emerald-100",
    line: "bg-emerald-600",
  },
  rose: {
    icon: "text-rose-700",
    surface: "bg-rose-50",
    border: "border-rose-100",
    line: "bg-rose-500",
  },
  lime: {
    icon: "text-lime-800",
    surface: "bg-lime-50",
    border: "border-lime-100",
    line: "bg-lime-600",
  },
  violet: {
    icon: "text-violet-700",
    surface: "bg-violet-50",
    border: "border-violet-100",
    line: "bg-violet-600",
  },
  cyan: {
    icon: "text-cyan-800",
    surface: "bg-cyan-50",
    border: "border-cyan-100",
    line: "bg-cyan-600",
  },
  amber: {
    icon: "text-amber-800",
    surface: "bg-amber-50",
    border: "border-amber-100",
    line: "bg-amber-600",
  },
  blue: {
    icon: "text-blue-700",
    surface: "bg-blue-50",
    border: "border-blue-100",
    line: "bg-blue-600",
  },
  pink: {
    icon: "text-pink-700",
    surface: "bg-pink-50",
    border: "border-pink-100",
    line: "bg-pink-600",
  },
  indigo: {
    icon: "text-indigo-700",
    surface: "bg-indigo-50",
    border: "border-indigo-100",
    line: "bg-indigo-600",
  },
  orange: {
    icon: "text-orange-700",
    surface: "bg-orange-50",
    border: "border-orange-100",
    line: "bg-orange-600",
  },
};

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
    <section className="space-y-10 text-[#242722]">
      {/* Biology introduction */}
      <div className="relative isolate overflow-hidden rounded-[2rem] border border-[#e8e4d9] bg-gradient-to-br from-white via-[#f5f6ef] to-[#e9eee5] px-7 py-10 shadow-sm md:px-12 md:py-14">
        <div className="absolute -right-10 -top-12 -z-10 text-[#879783]/10">
          <Dna size={300} strokeWidth={0.65} />
        </div>

        <div className="relative max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#71816c]">
            <span className="h-px w-7 bg-[#9b8050]" />
            Spatial Science Lab
            <span className="text-[#b6aa91]">/</span>
            Biology
          </div>

          <h2 className="mt-6 max-w-2xl text-4xl font-semibold leading-[1.12] tracking-tight text-[#242722] md:text-6xl">
            Discover the
            <span className="block font-serif font-normal italic text-[#71816c]">
              science of life.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#77766f] md:text-lg">
            Explore living organisms from molecules and cells to entire
            ecosystems. Learn through structured lessons, interactive
            simulations, virtual investigations and assessments.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full border border-[#dce5d8] bg-white/80 px-4 py-2 text-xs font-medium text-[#53664f]">
              10 Biology branches
            </span>
            <span className="rounded-full border border-[#e8e2d5] bg-white/80 px-4 py-2 text-xs font-medium text-[#77766f]">
              S1–S6 and advanced learning
            </span>
            <span className="rounded-full border border-[#e8e2d5] bg-white/80 px-4 py-2 text-xs font-medium text-[#77766f]">
              Interactive science
            </span>
            <Link
              href="/labs/biology"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#242722] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#3d443b]"
            >
              Open full lab <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>

        <div className="absolute bottom-7 right-8 hidden items-center gap-3 text-[#879783]/50 lg:flex">
          <div className="h-px w-12 bg-[#b6c2ae]" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em]">
            Life sciences
          </span>
        </div>
      </div>

      {/* Learning overview */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#e9e6de] bg-white p-6 shadow-[0_3px_16px_rgba(36,39,34,0.03)]">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#77766f]">Learning branches</p>
            <BookOpen size={19} className="text-[#879783]" strokeWidth={1.6} />
          </div>
          <p className="mt-4 text-4xl font-semibold tracking-tight text-[#242722]">10</p>
          <p className="mt-2 text-xs text-[#929087]">Biology subject areas</p>
        </div>

        <div className="rounded-2xl border border-[#e9e6de] bg-white p-6 shadow-[0_3px_16px_rgba(36,39,34,0.03)]">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#77766f]">Learning levels</p>
            <GraduationCap size={20} className="text-[#9b8050]" strokeWidth={1.6} />
          </div>
          <p className="mt-4 text-4xl font-semibold tracking-tight text-[#242722]">4</p>
          <p className="mt-2 text-xs text-[#929087]">From foundations to specialist topics</p>
        </div>

        <div className="rounded-2xl border border-[#dce5d8] bg-[#f1f4ed] p-6 shadow-[0_3px_16px_rgba(36,39,34,0.03)]">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#65745f]">Currently available</p>
            <Sparkles size={19} className="text-[#71816c]" strokeWidth={1.6} />
          </div>
          <p className="mt-4 text-4xl font-semibold tracking-tight text-[#42583e]">{modules.length}</p>
          <p className="mt-2 text-xs text-[#71816c]">Interactive learning modules</p>
        </div>
      </div>

      {/* Module library */}
      <div>
        <div className="mb-7">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9b8050]">
            Biology knowledge library
          </p>
          <h3 className="mt-3 text-3xl font-semibold tracking-tight text-[#242722] md:text-4xl">
            Explore the living world.
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#77766f]">
            Select a subject area to discover its lessons, scientific concepts
            and learning opportunities.
          </p>
        </div>

        {/* Search and filters */}
        <div className="mb-7 grid gap-3 md:grid-cols-[1fr_240px]">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9a998f]"
              strokeWidth={1.7}
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search Biology topics..."
              aria-label="Search Biology topics"
              className="w-full rounded-xl border border-[#e5e2d9] bg-white py-3.5 pl-11 pr-4 text-sm text-[#242722] outline-none transition placeholder:text-[#aaa89f] focus:border-[#9aaa91] focus:ring-2 focus:ring-[#879783]/10"
            />
          </div>

          <div className="relative">
            <select
              value={selectedLevel}
              onChange={(event) => setSelectedLevel(event.target.value)}
              aria-label="Filter by learning level"
              className="w-full appearance-none rounded-xl border border-[#e5e2d9] bg-white px-4 py-3.5 pr-10 text-sm text-[#55574f] outline-none transition focus:border-[#9aaa91] focus:ring-2 focus:ring-[#879783]/10"
            >
              <option value="All">All learning levels</option>
              <option value="Foundation">Foundation</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
            <ChevronDown
              size={17}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#929087]"
            />
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between">
          <p className="text-xs text-[#929087]">
            Showing <span className="font-semibold text-[#55574f]">{filteredModules.length}</span> of 10 branches
          </p>
          {(search || selectedLevel !== "All") && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedLevel("All");
              }}
              className="text-xs font-semibold text-[#71816c] transition hover:text-[#42583e]"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Biology module cards */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredModules.map((module) => {
            const Icon = module.icon;
            const accent = accents[module.color] ?? accents.emerald;

            return (
              <article
                key={module.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#e9e6de] bg-white p-6 shadow-[0_4px_20px_rgba(36,39,34,0.035)] transition duration-300 hover:-translate-y-1 hover:border-[#cbd5c5] hover:shadow-[0_14px_35px_rgba(36,39,34,0.08)]"
              >
                <div className={`absolute inset-x-0 top-0 h-[3px] ${accent.line} opacity-70`} />

                <div className="flex items-start justify-between gap-3">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${accent.surface} ${accent.border} border`}>
                    <Icon size={23} strokeWidth={1.65} className={accent.icon} />
                  </div>

                  <span className="rounded-full border border-[#dce5d8] bg-[#f1f4ed] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#526b4c]">
                    {module.status}
                  </span>
                </div>

                <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a19e93]">
                  Module {module.number}
                </p>

                <h4 className="mt-2 min-h-[3.5rem] text-xl font-semibold leading-snug tracking-tight text-[#292c26]">
                  {module.title}
                </h4>

                <p className="mt-2 text-xs font-medium text-[#71816c]">
                  {module.level}
                </p>

                <p className="mt-4 min-h-[4.5rem] flex-1 text-sm leading-6 text-[#77766f]">
                  {module.description}
                </p>

                <div className="mt-5 border-t border-[#efede7] pt-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9a998f]">
                    Key topics
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {module.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-lg border border-[#eeece6] bg-[#f8f7f3] px-2.5 py-1.5 text-[11px] text-[#686960]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/labs/biology#${moduleLessonIds[module.id] ?? "cell-biology"}`}
                  className="mt-6 flex items-center justify-between rounded-xl bg-[#536b4d] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#42583e]"
                >
                  <span>Open module</span>
                  <ArrowUpRight size={17} strokeWidth={1.8} />
                </Link>
              </article>
            );
          })}
        </div>

        {filteredModules.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#dcd9cf] bg-white px-6 py-12 text-center">
            <Search size={26} className="mx-auto text-[#aaa89f]" strokeWidth={1.5} />
            <p className="mt-4 font-semibold text-[#55574f]">
              No Biology branches found
            </p>
            <p className="mt-2 text-sm text-[#929087]">
              Try another search term or choose a different learning level.
            </p>
          </div>
        )}
      </div>

      {/* Learning pathway */}
      <div className="relative overflow-hidden rounded-2xl border border-[#e4e5d9] bg-[#f0f2eb] p-7 md:p-9">
        <div className="absolute -right-8 -top-8 text-[#879783]/10">
          <GraduationCap size={180} strokeWidth={0.8} />
        </div>

        <div className="relative max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#71816c]">
            <span className="h-px w-6 bg-[#9b8050]" />
            Your academic journey
          </div>

          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#292c26]">
            A pathway from foundations to discovery.
          </h3>

          <p className="mt-3 text-sm leading-7 text-[#70736a]">
            Begin with secondary-school foundations, progress through S4–S6
            concepts, then explore advanced high-school and introductory
            university Biology. Every module includes structured lessons,
            scientific vocabulary, worked examples, safe virtual experiments and
            explained quizzes, with progress saved on this device.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-medium text-[#65745f]">
            <span className="rounded-full border border-[#d7dfd1] bg-white/70 px-3 py-2">S1–S3 Foundations</span>
            <ArrowUpRight size={14} className="text-[#9b8050]" />
            <span className="rounded-full border border-[#d7dfd1] bg-white/70 px-3 py-2">S4–S6 Advanced</span>
            <ArrowUpRight size={14} className="text-[#9b8050]" />
            <span className="rounded-full border border-[#d7dfd1] bg-white/70 px-3 py-2">Further Exploration</span>
          </div>
        </div>
      </div>
    </section>
  );
}
