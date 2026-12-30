import Link from "next/link";
import { Atom } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="bg-[#242722] px-6 py-12 text-[#c5c2b9]">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#d9c59a]">
                <Atom size={22} strokeWidth={1.7} />
              </span>
              <p className="font-semibold tracking-[0.12em] text-white">
                SPATIAL SCIENCE LAB
              </p>
            </div>
            <p className="mt-4 text-sm leading-6 text-[#aaa99f]">
              Interactive, safe and curriculum-aligned science learning for
              Rwandan secondary students and curious minds everywhere.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
            <Link href="/labs/biology" className="transition hover:text-white">Biology</Link>
            <Link href="/labs/chemistry" className="transition hover:text-white">Chemistry</Link>
            <Link href="/labs/physics" className="transition hover:text-white">Physics</Link>
            <Link href="/labs/mathematics" className="transition hover:text-white">Mathematics</Link>
            <Link href="/labs/ai" className="transition hover:text-white">AI Science</Link>
            <Link href="/tutor" className="transition hover:text-white">AI Tutor</Link>
            <Link href="/dashboard" className="transition hover:text-white">Dashboard</Link>
            <Link href="/#learning-hub" className="transition hover:text-white">Learning Hub</Link>
            <Link href="/labs" className="transition hover:text-white">All labs</Link>
            <a href="#top" className="transition hover:text-white">Back to top</a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-[#8f8f86]">
          © 2026 Spatial Science Lab. Safe virtual experiments are illustrative
          models for learning, not instructions for physical laboratory work.
        </div>
      </div>
    </footer>
  );
}
