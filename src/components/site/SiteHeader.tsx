"use client";

import { useState } from "react";
import Link from "next/link";
import { Atom, Menu, X, BrainCircuit } from "lucide-react";

const links = [
  { href: "/labs", label: "Laboratories" },
  { href: "/labs/biology", label: "Biology" },
  { href: "/labs/chemistry", label: "Chemistry" },
  { href: "/labs/physics", label: "Physics" },
  { href: "/labs/mathematics", label: "Maths" },
  { href: "/labs/ai", label: "AI Science" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/tutor", label: "AI Tutor" },
];

export default function SiteHeader({ active }: { active?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e8e4da] bg-[#F7F5F0]/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Spatial Science Lab home">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#242722] text-[#d9c59a]">
            <Atom size={23} strokeWidth={1.7} />
          </span>
          <span className="text-sm font-bold tracking-[0.12em]">
            SPATIAL <span className="font-normal text-[#8c806b]">SCIENCE LAB</span>
          </span>
        </Link>

        <div className="hidden items-center gap-5 text-[13px] font-medium text-[#66675f] lg:flex">
          {links.slice(0, 6).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition hover:text-[#a58a55] ${
                active === link.label ? "text-[#8b6f3d]" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/tutor"
            className={`hidden items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition sm:inline-flex ${
              active === "AI Tutor"
                ? "bg-[#a58a55] text-white"
                : "bg-[#242722] text-white hover:bg-[#3d443b]"
            }`}
          >
            <BrainCircuit size={15} />
            AI Tutor
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#dfd9cc] bg-white text-[#4a4b44] lg:hidden"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-[#e8e4da] bg-[#F7F5F0] px-4 pb-5 pt-2 lg:hidden">
          <div className="grid gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-3 text-sm font-medium transition ${
                  active === link.label
                    ? "bg-[#242722] text-white"
                    : "text-[#4f5049] hover:bg-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
