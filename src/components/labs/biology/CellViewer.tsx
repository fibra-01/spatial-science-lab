"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";

type Organelle = {
  id: string;
  name: string;
  function: string;
  description: string;
  color: string;
  position: [number, number, number];
  scale: [number, number, number];
};

const organelles: Organelle[] = [
  {
    id: "nucleus",
    name: "Nucleus",
    function: "Control center of the cell",
    description:
      "The nucleus contains most of the cell's genetic material (DNA). It regulates gene expression and coordinates many cellular activities.",
    color: "#8b5cf6",
    position: [0, 0, 0],
    scale: [0.85, 0.85, 0.85],
  },
  {
    id: "mitochondria1",
    name: "Mitochondrion",
    function: "Energy production",
    description:
      "Mitochondria are important sites of aerobic respiration. They produce most of the ATP used by the cell.",
    color: "#f97316",
    position: [1.2, 0.7, 0.4],
    scale: [0.65, 0.3, 0.35],
  },
  {
    id: "mitochondria2",
    name: "Mitochondrion",
    function: "Energy production",
    description:
      "Mitochondria have a double membrane. Their inner membrane forms folds called cristae, which provide a large surface area for respiration.",
    color: "#f97316",
    position: [-1.1, -0.7, 0.3],
    scale: [0.65, 0.3, 0.35],
  },
  {
    id: "golgi",
    name: "Golgi Apparatus",
    function: "Modifies and packages proteins",
    description:
      "The Golgi apparatus modifies, sorts and packages proteins and lipids into vesicles for transport to other parts of the cell or outside it.",
    color: "#eab308",
    position: [1.25, -0.8, -0.4],
    scale: [0.55, 0.25, 0.3],
  },
  {
    id: "er",
    name: "Endoplasmic Reticulum",
    function: "Synthesis and transport",
    description:
      "The endoplasmic reticulum is a network of membranes. Rough ER has ribosomes and helps make proteins. Smooth ER helps make lipids and performs other functions.",
    color: "#06b6d4",
    position: [-1.2, 0.8, -0.4],
    scale: [0.55, 0.35, 0.3],
  },
  {
    id: "lysosome",
    name: "Lysosome",
    function: "Breaks down waste materials",
    description:
      "Lysosomes contain digestive enzymes that break down unwanted materials, worn-out cell parts and certain foreign substances.",
    color: "#ec4899",
    position: [0.5, -1.35, 0.5],
    scale: [0.28, 0.28, 0.28],
  },
  {
    id: "ribosome",
    name: "Ribosome",
    function: "Protein synthesis",
    description:
      "Ribosomes are the sites of protein synthesis. They read messenger RNA instructions and join amino acids together to form proteins.",
    color: "#f8fafc",
    position: [-0.35, 1.35, 0.55],
    scale: [0.2, 0.2, 0.2],
  },
  {
    id: "vesicle",
    name: "Transport Vesicle",
    function: "Moves materials around the cell",
    description:
      "Vesicles are small membrane-bound sacs that transport substances between organelles and to or from the cell membrane.",
    color: "#22c55e",
    position: [1.35, 0.15, -0.6],
    scale: [0.22, 0.22, 0.22],
  },
];

type QuizQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

const questions: QuizQuestion[] = [
  {
    question: "Which organelle contains most of the cell's DNA?",
    options: ["Mitochondrion", "Nucleus", "Golgi apparatus", "Lysosome"],
    correctIndex: 1,
    explanation: "The nucleus stores most of the cell's genetic material.",
  },
  {
    question: "Which organelle is a major site of aerobic respiration?",
    options: ["Ribosome", "Lysosome", "Mitochondrion", "Vesicle"],
    correctIndex: 2,
    explanation: "Mitochondria produce ATP through cellular respiration.",
  },
  {
    question: "Where does protein synthesis take place?",
    options: ["Ribosomes", "Lysosomes", "Golgi apparatus", "Nucleus"],
    correctIndex: 0,
    explanation: "Ribosomes read RNA instructions and assemble proteins.",
  },
  {
    question: "Which organelle modifies and packages proteins?",
    options: ["Nucleus", "Mitochondrion", "Golgi apparatus", "Lysosome"],
    correctIndex: 2,
    explanation: "The Golgi apparatus processes and packages proteins.",
  },
  {
    question: "Which organelle contains digestive enzymes?",
    options: ["Ribosome", "Lysosome", "Nucleus", "Vesicle"],
    correctIndex: 1,
    explanation: "Lysosomes use digestive enzymes to break down materials.",
  },
];

type Mode = "explore" | "guided" | "quiz";

function OrganelleModel({
  organelle,
  selected,
  onSelect,
}: {
  organelle: Organelle;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <group position={organelle.position}>
      <mesh
        scale={organelle.scale}
        onClick={(event) => {
          event.stopPropagation();
          onSelect(organelle.id);
        }}
      >
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial
          color={organelle.color}
          emissive={selected ? organelle.color : "#000000"}
          emissiveIntensity={selected ? 0.55 : 0.08}
          roughness={0.35}
          metalness={0.15}
        />
      </mesh>

      {selected && (
        <mesh
          scale={
            organelle.scale.map((value) => value * 1.12) as [
              number,
              number,
              number,
            ]
          }
        >
          <sphereGeometry args={[1, 24, 24]} />
          <meshBasicMaterial
            color={organelle.color}
            wireframe
            transparent
            opacity={0.7}
          />
        </mesh>
      )}
    </group>
  );
}

function CellScene({
  selectedId,
  onSelect,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} />
      <pointLight position={[-4, -3, -4]} intensity={0.8} color="#60a5fa" />

      <Stars radius={30} depth={20} count={500} factor={3} />

      {/* Outer cell membrane */}
      <mesh>
        <sphereGeometry args={[2.15, 64, 64]} />
        <meshPhysicalMaterial
          color="#38bdf8"
          transparent
          opacity={0.12}
          roughness={0.2}
          metalness={0.1}
          side={2}
          depthWrite={false}
        />
      </mesh>

      {/* Inner cytoplasm */}
      <mesh>
        <sphereGeometry args={[2.02, 48, 48]} />
        <meshPhysicalMaterial
          color="#0ea5e9"
          transparent
          opacity={0.07}
          roughness={0.6}
          side={2}
          depthWrite={false}
        />
      </mesh>

      {/* Nucleolus */}
      <mesh position={[0.15, 0.1, 0.55]}>
        <sphereGeometry args={[0.23, 32, 32]} />
        <meshStandardMaterial color="#c084fc" roughness={0.4} />
      </mesh>

      {organelles.map((organelle) => (
        <OrganelleModel
          key={organelle.id}
          organelle={organelle}
          selected={selectedId === organelle.id}
          onSelect={onSelect}
        />
      ))}

      <OrbitControls
        makeDefault
        enableZoom
        enablePan
        enableDamping
        autoRotate
        autoRotateSpeed={0.5}
        minDistance={3}
        maxDistance={9}
      />
    </>
  );
}

export default function CellViewer() {
  const [mode, setMode] = useState<Mode>("explore");
  const [selectedId, setSelectedId] = useState("nucleus");
  const [explored, setExplored] = useState<string[]>([]);
  const [guidedIndex, setGuidedIndex] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const selectedOrganelle =
    organelles.find((item) => item.id === selectedId) ?? organelles[0];

  const currentQuestion = questions[quizIndex];

  function selectOrganelle(id: string) {
    setSelectedId(id);
    setExplored((previous) =>
      previous.includes(id) ? previous : [...previous, id]
    );
  }

  function startGuidedTour() {
    setMode("guided");
    setGuidedIndex(0);
    selectOrganelle(organelles[0].id);
  }

  function moveGuidedTour(direction: number) {
    const nextIndex = Math.max(
      0,
      Math.min(organelles.length - 1, guidedIndex + direction)
    );
    setGuidedIndex(nextIndex);
    selectOrganelle(organelles[nextIndex].id);
  }

  function answerQuestion(index: number) {
    if (quizAnswered) return;

    setSelectedAnswer(index);
    setQuizAnswered(true);

    if (index === currentQuestion.correctIndex) {
      setQuizScore((score) => score + 1);
    }
  }

  function nextQuestion() {
    if (quizIndex < questions.length - 1) {
      setQuizIndex((index) => index + 1);
      setQuizAnswered(false);
      setSelectedAnswer(null);
    }
  }

  function restartQuiz() {
    setQuizIndex(0);
    setQuizScore(0);
    setQuizAnswered(false);
    setSelectedAnswer(null);
  }

  const progress = Math.round((explored.length / organelles.length) * 100);

  return (
    <section className="w-full space-y-6 text-white">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Interactive Biology
          </p>
          <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
            Explore an Animal Cell
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Explore the main structures of an animal cell. Select an organelle
            in the model or use the learning tools.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
          <p className="text-xs text-slate-400">Learning progress</p>
          <p className="text-xl font-bold text-cyan-300">
            {explored.length}/{organelles.length} explored
          </p>
          <div className="mt-2 h-2 w-40 overflow-hidden rounded-full bg-slate-700">
            <div
              className="h-full rounded-full bg-cyan-400 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setMode("explore")}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
            mode === "explore"
              ? "bg-cyan-400 text-slate-950"
              : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
          }`}
        >
          Explore
        </button>

        <button
          onClick={startGuidedTour}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
            mode === "guided"
              ? "bg-cyan-400 text-slate-950"
              : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
          }`}
        >
          Guided Tour
        </button>

        <button
          onClick={() => setMode("quiz")}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
            mode === "quiz"
              ? "bg-cyan-400 text-slate-950"
              : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
          }`}
        >
          Knowledge Quiz
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.35fr_0.85fr]">
        <div className="overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#071827]">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <span className="text-sm font-semibold text-cyan-200">
              3D Cell Model
            </span>
            <span className="text-xs text-slate-400">
              Drag to rotate · Scroll to zoom
            </span>
          </div>

          <div className="h-[420px] w-full sm:h-[480px]">
            <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
              <CellScene
                selectedId={selectedId}
                onSelect={selectOrganelle}
              />
            </Canvas>
          </div>
        </div>

        <div className="space-y-4">
          {mode === "explore" && (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Selected structure
              </p>
              <h3 className="mt-2 text-2xl font-bold">
                {selectedOrganelle.name}
              </h3>
              <p className="mt-2 text-sm font-medium text-cyan-200">
                {selectedOrganelle.function}
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                {selectedOrganelle.description}
              </p>

              <div className="mt-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Select an organelle
                </p>
                <div className="flex flex-wrap gap-2">
                  {organelles.map((organelle) => (
                    <button
                      key={organelle.id}
                      onClick={() => selectOrganelle(organelle.id)}
                      className={`rounded-lg border px-3 py-2 text-xs transition ${
                        selectedId === organelle.id
                          ? "border-cyan-300 bg-cyan-400/15 text-cyan-200"
                          : "border-white/10 bg-slate-900 text-slate-300 hover:border-cyan-400/50"
                      }`}
                    >
                      {organelle.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {mode === "guided" && (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Guided learning · Step {guidedIndex + 1} of {organelles.length}
              </p>
              <h3 className="mt-3 text-2xl font-bold">
                {organelles[guidedIndex].name}
              </h3>
              <p className="mt-2 text-sm font-medium text-cyan-200">
                {organelles[guidedIndex].function}
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                {organelles[guidedIndex].description}
              </p>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => moveGuidedTour(-1)}
                  disabled={guidedIndex === 0}
                  className="flex-1 rounded-lg border border-white/10 px-4 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>
                <button
                  onClick={() => moveGuidedTour(1)}
                  disabled={guidedIndex === organelles.length - 1}
                  className="flex-1 rounded-lg bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>

              {guidedIndex === organelles.length - 1 && (
                <p className="mt-4 text-sm text-green-300">
                  You have reached the end of the guided tour!
                </p>
              )}
            </div>
          )}

          {mode === "quiz" && (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Knowledge check
              </p>

              {quizIndex < questions.length ? (
                <>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-sm text-slate-400">
                      Question {quizIndex + 1} of {questions.length}
                    </span>
                    <span className="text-sm font-bold text-cyan-200">
                      Score: {quizScore}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold">
                    {currentQuestion.question}
                  </h3>

                  <div className="mt-5 space-y-2">
                    {currentQuestion.options.map((option, index) => {
                      const isCorrect = index === currentQuestion.correctIndex;
                      const isSelected = index === selectedAnswer;

                      return (
                        <button
                          key={option}
                          onClick={() => answerQuestion(index)}
                          disabled={quizAnswered}
                          className={`w-full rounded-lg border p-3 text-left text-sm transition disabled:cursor-default ${
                            quizAnswered && isCorrect
                              ? "border-green-400 bg-green-400/10 text-green-200"
                              : quizAnswered && isSelected
                                ? "border-red-400 bg-red-400/10 text-red-200"
                                : "border-white/10 bg-slate-900 text-slate-200 hover:border-cyan-400/50"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {quizAnswered && (
                    <div className="mt-4 rounded-lg bg-slate-900 p-3">
                      <p
                        className={`text-sm font-bold ${
                          selectedAnswer === currentQuestion.correctIndex
                            ? "text-green-300"
                            : "text-orange-300"
                        }`}
                      >
                        {selectedAnswer === currentQuestion.correctIndex
                          ? "Correct!"
                          : "Not quite. Keep learning!"}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-300">
                        {currentQuestion.explanation}
                      </p>

                      {quizIndex < questions.length - 1 ? (
                        <button
                          onClick={nextQuestion}
                          className="mt-4 w-full rounded-lg bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950"
                        >
                          Next Question
                        </button>
                      ) : (
                        <div className="mt-4">
                          <p className="text-sm font-bold text-cyan-200">
                            Quiz complete! Final score: {quizScore} /{" "}
                            {questions.length}
                          </p>
                          <button
                            onClick={restartQuiz}
                            className="mt-3 w-full rounded-lg bg-cyan-400 px-4 py-3 text-sm font-bold text-slate-950"
                          >
                            Try Again
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </>
              ) : (
                <button
                  onClick={restartQuiz}
                  className="mt-4 w-full rounded-lg bg-cyan-400 px-4 py-3 font-bold text-slate-950"
                >
                  Restart Quiz
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <p className="text-xs leading-5 text-slate-500">
        Educational model: this is a simplified representation of an animal
        cell. The positions, sizes and shapes of structures are illustrative
        rather than anatomically exact.
      </p>
    </section>
  );
}
