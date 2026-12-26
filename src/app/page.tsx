import Link from "next/link";
import { Atom, Dna, FlaskConical, Magnet, ArrowRight } from "lucide-react";
import s from "./home.module.css";

const labs = [
  { href: "/labs/molecular", name: "Molecular Explorer", text: "3D structures, bonding and molecular shape.", color: "#22d3ee", Icon: Atom },
  { href: "/labs/chemistry", name: "Chemistry Laboratory", text: "Reactions, elements and equations.", color: "#fbbf24", Icon: FlaskConical },
  { href: "/labs/biology", name: "Biology Laboratory", text: "Cells, DNA and genetics.", color: "#34d399", Icon: Dna },
  { href: "/labs/physics", name: "Physics Laboratory", text: "Motion, electricity and waves.", color: "#60a5fa", Icon: Magnet },
];

const steps = [
  ["Visualize", "See structures and processes that are too small or too fast to watch."],
  ["Experiment", "Change one condition at a time and compare what happens."],
  ["Explain", "Ask questions and put your understanding into your own words."],
];

export default function Home() {
  return (
    <div className={s.page}>
      <header className={s.nav}>
        <Link href="/" className={s.brand}><Atom aria-hidden /> Spatial Science Lab</Link>
        <nav aria-label="Main">
          <a href="#labs">Laboratories</a>
          <Link href="/tutor">AI Tutor</Link>
          <Link href="/reports">Reports</Link>
        </nav>
      </header>
      <main>
        <section className={s.hero}>
          <h1>Science you can explore for yourself.</h1>
          <p>Spatial Science Lab is a virtual learning space for chemistry, biology, physics and molecular science.</p>
          <a href="#labs" className={s.button}>Choose a laboratory <ArrowRight size={18} aria-hidden /></a>
        </section>
        <section id="labs" aria-label="Laboratories" className={s.grid}>
          {labs.map(({ href, name, text, color, Icon }) => (
            <article key={href} className={s.card} style={{ "--accent": color } as React.CSSProperties}>
              <Icon size={44} strokeWidth={1.5} aria-hidden />
              <h2>{name}</h2>
              <p>{text}</p>
              <Link href={href}>Explore laboratory<span className={s.hidden}>: {name}</span> <ArrowRight size={16} aria-hidden /></Link>
            </article>
          ))}
        </section>
        <section className={s.steps}>
          {steps.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}
        </section>
        <section className={s.mission}>
          <h2>Our mission</h2>
          <p>To make practical science learning more accessible, beginning with secondary schools in Rwanda and growing to serve students everywhere.</p>
        </section>
      </main>
      <footer className={s.footer}>Spatial Science Lab. Virtual experiments support, and do not replace, supervised practical work.</footer>
    </div>
  );
}
