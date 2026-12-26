import type { Metadata } from "next";
import { BookOpen, Compass, ShieldCheck, Sparkles } from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import TutorChat from "@/components/tutor/TutorChat";
import { biologyLab } from "@/data/labs/biology";
import { chemistryLab } from "@/data/labs/chemistry";
import { physicsLab } from "@/data/labs/physics";
import { mathematicsLab } from "@/data/labs/mathematics";
import { aiLab } from "@/data/labs/ai";

export const metadata: Metadata = {
  title: "AI Science Tutor | Spatial Science Lab",
  description:
    "Ask a curriculum-aligned study tutor for explanations, worked examples, quick quizzes and safe virtual-lab suggestions grounded in the Spatial Science Lab lessons.",
};

const lessonCount =
  biologyLab.lessons.length +
  chemistryLab.lessons.length +
  physicsLab.lessons.length +
  mathematicsLab.lessons.length +
  aiLab.lessons.length;

export default function TutorPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F0] text-[#242722]">
      <SiteHeader active="AI Tutor" />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 md:py-12">
        <section className="mb-8 max-w-4xl">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#9b8050]">
            <span className="h-px w-8 bg-[#b69a66]" />
            Study support / Local retrieval tutor
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.1] tracking-tight text-[#242722] sm:text-5xl">
            Ask. Understand.{" "}
            <span className="font-serif font-normal italic text-[#71816c]">
              Practise.
            </span>
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-[#70716a]">
            Get clear explanations, worked examples, quick knowledge checks and
            safe virtual-lab suggestions drawn directly from the Spatial Science
            Lab curriculum. The tutor shows the lessons behind every answer so
            you can keep exploring.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5 text-xs font-medium text-[#5f6059]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e3ddd1] bg-white px-3.5 py-2">
              <BookOpen size={13} className="text-[#9b8050]" />
              Grounded in {lessonCount} curated lessons
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d9e3d5] bg-[#f2f6f0] px-3.5 py-2 text-[#4c6348]">
              <ShieldCheck size={13} />
              No API key required
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e3ddd1] bg-white px-3.5 py-2">
              <Sparkles size={13} className="text-[#9b8050]" />
              Sources and actions included
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e3ddd1] bg-white px-3.5 py-2">
              <Compass size={13} className="text-[#9b8050]" />
              Follow-up context keeps the topic
            </span>
          </div>
          <p className="mt-4 max-w-3xl text-xs leading-6 text-[#8a887f]">
            This is a deterministic study assistant, not a live large language
            model. It is designed to stay accurate by answering only from the
            curated lesson library. Always check important facts with your
            teacher or textbook.
          </p>
        </section>

        <TutorChat />
      </main>
      <SiteFooter />
    </div>
  );
}
