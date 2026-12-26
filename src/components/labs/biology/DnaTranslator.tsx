"use client";

import { useState } from "react";

const bases = ["U", "C", "A", "G"];
const aminoAcids =
  "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG";
const codonTable: Record<string, string> = {};
let codonIndex = 0;

for (const first of bases) {
  for (const second of bases) {
    for (const third of bases) {
      codonTable[`${first}${second}${third}`] = aminoAcids[codonIndex];
      codonIndex += 1;
    }
  }
}

type Translation =
  | { error: string }
  | {
      mrna: string;
      codons: string[];
      protein: string;
      gcPercent: number;
      startPosition: number;
      stopFound: boolean;
    };

function translate(sequence: string): Translation {
  const dna = sequence.toUpperCase().replace(/\s/g, "");
  if (!dna) return { error: "Enter a DNA coding strand to begin." };
  if (!/^[ACGT]+$/.test(dna)) {
    return { error: "Use only DNA bases A, C, G, and T." };
  }

  const mrna = dna.replace(/T/g, "U");
  const gcPercent = Math.round(
    (100 * [...dna].filter((base) => base === "G" || base === "C").length) / dna.length,
  );
  const start = mrna.indexOf("AUG");
  if (start < 0) {
    return { error: `GC content: ${gcPercent}%. No ATG start codon was found.` };
  }

  const codons: string[] = [];
  const peptide: string[] = [];
  let stopFound = false;
  for (let offset = start; offset + 2 < mrna.length; offset += 3) {
    const codon = mrna.slice(offset, offset + 3);
    codons.push(codon);
    const aminoAcid = codonTable[codon];
    if (aminoAcid === "*") {
      stopFound = true;
      break;
    }
    peptide.push(aminoAcid);
  }

  return {
    mrna,
    codons,
    protein: peptide.join(""),
    gcPercent,
    startPosition: start + 1,
    stopFound,
  };
}

export default function DnaTranslator() {
  const [sequence, setSequence] = useState("ATGGCCTTTAAGTAA");
  const result = translate(sequence);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
        <label className="field-label" htmlFor="dna-sequence">
          DNA coding strand <span className="normal-case tracking-normal">(5′ → 3′)</span>
        </label>
        <textarea
          id="dna-sequence"
          className="field-control min-h-36 resize-y font-mono tracking-widest"
          value={sequence}
          spellCheck={false}
          onChange={(event) => setSequence(event.target.value)}
          aria-describedby="dna-help"
        />
        <p id="dna-help" className="mt-3 text-xs leading-5 text-slate-500">
          The model finds the first ATG start codon, reads in triplets, and stops at
          the first in-frame stop codon.
        </p>
        {"error" in result ? (
          <p className="mt-5 rounded-xl border border-amber-300/15 bg-amber-300/[0.06] p-4 text-sm text-amber-100">
            {result.error}
          </p>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="metric-tile">
              <span className="metric-label">GC content</span>
              <strong className="metric-value">{result.gcPercent}%</strong>
            </div>
            <div className="metric-tile">
              <span className="metric-label">Start at base</span>
              <strong className="metric-value">{result.startPosition}</strong>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-200/75">
          Transcription & translation
        </p>
        {"error" in result ? (
          <div className="mt-5 rounded-xl border border-white/8 bg-slate-950/40 p-5 text-sm text-slate-400">
            Enter a valid sequence to see its mRNA and translated peptide.
          </div>
        ) : (
          <>
            <div className="mt-5">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                mRNA
              </p>
              <p className="mt-2 break-all font-mono text-sm leading-7 text-slate-200">
                {result.mrna}
              </p>
            </div>
            <div className="mt-5">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Codons
              </p>
              <p className="mt-2 break-words font-mono text-sm leading-7 text-emerald-200">
                {result.codons.map((codon, index) => (
                  <span key={`${codon}-${index}`}>
                    {index > 0 ? " · " : ""}
                    {codonTable[codon] === "*" ? `${codon} (STOP)` : codon}
                  </span>
                ))}
              </p>
            </div>
            <div className="mt-5 rounded-xl border border-emerald-300/15 bg-emerald-300/[0.06] p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Protein sequence
              </p>
              <p className="mt-2 break-all font-mono text-xl font-semibold tracking-widest text-white">
                {result.protein || "No amino acids translated"}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                {result.protein.length} amino acids ·{" "}
                {result.stopFound ? "in-frame stop codon found" : "no in-frame stop codon"}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
