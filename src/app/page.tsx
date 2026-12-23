import Link from "next/link";

import ReactionLab from "@/components/labs/chemistry/ReactionLab";
import CellViewer from "@/components/labs/biology/CellViewer";
import DnaTranslator from "@/components/labs/biology/DnaTranslator";
import MoleculeViewer from "@/components/labs/MoleculeViewer";
import ProjectileLab from "@/components/labs/physics/ProjectileLab";
import ScienceTutor from "@/components/labs/ScienceTutor";

const laboratories = [
  {
    number: "01",
    title: "Molecules in 3D",
    description: "Rotate a molecule and see how atoms connect in space.",
    icon: "⚛",
    href: "#molecule",
    color: "text-cyan-200",
    glow: "from-cyan-400/15",
  },
  {
    number: "02",
    title: "Reaction studio",
    description: "Explore balanced equations, limiting reactants and yield.",
    icon: "⚗",
    href: "#chemistry",
    color: "text-sky-200",
    glow: "from-blue-400/15",
  },
  {
    number: "03",
    title: "Cell & DNA",
    description: "Explore organelles and translate a DNA coding strand.",
    icon: "🧬",
    href: "#biology",
    color: "text-emerald-200",
    glow: "from-emerald-400/15",
  },
  {
    number: "04",
    title: "Motion lab",
    description: "Change launch conditions and compare worlds.",
    icon: "↗",
    href: "#physics",
    color: "text-amber-200",
    glow: "from-amber-400/15",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
  accent = "text-cyan-200",
}: {
  eyebrow: string;
  title: string;
  description: string;
  accent?: string;
}) {
  return (
    <div className="mb-9 max-w-3xl">
      <p className={`text-xs font-bold uppercase tracking-[0.2em] ${accent}`}>
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-slate-400">{description}</p>
    </div>
  );
}

export default function Home() {
  return (
    <main id="top" className="min-h-screen overflow-hidden bg-[#050b16] text-slate-100">
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#050b16]/85 backdrop-blur-xl">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8"
        >
          <Link href="#top" className="shrink-0 text-sm font-bold tracking-[0.12em] sm:text-base">
            <span className="text-cyan-200">SPATIAL</span>{" "}
            <span className="text-white">SCIENCE LAB</span>
          </Link>
          <div className="hidden items-center gap-6 text-sm text-slate-400 md:flex">
            <Link className="transition hover:text-white" href="#laboratories">Labs</Link>
            <Link className="transition hover:text-white" href="#chemistry">Chemistry</Link>
            <Link className="transition hover:text-white" href="#biology">Biology</Link>
            <Link className="transition hover:text-white" href="#physics">Physics</Link>
            <Link className="transition hover:text-white" href="#tutor">AI tutor</Link>
          </div>
          <Link
            href="#laboratories"
            className="rounded-full bg-cyan-200 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-cyan-100 sm:px-5 sm:text-sm"
          >
            Start exploring
          </Link>
        </nav>
      </header>

      <section className="science-grid relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-[1.05fr_.95fr] md:py-28">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-200/[0.06] px-3 py-1.5 text-xs font-medium text-cyan-100">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-200 shadow-[0_0_12px_#67e8f9]" />
            A virtual lab built for curious minds
          </div>
          <h1 className="mt-7 max-w-3xl text-5xl font-bold leading-[1.05] tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl">
            Make science
            <span className="block bg-gradient-to-r from-cyan-200 via-sky-300 to-violet-300 bg-clip-text text-transparent">
              something you can explore.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            Step inside molecules, balance reactions, translate genetic code and
            experiment with motion—all in one interactive science studio.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#laboratories"
              className="rounded-xl bg-cyan-200 px-5 py-3 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-100"
            >
              Explore the labs <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="#molecule"
              className="rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-200/40 hover:bg-white/[0.08]"
            >
              Try the 3D molecule
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-xs text-slate-500">
            <span><strong className="text-slate-200">4</strong> interactive labs</span>
            <span><strong className="text-slate-200">2</strong> explorable 3D models</span>
            <span>Designed for learning, not memorizing</span>
          </div>
        </div>

        <div
          aria-label="A visual representation of atoms connected in a molecule"
          className="hero-orbit relative mx-auto flex h-[330px] w-full max-w-[500px] items-center justify-center overflow-hidden rounded-[2rem] border border-cyan-100/10 bg-gradient-to-br from-cyan-300/[0.09] via-blue-400/[0.04] to-violet-400/[0.08] sm:h-[390px]"
        >
          <div className="orbit-ring orbit-ring-outer" />
          <div className="orbit-ring orbit-ring-inner" />
          <div className="absolute h-2 w-2 rounded-full bg-cyan-100 shadow-[0_0_28px_8px_rgba(103,232,249,.4)]" />
          <div className="atom-orbit atom-orbit-one">
            <span className="atom-dot bg-cyan-200" />
          </div>
          <div className="atom-orbit atom-orbit-two">
            <span className="atom-dot bg-violet-200" />
          </div>
          <div className="atom-orbit atom-orbit-three">
            <span className="atom-dot bg-amber-200" />
          </div>
          <div className="absolute bottom-7 left-7 rounded-xl border border-white/10 bg-slate-950/65 px-3 py-2 backdrop-blur">
            <p className="text-[10px] uppercase tracking-[0.16em] text-slate-500">Explore</p>
            <p className="mt-1 text-xs font-semibold text-slate-200">Atoms · cells · motion</p>
          </div>
          <div className="absolute right-7 top-7 rounded-xl border border-cyan-100/15 bg-cyan-100/[0.07] px-3 py-2">
            <p className="text-xs font-semibold text-cyan-100">3D learning</p>
            <p className="mt-1 text-[10px] text-slate-400">Rotate · discover · understand</p>
          </div>
        </div>
      </section>

      <section id="laboratories" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <SectionHeading
          eyebrow="Choose your next experiment"
          title="Four ways into science"
          description="Start with a visual model, change the conditions, and see how the results respond."
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {laboratories.map((lab) => (
            <Link
              key={lab.number}
              href={lab.href}
              className={`group rounded-2xl border border-white/[0.09] bg-gradient-to-br ${lab.glow} to-transparent p-5 transition duration-200 hover:-translate-y-1 hover:border-white/20`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-3xl ${lab.color}`} aria-hidden="true">{lab.icon}</span>
                <span className="font-mono text-xs text-slate-600">{lab.number}</span>
              </div>
              <h3 className="mt-7 text-lg font-semibold text-white">{lab.title}</h3>
              <p className="mt-2 min-h-12 text-sm leading-6 text-slate-400">{lab.description}</p>
              <span className={`mt-5 inline-block text-xs font-semibold ${lab.color}`}>
                Open lab <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section id="molecule" className="scroll-mt-24 border-y border-white/[0.06] bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <SectionHeading
            eyebrow="01 · Molecular science"
            title="A molecule, from every angle"
            description="Rotate the water molecule to explore its bent geometry. See how two bonds create a shape that influences water’s properties."
          />
          <MoleculeViewer />
          <div className="mt-5 flex flex-wrap gap-3 text-xs text-slate-400">
            <span className="rounded-full border border-white/10 px-3 py-1.5">🔴 Oxygen · O</span>
            <span className="rounded-full border border-white/10 px-3 py-1.5">⚪ Hydrogen · H</span>
            <span className="rounded-full border border-white/10 px-3 py-1.5">Formula · H₂O</span>
            <span className="rounded-full border border-white/10 px-3 py-1.5">Drag to rotate · scroll to zoom</span>
          </div>
        </div>
      </section>

      <section id="chemistry" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeading
          eyebrow="02 · Chemistry laboratory"
          title="Balance the reaction. Predict the yield."
          description="Choose a reaction, enter the available reactant masses and explore limiting reagents and theoretical products."
          accent="text-sky-200"
        />
        <ReactionLab />
      </section>

      <section id="biology" className="scroll-mt-24 border-y border-white/[0.06] bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <SectionHeading
            eyebrow="03 · Biology laboratory"
            title="From cell structures to genetic code"
            description="Explore an animal cell in 3D, then follow a DNA coding strand through transcription and translation."
            accent="text-emerald-200"
          />
          <CellViewer />
          <div className="mt-6 grid gap-2 text-xs text-slate-400 sm:grid-cols-2 lg:grid-cols-4">
            <span className="rounded-lg border border-white/8 bg-white/[0.025] px-3 py-2">🟣 Nucleus · genetic control</span>
            <span className="rounded-lg border border-white/8 bg-white/[0.025] px-3 py-2">🟠 Mitochondria · ATP production</span>
            <span className="rounded-lg border border-white/8 bg-white/[0.025] px-3 py-2">🟡 Golgi · sorting and packaging</span>
            <span className="rounded-lg border border-white/8 bg-white/[0.025] px-3 py-2">🔵 Endoplasmic reticulum · synthesis</span>
          </div>
          <div className="mt-16">
            <h3 className="mb-6 text-2xl font-bold text-white">DNA → RNA → protein</h3>
            <DnaTranslator />
          </div>
        </div>
      </section>

      <section id="physics" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeading
          eyebrow="04 · Physics laboratory"
          title="Put motion into orbit"
          description="Adjust launch speed, angle and gravity. Compare the predicted flight time, range and peak height."
          accent="text-amber-200"
        />
        <ProjectileLab />
      </section>

      <section id="tutor" className="scroll-mt-24 border-y border-white/[0.06] bg-gradient-to-br from-cyan-200/[0.045] via-transparent to-violet-300/[0.04]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <SectionHeading
            eyebrow="Learn with a guide"
            title="A science tutor that meets you where you are"
            description="Ask a focused question and get a clear, encouraging explanation. The tutor is powered by OpenAI and is available when the server has an API key configured."
            accent="text-violet-200"
          />
          <ScienceTutor />
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.025] p-7 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">Our mission</p>
          <div className="mt-4 grid gap-7 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <h2 className="max-w-3xl text-2xl font-bold leading-tight text-white sm:text-3xl">
                Make practical science learning more accessible to every student.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
                Spatial Science Lab brings interactive scientific exploration to
                ordinary computers, beginning with secondary education in Rwanda.
              </p>
            </div>
            <Link
              href="https://github.com/fibra-01/spatial-science-lab"
              className="text-sm font-semibold text-cyan-200 transition hover:text-white"
              target="_blank"
              rel="noreferrer"
            >
              View the project on GitHub <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.08] px-5 py-7 text-center text-xs text-slate-500">
        © 2026 Spatial Science Lab · Explore · Experiment · Understand
      </footer>
    </main>
  );
}
