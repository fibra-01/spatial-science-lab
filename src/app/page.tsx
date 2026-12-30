import Link from "next/link";
import {
  Atom,
  Dna,
  Zap,
  BrainCircuit,
  Calculator,
  ArrowRight,
  Microscope,
  FlaskConical,
  BookOpen,
  Sparkles,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";

import BiologyDashboard from "@/components/labs/biology/BiologyDashboard";
import CellBiologyLessons from "@/components/labs/biology/CellBiologyLessons";
import CellViewer from "@/components/labs/biology/CellViewer";
import DnaTranslator from "@/components/labs/biology/DnaTranslator";
import MoleculeViewer from "@/components/labs/MoleculeViewer";
import ReactionLab from "@/components/labs/chemistry/ReactionLab";
import ProjectileLab from "@/components/labs/physics/ProjectileLab";
import ScienceTutor from "@/components/labs/ScienceTutor";
import LearningHub from "@/components/LearningHub";
import { curriculum } from "@/data/curriculum";

const labs = [
  {
    number: "01",
    title: "Chemistry Laboratory",
    description: "Explore atoms, chemical bonds, molecular structures, reactions, acids and bases, equilibrium and environmental chemistry.",
    icon: Atom,
    accent: "text-emerald-700",
    surface: "bg-emerald-50",
    status: "Full laboratory",
    href: "/labs/chemistry",
  },
  {
    number: "02",
    title: "Biology Laboratory",
    description: "Discover cells, organelles, genetics, human biology, ecology, evolution and the systems that sustain life.",
    icon: Dna,
    accent: "text-green-700",
    surface: "bg-[#edf3e9]",
    status: "Full laboratory",
    href: "/labs/biology",
  },
  {
    number: "03",
    title: "Physics Laboratory",
    description: "Explore motion, forces, energy, waves, electricity, optics, thermal physics and the principles of the physical world.",
    icon: Zap,
    accent: "text-blue-800",
    surface: "bg-blue-50",
    status: "Full laboratory",
    href: "/labs/physics",
  },
  {
    number: "04",
    title: "Mathematics & Computational Science",
    description: "Explore algebra, geometry, trigonometry, functions, statistics, probability, calculus and numerical problem-solving.",
    icon: Calculator,
    accent: "text-violet-800",
    surface: "bg-violet-50",
    status: "Full laboratory",
    href: "/labs/mathematics",
  },
  {
    number: "05",
    title: "AI Science Laboratory",
    description: "Learn how machines learn from data: neural networks, language models, computer vision and responsible evaluation.",
    icon: BrainCircuit,
    accent: "text-[#947542]",
    surface: "bg-[#f4efe5]",
    status: "Full laboratory",
    href: "/labs/ai",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F5F0] text-[#242722]">
      <header className="sticky top-0 z-50 border-b border-[#e8e4da] bg-[#F7F5F0]/95 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#242722] text-[#d9c59a]">
              <Atom size={23} strokeWidth={1.7} />
            </span>
            <span className="text-sm font-bold tracking-[0.12em]">
              SPATIAL <span className="font-normal text-[#8c806b]">SCIENCE LAB</span>
            </span>
          </Link>

          <div className="hidden items-center gap-7 text-sm font-medium text-[#66675f] lg:flex">
            <a href="#laboratories" className="transition hover:text-[#a58a55]">Laboratories</a>
            <a href="#molecule" className="transition hover:text-[#a58a55]">Chemistry</a>
            <a href="#biology" className="transition hover:text-[#a58a55]">Biology</a>
            <a href="#physics" className="transition hover:text-[#a58a55]">Physics</a>
            <Link href="/labs" className="transition hover:text-[#a58a55]">All labs</Link>
            <Link href="/dashboard" className="transition hover:text-[#a58a55]">Dashboard</Link>
            <Link href="/tutor" className="transition hover:text-[#a58a55]">AI Tutor</Link>
            <a href="#about" className="transition hover:text-[#a58a55]">About</a>
          </div>

          <Link
            href="/labs"
            className="flex items-center gap-2 rounded-full bg-[#242722] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#3d443b]"
          >
            Explore labs <ArrowRight size={15} />
          </Link>
        </nav>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 md:grid-cols-2 md:py-32">
        <div>
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#9b8050]">
            <span className="h-px w-8 bg-[#b69a66]" />
            A new dimension of science education
          </p>

          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.12] tracking-tight md:text-7xl">
            Understand science.
            <span className="mt-2 block font-normal text-[#8b8b7e]">
              Explore beyond.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-[#77766f]">
            An interactive science-learning environment where complex ideas
            become easier to understand through exploration, visual models
            and virtual experiences.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#laboratories"
              className="inline-flex items-center gap-3 rounded-lg bg-[#242722] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#3d443b]"
            >
              Discover the laboratories <ArrowRight size={16} />
            </a>
            <a
              href="#about"
              className="inline-flex items-center rounded-lg border border-[#d9d4c8] px-6 py-4 text-sm font-semibold text-[#55564f] transition hover:border-[#a58a55]"
            >
              Our mission
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3 text-xs tracking-wide text-[#89877f]">
            <GraduationCap size={17} />
            <span>Designed for science education · No VR headset required</span>
          </div>
        </div>

        <div className="relative flex min-h-[390px] items-center justify-center overflow-hidden rounded-[2rem] border border-[#e7e0d2] bg-white">
          <div className="absolute h-72 w-72 rounded-full border border-[#e9e2d5]" />
          <div className="absolute h-56 w-56 rounded-full border border-[#e4dac6]" />
          <div className="absolute h-40 w-40 rounded-full border border-[#d8c9aa]" />
          <div className="relative flex flex-col items-center text-center">
            <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#f5f1e8] text-[#a58a55]">
              <Atom size={72} strokeWidth={1} />
            </div>
            <p className="mt-8 text-xs font-semibold tracking-[0.3em] text-[#8c7956]">
              EXPLORE · EXPERIMENT · DISCOVER
            </p>
            <p className="mt-3 text-sm text-[#99968d]">
              Interactive scientific experiences
            </p>
          </div>
          <div className="absolute bottom-6 right-7 text-xs tracking-widest text-[#b4aa97]">
            SSL / 001
          </div>
        </div>
      </section>

      <section className="border-y border-[#e9e4da] bg-white/70">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-9 sm:grid-cols-3">
          <div className="flex items-center gap-4">
            <Microscope className="text-[#9a855f]" size={23} />
            <div>
              <p className="text-sm font-semibold">Explore visually</p>
              <p className="mt-1 text-xs text-[#89877f]">Understand through models</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <FlaskConical className="text-[#879783]" size={23} />
            <div>
              <p className="text-sm font-semibold">Learn interactively</p>
              <p className="mt-1 text-xs text-[#89877f]">Discover scientific ideas</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <BookOpen className="text-[#9a855f]" size={23} />
            <div>
              <p className="text-sm font-semibold">Build understanding</p>
              <p className="mt-1 text-xs text-[#89877f]">Lessons and guided learning</p>
            </div>
          </div>
        </div>
      </section>

      <section id="molecule" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9b8050]">
            01 / Chemistry
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
            Explore molecules in three dimensions
          </h2>
          <p className="mt-4 leading-7 text-[#77766f]">
            Rotate and zoom water, carbon dioxide, ammonia and methane. Select
            atoms to measure bond distances and angles, then compare molecular
            shape and polarity.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-[#e8e3d9] bg-[#fbfaf7] p-3 shadow-sm">
          <MoleculeViewer />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#77766f]">
          <span>Oxygen (O)</span>
          <span>Hydrogen (H)</span>
          <span>Experiment 01 · H₂O</span>
          <Link
            href="/labs/chemistry"
            className="inline-flex items-center gap-1.5 font-semibold text-[#8b6f3d] transition hover:text-[#5f4b26]"
          >
            Open the full Chemistry lab <ArrowRight size={13} />
          </Link>
        </div>

        <div id="chemistry" className="mt-20 scroll-mt-24">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9b8050]">
              Reactions &amp; stoichiometry
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Balance the reaction. Predict the yield.
            </h2>
            <p className="mt-4 leading-7 text-[#77766f]">
              Choose a reaction, enter the available reactant masses and explore
              limiting reagents and theoretical products.
            </p>
          </div>

          <div className="warm-theme overflow-hidden rounded-3xl border border-[#e8e3d9] bg-[#fbfaf7] p-4 shadow-sm sm:p-6">
            <ReactionLab />
          </div>
        </div>
      </section>

      <section id="biology" className="border-y border-[#e9e4da] bg-[#f0f1e9]">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#71846d]">
              02 / Biology
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Explore the animal cell
            </h2>
            <p className="mt-4 leading-7 text-[#77766f]">
              Discover the structures responsible for cellular activities.
              Rotate the 3D cell, select organelles and learn their functions.
            </p>
          </div>

          <div className="mb-12">
            <BiologyDashboard />
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#29364a] bg-[#111d30] p-3">
            <CellViewer />
          </div>

          <div className="warm-theme mt-16 overflow-hidden rounded-3xl border border-[#e8e3d9] bg-[#fbfaf7] p-6 shadow-sm md:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#71846d]">
              Genetics · DNA → RNA → protein
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#242722]">
              Translate a DNA coding strand
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-[#77766f]">
              Follow a coding strand through transcription and translation to
              see its mRNA, codons, protein sequence and GC content.
            </p>
            <div className="mt-6">
              <DnaTranslator />
            </div>
          </div>

          <div className="mt-16 overflow-hidden rounded-3xl border border-[#29364a] bg-[#111d30] p-6 md:p-9">
            <CellBiologyLessons />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[#77766f]">
            <span>Nucleus</span>
            <span>Mitochondria</span>
            <span>Golgi apparatus</span>
            <span>Endoplasmic reticulum</span>
            <span>Vesicles</span>
            <Link
              href="/labs/biology"
              className="inline-flex items-center gap-1.5 font-semibold text-[#526b4c] transition hover:text-[#33462f]"
            >
              Open the full Biology lab <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      <section id="physics" className="bg-white/70">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9b8050]">
              03 / Physics
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Put motion into orbit
            </h2>
            <p className="mt-4 leading-7 text-[#77766f]">
              Adjust launch speed, angle and gravity. Compare the predicted
              flight time, range and peak height across Earth, Mars and the Moon.
            </p>
          </div>

          <div className="warm-theme overflow-hidden rounded-3xl border border-[#e8e3d9] bg-[#fbfaf7] p-4 shadow-sm sm:p-6">
            <ProjectileLab />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[#77766f]">
            <span>Projectile motion</span>
            <span>Earth · Mars · Moon</span>
            <Link
              href="/labs/physics"
              className="inline-flex items-center gap-1.5 font-semibold text-[#8b6f3d] transition hover:text-[#5f4b26]"
            >
              Open the full Physics lab <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      <section id="laboratories" className="mx-auto max-w-7xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9b8050]">
            Learning environments
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
            The virtual laboratories
          </h2>
          <p className="mt-4 leading-7 text-[#77766f]">
            Five scientific learning areas designed to make complex concepts
            easier to explore and understand.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {labs.map((lab) => {
            const Icon = lab.icon;

            return (
              <article
                key={lab.number}
                className="group rounded-2xl border border-[#e8e3d9] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#cbb990] hover:shadow-lg hover:shadow-[#5c5035]/5"
              >
                <div className="flex items-center justify-between">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${lab.surface} ${lab.accent}`}>
                    <Icon size={25} strokeWidth={1.6} />
                  </span>
                  <span className="text-xs tracking-widest text-[#aaa69b]">
                    {lab.number}
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-semibold">{lab.title}</h3>
                <p className="mt-3 min-h-20 text-sm leading-7 text-[#77766f]">
                  {lab.description}
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-[#eeeae2] pt-5">
                  <span className="text-xs font-medium text-[#71846d]">
                    {lab.status}
                  </span>
                  <Link
                    href={lab.href}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#514c40] transition group-hover:text-[#a58a55]"
                  >
                    Explore
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="relative mt-8 overflow-hidden rounded-3xl bg-[#242722] px-7 py-8 text-white shadow-[0_16px_45px_rgba(36,39,34,0.14)] sm:px-9">
          <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full border border-[#d9c59a]/20" />
          <div className="absolute -right-2 -top-6 h-44 w-44 rounded-full border border-[#d9c59a]/15" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#d9c59a]">
                <Sparkles size={14} /> AI Science Tutor
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Ask questions. Get explanations, examples and quick quizzes.
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#c9c7be]">
                The study tutor searches all {curriculum.length} curated lessons, cites the
                lessons behind each answer, recommends safe virtual experiments
                and stays on topic for follow-up questions.
              </p>
              <p className="mt-2 flex items-center gap-2 text-xs text-[#a9a89f]">
                <ShieldCheck size={13} className="text-[#b9c9a9]" />
                Local retrieval tutor · no API key required
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/tutor"
                className="inline-flex items-center gap-2 rounded-xl bg-[#f3ead8] px-5 py-3.5 text-sm font-semibold text-[#3b3528] transition hover:bg-white"
              >
                Open the tutor <ArrowRight size={15} />
              </Link>
              <Link
                href="/labs/ai"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                AI Science lab
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="science-tutor" className="border-y border-[#e9e4da] bg-[#f0f1e9]">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#71846d]">
              Learn with a guide
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Ask the science tutor
            </h2>
            <p className="mt-4 leading-7 text-[#77766f]">
              Ask a focused question and get a clear, step-by-step explanation
              through the secure Science Tutor API. The local curriculum tutor
              answers without an API key or internet connection; if a
              server-side OpenAI key is configured, the route can optionally
              use the external model instead.
            </p>
          </div>

          <div className="warm-theme overflow-hidden rounded-3xl border border-[#e8e3d9] bg-[#fbfaf7] p-4 shadow-sm sm:p-6">
            <ScienceTutor />
          </div>
        </div>
      </section>

      <LearningHub />

      <section id="about" className="border-t border-[#e8e3d9] bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9b8050]">
              Our mission
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Making practical science learning more accessible to every student.
            </h2>
          </div>

          <div>
            <Sparkles className="mb-5 text-[#a58a55]" size={27} strokeWidth={1.5} />
            <p className="leading-8 text-[#77766f]">
              Spatial Science Lab aims to bring interactive scientific
              exploration to ordinary computers, beginning with secondary
              education in Rwanda. Our goal is to help learners move beyond
              memorisation and develop a deeper understanding through
              exploration and guided learning.
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-[#242722] px-6 py-9 text-center text-sm text-[#c5c2b9]">
        <p className="font-semibold tracking-[0.12em] text-white">
          SPATIAL SCIENCE LAB
        </p>
        <p className="mt-3 text-xs text-[#aaa99f]">
          © 2026 Spatial Science Lab. Built for curious minds.
        </p>
      </footer>
    </main>
  );
}
