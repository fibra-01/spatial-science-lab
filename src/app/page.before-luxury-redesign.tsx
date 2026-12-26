import BiologyDashboard from "@/components/labs/biology/BiologyDashboard";
import CellBiologyLessons from "@/components/labs/biology/CellBiologyLessons";
import CellViewer from "@/components/labs/biology/CellViewer";
import MoleculeViewer from "@/components/labs/MoleculeViewer";

const labs = [
  {
    number: "01",
    title: "Molecular Science",
    description:
      "Explore atoms, bonds, molecules and chemical structures in 3D.",
    icon: "⚛️",
    color: "from-cyan-500/20 to-blue-500/5",
  },
  {
    number: "02",
    title: "Biology Laboratory",
    description:
      "Discover cells, organelles and transport across cell membranes.",
    icon: "🧬",
    color: "from-emerald-500/20 to-green-500/5",
  },
  {
    number: "03",
    title: "Physics Laboratory",
    description:
      "Experiment with motion, forces, energy, waves and electricity.",
    icon: "⚡",
    color: "from-amber-500/20 to-orange-500/5",
  },
  {
    number: "04",
    title: "AI Science Tutor",
    description:
      "Get guided explanations and support while learning science.",
    icon: "🤖",
    color: "from-violet-500/20 to-purple-500/5",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#07111f] text-white">
      {/* NAVIGATION */}
      <header className="border-b border-white/10">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="text-xl font-bold">
            <span className="text-cyan-400">SPATIAL</span> SCIENCE LAB
          </a>

          <div className="hidden gap-8 text-sm text-slate-300 md:flex">
            <a href="#laboratories">Laboratories</a>
            <a href="#molecule">Chemistry</a>
            <a href="#biology">Biology</a>
            <a href="#about">About</a>
          </div>

          <a
            href="#laboratories"
            className="rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950"
          >
            Explore labs
          </a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
        <div>
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            The future of science education
          </p>

          <h1 className="text-5xl font-bold leading-tight md:text-7xl">
            Science is better when you can
            <span className="text-cyan-400"> explore it.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
            A virtual science laboratory where students learn by exploring
            interactive 3D models, experiments and scientific simulations.
          </p>

          <div className="mt-9">
            <a
              href="#laboratories"
              className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950"
            >
              Discover the laboratories →
            </a>
          </div>

          <p className="mt-8 text-sm text-slate-500">
            Designed for secondary science education · No VR required
          </p>
        </div>

        <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-violet-500/10">
          <div className="absolute h-64 w-64 rounded-full border border-cyan-300/20" />
          <div className="absolute h-48 w-48 rounded-full border border-cyan-300/30" />

          <div className="relative text-center">
            <div className="text-8xl">⚛️</div>

            <p className="mt-5 text-sm tracking-[0.3em] text-cyan-300">
              EXPLORE · EXPERIMENT · DISCOVER
            </p>

            <p className="mt-2 text-xs text-slate-500">
              Interactive science experiences
            </p>
          </div>
        </div>
      </section>

      {/* CHEMISTRY LABORATORY */}
      <section
        id="molecule"
        className="mx-auto max-w-7xl px-6 py-16"
      >
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Interactive chemistry experience
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            Explore a Water Molecule
          </h2>

          <p className="mt-3 max-w-2xl text-slate-400">
            Rotate and zoom the 3D structure of water. Discover how oxygen
            and hydrogen atoms connect.
          </p>
        </div>

        <MoleculeViewer />

        <div className="mt-5 flex flex-wrap gap-5 text-sm text-slate-400">
          <span>🔴 Oxygen (O)</span>
          <span>⚪ Hydrogen (H)</span>
          <span>Experiment 01 · Chemistry · H₂O</span>
        </div>
      </section>

      {/* BIOLOGY LABORATORY */}
      <section
        id="biology"
        className="mx-auto max-w-7xl px-6 py-20"
      >
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Interactive biology experience
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Explore the Animal Cell
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            Discover the structures responsible for cellular activities.
            Rotate the 3D cell, select organelles and learn their functions.
          </p>
        </div>


        <div className="mb-12">
          <BiologyDashboard />
        </div>

        <CellViewer />

      <div className="mt-16">
        <CellBiologyLessons />
      </div>

        <div className="mt-5 flex flex-wrap gap-4 text-xs text-slate-500">
          <span>🟣 Nucleus</span>
          <span>🟠 Mitochondria</span>
          <span>🟡 Golgi apparatus</span>
          <span>🔵 Endoplasmic reticulum</span>
          <span>🟢 Vesicles</span>
        </div>
      </section>

      {/* FOUR VIRTUAL LABORATORIES */}
      <section
        id="laboratories"
        className="mx-auto max-w-7xl px-6 py-20"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
          Explore and learn
        </p>

        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
          Virtual laboratories
        </h2>

        <p className="mt-4 max-w-2xl text-slate-400">
          Four learning environments designed to make complex scientific
          concepts easier to understand.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {labs.map((lab) => (
            <article
              key={lab.number}
              className={`rounded-2xl border border-white/10 bg-gradient-to-br ${lab.color} p-6 transition hover:-translate-y-1 hover:border-cyan-400/40`}
            >
              <div className="flex items-center justify-between">
                <span className="text-4xl">{lab.icon}</span>
                <span className="text-sm text-slate-500">
                  {lab.number}
                </span>
              </div>

              <h3 className="mt-8 text-xl font-semibold">
                {lab.title}
              </h3>

              <p className="mt-3 min-h-20 text-sm leading-6 text-slate-400">
                {lab.description}
              </p>

              <div className="mt-6 border-t border-white/10 pt-4">
                {lab.number === "02" ? (
                  <a
                    href="#biology"
                    className="text-xs font-semibold text-emerald-400"
                  >
                    Explore Biology →
                  </a>
                ) : (
                  <span className="text-xs font-medium text-cyan-300">
                    Coming soon
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="border-t border-white/10 bg-white/[0.02]"
      >
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Our mission
          </p>

          <h2 className="mt-4 max-w-3xl text-3xl font-bold md:text-4xl">
            Making practical science learning more accessible to every student.
          </h2>

          <p className="mt-6 max-w-2xl leading-8 text-slate-400">
            Spatial Science Lab aims to bring interactive scientific
            exploration to ordinary computers, beginning with secondary
            education in Rwanda.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-500">
        © 2026 Spatial Science Lab. Built for curious minds.
      </footer>
    </main>
  );
}