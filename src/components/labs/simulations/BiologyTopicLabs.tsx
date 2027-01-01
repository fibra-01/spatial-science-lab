"use client";

import { useMemo, useState } from "react";
import { Note, SimCard } from "./SimUI";

type KeyNode =
  | { question: string; yes: KeyNode; no: KeyNode }
  | { result: string; group: string; explanation: string };

const leaf = (group: string, explanation: string): KeyNode => ({
  result: group,
  group,
  explanation,
});

const KEY_TREE: KeyNode = {
  question: "Does the organism have a backbone?",
  yes: {
    question: "Does it have feathers?",
    yes: leaf("Bird", "Feathers are a defining observable feature of birds in this simplified key."),
    no: {
      question: "Does it have hair or fur?",
      yes: leaf("Mammal", "Hair or fur is a characteristic feature of mammals."),
      no: {
        question: "Does it have fins and gills throughout its adult life?",
        yes: leaf("Fish", "Fins and gills are the distinguishing features used for fish in this simplified key."),
        no: leaf("Other vertebrate", "This key places the organism among vertebrates not separated into the other groups. More traits are needed for finer identification."),
      },
    },
  },
  no: {
    question: "Does it have six jointed legs?",
    yes: leaf("Insect", "Six jointed legs are a defining feature of adult insects."),
    no: {
      question: "Does it have a visible external shell?",
      yes: leaf("Shelled mollusc", "A visible shell is used here to identify a simplified shelled-mollusc group."),
      no: leaf("Worm-like invertebrate", "Without a backbone, six legs or a visible shell, this simplified key places it in a worm-like invertebrate group."),
    },
  },
};

function resolveNode(path: boolean[]): KeyNode {
  let node = KEY_TREE;
  for (const answer of path) {
    if ("result" in node) break;
    node = answer ? node.yes : node.no;
  }
  return node;
}

export function ClassificationKeyLab() {
  const [path, setPath] = useState<boolean[]>([]);
  const current = useMemo(() => resolveNode(path), [path]);
  const finished = "result" in current;

  return (
    <SimCard
      title="Interactive dichotomous identification key"
      subtitle="Follow paired, observable choices to classify a simplified example organism. Each answer narrows the possible group."
      accent="#5f7c5d"
    >
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-2xl border border-[#e8e2d7] bg-[#fbfaf7] p-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-wide text-[#7c806f]">Identification progress</span>
            <span className="text-xs text-[#77776f]">Step {finished ? path.length : path.length + 1}</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#e8e4dc]" role="progressbar" aria-label="Identification progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={finished ? 100 : Math.min(90, (path.length + 1) * 20)}>
            <div className="h-full rounded-full bg-[#7a9a78] transition-all" style={{ width: finished ? "100%" : `${Math.min(90, (path.length + 1) * 20)}%` }} />
          </div>
          {!finished ? (
            <>
              <h3 aria-live="polite" className="mt-6 text-lg font-semibold text-[#3e443c]">{current.question}</h3>
              <p className="mt-2 text-sm leading-6 text-[#77776f]">Choose the statement that matches the organism&apos;s observable features. If a feature cannot be observed, do not guess; gather better evidence.</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <button type="button" onClick={() => setPath((previous) => [...previous, true])} className="rounded-xl border border-[#c9d8c5] bg-white px-4 py-3 text-sm font-semibold text-[#4f6e4c] transition hover:bg-[#f1f6ef] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f7c5d]">Yes</button>
                <button type="button" onClick={() => setPath((previous) => [...previous, false])} className="rounded-xl border border-[#e3ded3] bg-white px-4 py-3 text-sm font-semibold text-[#55564f] transition hover:bg-[#f7f5f0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5f7c5d]">No</button>
              </div>
            </>
          ) : (
            <>
              <span className="mt-6 inline-flex rounded-full bg-[#eaf1e7] px-3 py-1 text-xs font-semibold text-[#4f6e4c]">Key result</span>
              <h3 aria-live="polite" className="mt-3 text-2xl font-semibold text-[#3e443c]">{current.result}</h3>
              <p className="mt-2 text-sm leading-6 text-[#77776f]">{current.explanation}</p>
              <button type="button" onClick={() => setPath([])} className="mt-5 rounded-xl border border-[#c9d8c5] bg-white px-4 py-2.5 text-sm font-semibold text-[#4f6e4c] hover:bg-[#f1f6ef]">Start a new identification</button>
            </>
          )}
        </div>
        <div className="space-y-3">
          <div className="rounded-2xl border border-[#e8e2d7] bg-white p-4">
            <h3 className="text-sm font-semibold text-[#41443e]">Your identification path</h3>
            {path.length === 0 ? (
              <p className="mt-2 text-sm text-[#85837b]">Your yes/no choices will appear here as you move through the key.</p>
            ) : (
              <ol className="mt-3 space-y-2">
                {path.map((answer, index) => {
                  let node = KEY_TREE;
                  for (let step = 0; step < index; step += 1) {
                    if ("result" in node) break;
                    node = path[step] ? node.yes : node.no;
                  }
                  return (
                    <li key={index} className="flex items-start gap-2 text-sm text-[#62645c]">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#eef1e9] text-[10px] font-semibold text-[#5f7c5d]">{index + 1}</span>
                      <span>{!("result" in node) ? node.question : "Identification"} <strong className="text-[#41443e]">— {answer ? "Yes" : "No"}</strong></span>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
          <Note tone="sage">A dichotomous key uses paired contrasting statements. Reliable keys use features that can be observed consistently and do not force an identification when evidence is missing.</Note>
          <Note tone="gold">This is a simplified teaching key for broad organism groups, not a complete scientific key for identifying every species. Real classification uses multiple characteristics and evolutionary evidence.</Note>
        </div>
      </div>
    </SimCard>
  );
}
