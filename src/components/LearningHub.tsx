 "use client";

import { useEffect, useMemo, useState } from "react";
import {
  Search, BookOpen, GraduationCap, FlaskConical, Dna, Atom,
  Calculator, BrainCircuit, CheckCircle2, Circle, ChevronRight,
  ChevronLeft, Sparkles, Lightbulb, Target, RotateCcw, SlidersHorizontal
} from "lucide-react";
import { curriculum } from "@/data/curriculum";

const labs = [
  { name: "All laboratories", icon: Atom, color: "#9b8050" },
  { name: "Biology", icon: Dna, color: "#52765b" },
  { name: "Chemistry", icon: FlaskConical, color: "#438879" },
  { name: "Physics", icon: Atom, color: "#536b9b" },
  { name: "Mathematics", icon: Calculator, color: "#7867a6" },
  { name: "AI Science", icon: BrainCircuit, color: "#9b8050" },
];

const progressKey = "spatial-science-lab-master-progress";

export default function LearningHub() {
  const [lab, setLab] = useState("All laboratories");
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("All levels");
  const [activeId, setActiveId] = useState(curriculum[0]?.id ?? "");
  const [completed, setCompleted] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [input, setInput] = useState(5);
  const [rate, setRate] = useState(3);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(progressKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCompleted(parsed.filter((id) => curriculum.some((u) => u.id === id)));
        }
      }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      try { localStorage.setItem(progressKey, JSON.stringify(completed)); } catch {}
    }
  }, [completed, loaded]);

  const filtered = useMemo(() => curriculum.filter((u) => {
    const matchLab = lab === "All laboratories" ||
      (lab === "Mathematics" ? u.lab === "Mathematics" : u.lab === lab);
    const matchLevel = level === "All levels" || u.level === level;
    const term = search.toLowerCase().trim();
    const matchSearch = !term ||
      `${u.title} ${u.lab} ${u.overview} ${u.concepts}`.toLowerCase().includes(term);
    return matchLab && matchLevel && matchSearch;
  }), [lab, level, search]);

  const active = filtered.find((u) => u.id === activeId) ?? filtered[0] ?? null;
  const done = completed.length;
  const percent = Math.round(done / curriculum.length * 100);

  function openUnit(id: string) {
    setActiveId(id);
    setChoice(null);
    setChecked(false);
  }

  function markComplete() {
    if (!active) return;
    setCompleted((old) => old.includes(active.id) ? old : [...old, active.id]);
  }

  function nextUnit() {
    if (!active) return;
    const index = filtered.findIndex((u) => u.id === active.id);
    const next = filtered[(index + 1) % filtered.length];
    if (next) openUnit(next.id);
  }

  const labColor = labs.find((x) => x.name === active?.lab)?.color ?? "#9b8050";

  return (
    <section id="learning-hub" className="bg-[#F7F5F0] px-5 py-20 text-[#242722] md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.22em] text-[#9b8050]">
              <Sparkles size={15}/> The knowledge centre
            </div>
            <h2 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">
              Explore. Understand. <span className="text-[#9b8050]">Discover.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#77766F]">
              A connected science curriculum, from secondary-school foundations to advanced scientific ideas.
              Learn concepts, study examples and test your understanding.
            </p>
          </div>
          <div className="min-w-52 rounded-2xl border border-[#e8e2d7] bg-white p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#77766F]">Your learning progress</span>
              <strong>{percent}%</strong>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#eeeae2]">
              <div className="h-full rounded-full bg-[#879783] transition-all" style={{width:`${percent}%`}}/>
            </div>
            <p className="mt-2 text-xs text-[#77766F]">{done} of {curriculum.length} learning units completed</p>
          </div>
        </div>

        <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {labs.map(({name, icon: Icon, color}) => (
            <button key={name} onClick={() => {setLab(name); setActiveId("");}}
              className={`flex items-center gap-3 rounded-xl border px-4 py-4 text-left text-sm font-medium transition ${
                lab === name ? "border-[#242722] bg-[#242722] text-white shadow-sm" : "border-[#e8e2d7] bg-white hover:border-[#b6a27e]"
              }`}>
              <Icon size={19} style={{color: lab === name ? "#e7d8b5" : color}}/>
              <span>{name}</span>
            </button>
          ))}
        </div>

        <div className="mb-6 grid gap-3 md:grid-cols-[1fr_190px]">
          <div className="flex items-center gap-3 rounded-xl border border-[#e8e2d7] bg-white px-4">
            <Search size={19} className="shrink-0 text-[#9b8050]"/>
            <input value={search} onChange={(e)=>setSearch(e.target.value)}
              placeholder="Search topics, concepts and laboratories..."
              className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-[#aaa69e]"/>
          </div>
          <select value={level} onChange={(e)=>setLevel(e.target.value)}
            className="rounded-xl border border-[#e8e2d7] bg-white px-4 py-3 text-sm outline-none">
            <option>All levels</option><option>Foundation</option><option>Intermediate</option><option>Advanced</option>
          </select>
        </div>

        <div className="grid gap-6 lg:grid-cols-[330px_1fr]">
          <aside className="overflow-hidden rounded-2xl border border-[#e8e2d7] bg-white">
            <div className="flex items-center justify-between border-b border-[#eeeae2] px-5 py-4">
              <div><p className="text-sm font-semibold">Learning pathway</p><p className="mt-1 text-xs text-[#89867e]">{filtered.length} learning units</p></div>
              <SlidersHorizontal size={17} className="text-[#9b8050]"/>
            </div>
            <div className="max-h-[720px] overflow-y-auto p-2">
              {filtered.map((u) => {
                const selected = active?.id === u.id;
                const isDone = completed.includes(u.id);
                const color = labs.find((x)=>x.name===u.lab)?.color ?? "#9b8050";
                return <button key={u.id} onClick={()=>openUnit(u.id)}
                  className={`mb-1 flex w-full items-start gap-3 rounded-xl p-3 text-left transition ${selected ? "bg-[#f4f1e9]" : "hover:bg-[#faf9f6]"}`}>
                  <span className="mt-0.5">{isDone ? <CheckCircle2 size={18} className="text-[#64856a]"/> : <Circle size={18} className="text-[#c8c3b9]"/>}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider" style={{color}}>{u.lab}</span>
                    <span className="mt-1 block text-sm font-medium leading-5">{u.title}</span>
                    <span className="mt-1 block text-xs text-[#89867e]">{u.level}</span>
                  </span>
                  <ChevronRight size={16} className="mt-3 shrink-0 text-[#aaa69e]"/>
                </button>;
              })}
              {filtered.length===0 && <p className="p-6 text-sm text-[#77766F]">No lessons match your search. Try another topic or filter.</p>}
            </div>
          </aside>

          <div className="min-w-0 space-y-5">
            {active ? <>
              <article className="overflow-hidden rounded-2xl border border-[#e8e2d7] bg-white">
                <div className="h-1.5" style={{background:labColor}}/>
                <div className="p-6 md:p-9">
                  <div className="mb-4 flex flex-wrap items-center gap-2">
                    <span className="rounded-full px-3 py-1 text-xs font-semibold" style={{background:`${labColor}18`,color:labColor}}>{active.lab}</span>
                    <span className="rounded-full bg-[#f3f1ec] px-3 py-1 text-xs text-[#77766F]">{active.level}</span>
                    {completed.includes(active.id) && <span className="flex items-center gap-1 text-xs font-semibold text-[#64856a]"><CheckCircle2 size={14}/> Completed</span>}
                  </div>
                  <h3 className="text-3xl font-semibold tracking-tight md:text-4xl">{active.title}</h3>
                  <p className="mt-5 max-w-3xl text-base leading-8 text-[#66665f]">{active.overview}</p>

                  <div className="mt-8 grid gap-4 md:grid-cols-2">
                    <div className="rounded-xl bg-[#f7f5f0] p-5">
                      <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><Target size={17} className="text-[#9b8050]"/> Key concepts</div>
                      <p className="text-sm leading-7 text-[#66665f]">{active.concepts}</p>
                    </div>
                    <div className="rounded-xl bg-[#f7f5f0] p-5">
                      <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><Lightbulb size={17} className="text-[#9b8050]"/> Worked example</div>
                      <p className="text-sm leading-7 text-[#66665f]">{active.example}</p>
                    </div>
                  </div>

                  <div className="mt-8 rounded-xl border border-[#e8e2d7] p-5 md:p-6">
                    <div className="mb-4 flex items-center gap-2 text-sm font-semibold"><GraduationCap size={19} className="text-[#9b8050]"/> Knowledge check</div>
                    <p className="mb-5 text-base font-medium leading-7">{active.question}</p>
                    <div className="grid gap-2">
                      {active.options.map((option,i)=>{
                        const right = checked && i===active.answer;
                        const wrong = checked && choice===i && i!==active.answer;
                        return <button key={i} disabled={checked} onClick={()=>setChoice(i)}
                          className={`rounded-lg border px-4 py-3 text-left text-sm transition ${
                            right ? "border-[#6d9272] bg-[#edf4ed] text-[#355c3c]" :
                            wrong ? "border-[#c98c7c] bg-[#fbefeb] text-[#874a3d]" :
                            choice===i ? "border-[#9b8050] bg-[#f8f4eb]" : "border-[#eeeae2] hover:border-[#c7b797]"
                          }`}>
                          <span className="mr-3 inline-flex h-6 w-6 items-center justify-center rounded-full bg-black/5 text-xs">{String.fromCharCode(65+i)}</span>{option}
                        </button>;
                      })}
                    </div>
                    {!checked ? <button disabled={choice===null} onClick={()=>setChecked(true)}
                      className="mt-5 rounded-lg bg-[#242722] px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40">Check answer</button> :
                      <div className="mt-5 rounded-xl bg-[#f3f1ec] p-4">
                        <p className="text-sm font-semibold">{choice===active.answer ? "Correct. Well done." : "Not quite. Review the explanation."}</p>
                        <p className="mt-2 text-sm leading-6 text-[#66665f]">{active.explanation}</p>
                        <button onClick={()=>{setChoice(null);setChecked(false);}} className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#8b7043]"><RotateCcw size={14}/> Try again</button>
                      </div>}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#eeeae2] pt-6">
                    <button onClick={markComplete} disabled={completed.includes(active.id)}
                      className="flex items-center gap-2 rounded-lg border border-[#d9e4d7] bg-[#f0f5ef] px-4 py-3 text-sm font-semibold text-[#456b4c] disabled:opacity-60">
                      <CheckCircle2 size={17}/>{completed.includes(active.id) ? "Lesson completed" : "Mark lesson complete"}
                    </button>
                    <button onClick={nextUnit} className="flex items-center gap-2 rounded-lg bg-[#242722] px-5 py-3 text-sm font-semibold text-white">
                      Next lesson <ChevronRight size={16}/>
                    </button>
                  </div>
                </div>
              </article>
            </> : <div className="rounded-2xl border border-[#e8e2d7] bg-white p-10 text-center">
              <BookOpen size={30} className="mx-auto text-[#9b8050]"/>
              <p className="mt-4 font-semibold">Choose a learning unit</p><p className="mt-2 text-sm text-[#77766F]">Select a topic from the pathway or change your search.</p>
            </div>}

            <section className="rounded-2xl border border-[#e8e2d7] bg-white p-6 md:p-7">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold"><SlidersHorizontal size={18} className="text-[#9b8050]"/> Scientific model explorer</div>
              <p className="text-sm leading-6 text-[#77766F]">Explore how changing two variables affects a simple mathematical model. This is a safe, illustrative simulation, not a substitute for a subject-specific experiment.</p>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <label className="text-sm">Input value: <strong>{input}</strong><input type="range" min="0" max="20" value={input} onChange={e=>setInput(Number(e.target.value))} className="mt-3 block w-full accent-[#9b8050]"/></label>
                <label className="text-sm">Rate factor: <strong>{rate}</strong><input type="range" min="0" max="10" value={rate} onChange={e=>setRate(Number(e.target.value))} className="mt-3 block w-full accent-[#879783]"/></label>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#f7f5f0] p-5">
                <div><p className="text-xs uppercase tracking-wider text-[#77766F]">Model equation</p><p className="mt-1 font-mono text-lg">output = input × rate</p></div>
                <div className="text-right"><p className="text-xs uppercase tracking-wider text-[#77766F]">Calculated output</p><p className="mt-1 text-3xl font-semibold text-[#52765b] tabular-nums">{input*rate}</p></div>
              </div>
            </section>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-[#969188]">Spatial Science Lab · Learn with curiosity. Think scientifically. Build understanding.</p>
      </div>
    </section>
  );
}
