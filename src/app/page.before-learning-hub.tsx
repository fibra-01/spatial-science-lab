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
} from "lucide-react";

import BiologyDashboard from "@/components/labs/biology/BiologyDashboard";
import CellBiologyLessons from "@/components/labs/biology/CellBiologyLessons";
import CellViewer from "@/components/labs/biology/CellViewer";
import MoleculeViewer from "@/components/labs/MoleculeViewer";

const labs = [
  {
    number: "01",
    title: "Chemistry Laboratory",
    description: "Explore atoms, chemical bonds, molecular structures and reactions through interactive scientific models.",
    icon: Atom,
    accent: "text-emerald-700",
    surface: "bg-emerald-50",
    status: "Interactive experience",
    href: "#molecule",
  },
  {
    number: "02",
    title: "Biology Laboratory",
    description: "Discover cells, organelles, genetics, human biology and the systems that sustain life.",
    icon: Dna,
    accent: "text-green-700",
    surface: "bg-[#edf3e9]",
    status: "Interactive experience",
    href: "#biology",
  },
  {
    number: "03",
    title: "Physics Laboratory",
    description: "Explore motion, forces, energy, waves, electricity and the principles of the physical world.",
    icon: Zap,
    accent: "text-blue-800",
    surface: "bg-blue-50",
    status: "In development",
    href: "#laboratories",
  },
  {
    number: "04",
    title: "Mathematics & Computing",
    description: "Explore mathematical concepts, visual models, computational thinking and scientific problem-solving.",
    icon: Calculator,
    accent: "text-violet-800",
    surface: "bg-violet-50",
    status: "In development",
    href: "#laboratories",
  },
  {
    number: "05",
    title: "AI Science Tutor",
    description: "Get guided explanations and learning support for scientific concepts and problem-solving.",
    icon: BrainCircuit,
    accent: "text-[#947542]",
    surface: "bg-[#f4efe5]",
    status: "In development",
    href: "#laboratories",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F5F0] text-[#242722]">
      <header className="sticky top-0 z-50 border-b border-[#e8e4da] bg-[#F7F5F0]/95 backdrop-blur-md">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#242722] text-[#d9c59a]">
              <Atom size={23} strokeWidth={1.7} />
            </span>
            <span className="text-sm font-bold tracking-[0.12em]">
              SPATIAL <span className="font-normal text-[#8c806b]">SCIENCE LAB</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-[#66675f] md:flex">
            <a href="#laboratories" className="transition hover:text-[#a58a55]">Laboratories</a>
            <a href="#molecule" className="transition hover:text-[#a58a55]">Chemistry</a>
            <a href="#biology" className="transition hover:text-[#a58a55]">Biology</a>
            <a href="#about" className="transition hover:text-[#a58a55]">About</a>
          </div>

          <a
            href="#laboratories"
            className="flex items-center gap-2 rounded-full bg-[#242722] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#3d443b]"
          >
            Explore labs <ArrowRight size={15} />
          </a>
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
            Explore a water molecule
          </h2>
          <p className="mt-4 leading-7 text-[#77766f]">
            Rotate and zoom the three-dimensional structure of water.
            Discover how oxygen and hydrogen atoms connect.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-[#29364a] bg-[#111d30] p-3 shadow-sm">
          <MoleculeViewer />
        </div>

        <div className="mt-5 flex flex-wrap gap-6 text-xs text-[#77766f]">
          <span>Oxygen (O)</span>
          <span>Hydrogen (H)</span>
          <span>Experiment 01 · H₂O</span>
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

          <div className="mt-16 overflow-hidden rounded-3xl border border-[#29364a] bg-[#111d30] p-6 md:p-9">
            <CellBiologyLessons />
          </div>

          <div className="mt-6 flex flex-wrap gap-5 text-xs text-[#77766f]">
            <span>Nucleus</span>
            <span>Mitochondria</span>
            <span>Golgi apparatus</span>
            <span>Endoplasmic reticulum</span>
            <span>Vesicles</span>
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
            const available = lab.number === "01" || lab.number === "02";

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
                  <span className={`text-xs font-medium ${available ? "text-[#71846d]" : "text-[#9b8050]"}`}>
                    {lab.status}
                  </span>
                  <a
                    href={lab.href}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#514c40] transition group-hover:text-[#a58a55]"
                  >
                    {available ? "Explore" : "Learn more"}
                    <ArrowRight size={14} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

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
