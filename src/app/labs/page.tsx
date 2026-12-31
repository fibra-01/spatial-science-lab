import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Calculator,
  ClipboardCheck,
  Dna,
  FlaskConical,
  FlaskRound,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { curriculum, unitsForLab } from "@/data/curriculum";
import { biologyLab } from "@/data/labs/biology";
import { chemistryLab } from "@/data/labs/chemistry";
import { physicsLab } from "@/data/labs/physics";
import { mathematicsLab } from "@/data/labs/mathematics";
import { aiLab } from "@/data/labs/ai";
import {
  getSimulationCount,
  getTotalSimulationCount,
} from "@/data/labs/simulationCatalog";

export const metadata: Metadata = {
  title: "Laboratories | Spatial Science Lab",
  description:
    "Explore five interactive laboratories: Biology, Chemistry, Physics, Mathematics & Computational Science, and AI Science, plus a curriculum-aligned study tutor.",
};

const labs = [
  { data: chemistryLab, href: "/labs/chemistry", icon: FlaskConical },
  { data: biologyLab, href: "/labs/biology", icon: Dna },
  { data: physicsLab, href: "/labs/physics", icon: Zap },
  { data: mathematicsLab, href: "/labs/mathematics", icon: Calculator },
  { data: aiLab, href: "/labs/ai", icon: BrainCircuit },
];

export default function LabsOverviewPage() {
  const totalLessons = curriculum.length;
  const totalSimulations = getTotalSimulationCount();
  const totalQuizzes = labs.reduce(
    (sum, lab) => sum + lab.data.lessons.reduce((inner, lesson) => inner + lesson.quiz.length, 0),
    0
  );
  const labCards = labs.map((lab) => ({
    ...lab,
    lessonCount: unitsForLab(lab.data.id).length,
    simulationCount: getSimulationCount(lab.data.id),
  }));

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F0] text-[#242722]">
      <SiteHeader active="Laboratories" />
      <main className="flex-1">
        <section className="mx-auto max-w-7xl px-4 pb-8 pt-12 sm:px-6 md:pt-16">
          <div className="max-w-3xl">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#9b8050]">
              <span className="h-px w-8 bg-[#b69a66]" />
              Spatial Science Lab / Learning environments
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight md:text-6xl">
              Five laboratories.
              <span className="block font-serif font-normal italic text-[#71816c]">
                One connected way to understand science.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#70716a] md:text-lg">
              Each laboratory combines structured lessons, scientific vocabulary,
              worked examples, guided practice, interactive models, safe virtual
              experiments and explained quizzes. Progress is saved on this device.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap gap-3 text-xs font-medium text-[#5f6059]">
            <span className="rounded-full border border-[#e3ddd1] bg-white px-4 py-2">
              {totalLessons} structured lessons
            </span>
            <span className="rounded-full border border-[#e3ddd1] bg-white px-4 py-2">
              {totalQuizzes} lesson check questions + quiz arenas
            </span>
            <span className="rounded-full border border-[#e3ddd1] bg-white px-4 py-2">
              {totalSimulations} safe virtual experiments
            </span>
            <span className="rounded-full border border-[#d9e3d5] bg-[#f2f6f0] px-4 py-2 text-[#4c6348]">
              Rwanda S1–S6 &amp; advanced extensions
            </span>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {labCards.map(({ data, href, icon: Icon, lessonCount, simulationCount }) => (
              <Link
                key={data.id}
                href={href}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#e8e3d9] bg-white p-7 shadow-[0_8px_30px_rgba(36,39,34,0.035)] transition duration-300 hover:-translate-y-1 hover:border-[#cbb990] hover:shadow-[0_16px_40px_rgba(36,39,34,0.08)]"
              >
                <div
                  className="absolute inset-x-0 top-0 h-1.5"
                  style={{ backgroundColor: data.accent }}
                />
                <div className="flex items-start justify-between gap-4">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: data.accentSoft, color: data.accentDeep }}
                  >
                    <Icon size={24} strokeWidth={1.7} />
                  </span>
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#aaa69b]">
                    LAB {data.code}
                  </span>
                </div>

                <h2 className="mt-6 text-2xl font-semibold tracking-tight text-[#242722]">
                  {data.name}
                </h2>
                <p
                  className="mt-1 font-serif text-base italic"
                  style={{ color: data.accentDeep }}
                >
                  {data.tagline}
                </p>
                <p className="mt-3 flex-1 text-sm leading-7 text-[#77766f]">
                  {data.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2 text-[11px] text-[#6f6f67]">
                  <span className="rounded-full bg-[#f6f3ec] px-2.5 py-1.5">
                    {lessonCount} lessons
                  </span>
                  <span className="rounded-full bg-[#f6f3ec] px-2.5 py-1.5">
                    {simulationCount} virtual experiments
                  </span>
                  <span className="rounded-full bg-[#f6f3ec] px-2.5 py-1.5">
                    Explained quizzes
                  </span>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[#eeeae2] pt-5">
                  <span className="text-xs font-medium text-[#71846d]">
                    Fully available
                  </span>
                  <span
                    className="inline-flex items-center gap-2 text-sm font-semibold transition group-hover:gap-3"
                    style={{ color: data.accentDeep }}
                  >
                    Enter laboratory <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ))}

            <aside className="relative flex flex-col overflow-hidden rounded-3xl bg-[#242722] p-7 text-white shadow-[0_12px_40px_rgba(36,39,34,0.16)]">
              <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full border border-[#d9c59a]/20" />
              <div className="absolute -right-2 -top-2 h-28 w-28 rounded-full border border-[#d9c59a]/15" />
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#e5d3ab]">
                <Sparkles size={24} strokeWidth={1.7} />
              </span>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#d9c59a]">
                Study support
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                AI Science Tutor
              </h2>
              <p className="mt-3 flex-1 text-sm leading-7 text-[#c9c7be]">
                Ask questions in plain language, get explanations grounded in
                these lessons, request worked examples, generate quick quizzes
                and jump straight to relevant topics.
              </p>
              <div className="mt-6 space-y-2 text-xs text-[#b9b7ad]">
                <p className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-[#b9c9a9]" />
                  Local retrieval tutor · no API key required
                </p>
                <p className="flex items-start gap-2">
                  <BookOpen size={14} className="mt-0.5 text-[#b9c9a9]" />
                  Answers cite the lessons they come from
                </p>
              </div>
              <Link
                href="/tutor"
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-[#f3ead8] px-5 py-3.5 text-sm font-semibold text-[#3b3528] transition hover:bg-white"
              >
                Open the tutor <ArrowRight size={16} />
              </Link>
            </aside>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
          <div className="grid gap-5 rounded-3xl border border-[#e8e3d9] bg-white p-6 sm:p-8 md:grid-cols-3">
            <div>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f7f1e6] text-[#8b7043]">
                <BookOpen size={19} />
              </span>
              <h3 className="mt-4 font-semibold">Learn with structure</h3>
              <p className="mt-2 text-sm leading-7 text-[#77766f]">
                Every lesson lists clear objectives, scientific vocabulary,
                worked examples, guided practice and short knowledge checks with explanations.
              </p>
            </div>
            <div>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eef3ec] text-[#4f6a4b]">
                <FlaskRound size={19} />
              </span>
              <h3 className="mt-4 font-semibold">Experiment safely</h3>
              <p className="mt-2 text-sm leading-7 text-[#77766f]">
                Adjust variables in virtual labs and watch results update
                instantly. Models are illustrative and require no chemicals,
                equipment or risky procedures.
              </p>
            </div>
            <div>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eef1f6] text-[#4c5f7e]">
                <ClipboardCheck size={19} />
              </span>
              <h3 className="mt-4 font-semibold">Check and track progress</h3>
              <p className="mt-2 text-sm leading-7 text-[#77766f]">
                Quiz arenas draw questions from across each course, explain
                every answer, and record your best score alongside lesson
                completion on this device.
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
