import { describe, expect, it } from "vitest";
import { curriculum, curriculumById, unitsForLab } from "@/data/curriculum";
import { aiLab } from "@/data/labs/ai";
import { biologyLab } from "@/data/labs/biology";
import { chemistryLab } from "@/data/labs/chemistry";
import { mathematicsLab } from "@/data/labs/mathematics";
import { physicsLab } from "@/data/labs/physics";
import { getSimulationCatalog } from "@/data/labs/simulationCatalog";
import type { LabData } from "@/data/labs/types";

const labs: LabData[] = [biologyLab, chemistryLab, physicsLab, mathematicsLab, aiLab];

describe("connected five-laboratory curriculum", () => {
  it("derives one curriculum unit for every real lesson", () => {
    const lessonCount = labs.reduce((total, lab) => total + lab.lessons.length, 0);
    expect(curriculum).toHaveLength(lessonCount);
    expect(curriculumById.size).toBe(lessonCount);

    for (const lab of labs) {
      expect(unitsForLab(lab.id)).toHaveLength(lab.lessons.length);
      for (const lesson of lab.lessons) {
        const unit = curriculumById.get(`${lab.id}:${lesson.id}`);
        expect(unit).toBeDefined();
        expect(unit).toMatchObject({
          labId: lab.id,
          lessonId: lesson.id,
          title: lesson.title,
          href: `/labs/${lab.id}#${lesson.id}`,
        });
      }
    }
  });

  it("keeps lesson IDs, objectives, explanations and quiz answers valid", () => {
    for (const lab of labs) {
      const lessonIds = lab.lessons.map((lesson) => lesson.id);
      expect(new Set(lessonIds).size, lab.id).toBe(lessonIds.length);

      for (const lesson of lab.lessons) {
        expect(lesson.objectives.length, `${lab.id}/${lesson.id}`).toBeGreaterThan(0);
        expect(lesson.sections.length, `${lab.id}/${lesson.id}`).toBeGreaterThan(0);
        expect(lesson.workedExamples.length, `${lab.id}/${lesson.id}`).toBeGreaterThan(0);
        expect(lesson.guidedPractice.length, `${lab.id}/${lesson.id}`).toBeGreaterThan(0);

        const questionIds = lesson.quiz.map((question) => question.id);
        expect(new Set(questionIds).size, `${lab.id}/${lesson.id}`).toBe(questionIds.length);
        for (const question of lesson.quiz) {
          expect(question.options.length, question.id).toBeGreaterThanOrEqual(2);
          expect(question.answer, question.id).toBeGreaterThanOrEqual(0);
          expect(question.answer, question.id).toBeLessThan(question.options.length);
          expect(question.explanation.trim(), question.id).not.toBe("");
        }
      }
    }
  });

  it("links every lesson simulation to a real simulation in the same laboratory", () => {
    for (const lab of labs) {
      const simulationIds = new Set(getSimulationCatalog(lab.id).map((item) => item.id));
      for (const lesson of lab.lessons) {
        if (lesson.simulationId) {
          expect(simulationIds.has(lesson.simulationId), `${lab.id}/${lesson.id}: ${lesson.simulationId}`).toBe(true);
        }
      }
    }
  });

  it("includes an REB S5 solutions and titration lesson with complete learning checks", () => {
    const lesson = chemistryLab.lessons.find((item) => item.id === "solutions-titration");
    expect(lesson).toBeDefined();
    expect(lesson?.stage).toBe("S5 (REB 2026)");
    expect(lesson?.objectives.length).toBeGreaterThanOrEqual(5);
    expect(lesson?.sections.some((section) => /equivalence point/i.test(section.body))).toBe(true);
    expect(lesson?.workedExamples.length).toBeGreaterThanOrEqual(2);
    expect(lesson?.guidedPractice.length).toBeGreaterThan(0);
    expect(lesson?.quiz.length).toBeGreaterThanOrEqual(3);
    expect(lesson?.sections.some((section) => /not a home experiment|not instructions to obtain or handle chemicals independently/i.test(section.body))).toBe(true);
  });

  it("includes an REB S2-S3 salts and ion-analysis lesson with complete learning checks", () => {
    const lesson = chemistryLab.lessons.find((item) => item.id === "inorganic-salts");
    expect(lesson).toBeDefined();
    expect(lesson?.stage).toBe("S2–S3 (REB 2026)");
    expect(lesson?.objectives.length).toBeGreaterThanOrEqual(5);
    expect(lesson?.sections.some((section) => /net ionic equation/i.test(section.body))).toBe(true);
    expect(lesson?.workedExamples.length).toBeGreaterThanOrEqual(2);
    expect(lesson?.guidedPractice.length).toBeGreaterThan(0);
    expect(lesson?.quiz.length).toBeGreaterThanOrEqual(3);
    expect(lesson?.sections.some((section) => /qualified teacher supervision/i.test(section.body))).toBe(true);
  });

  it("includes an REB S4-S5 thermodynamics lesson with calculation and simulation support", () => {
    const lesson = chemistryLab.lessons.find((item) => item.id === "thermodynamics");
    expect(lesson).toBeDefined();
    expect(lesson?.stage).toBe("S4–S5 (REB 2026)");
    expect(lesson?.simulationId).toBe("reaction-energy");
    expect(lesson?.objectives.length).toBeGreaterThanOrEqual(5);
    expect(lesson?.sections.some((section) => /ΔG = ΔH − TΔS/.test(section.formula ?? ""))).toBe(true);
    expect(lesson?.workedExamples.length).toBeGreaterThanOrEqual(2);
    expect(lesson?.guidedPractice.length).toBeGreaterThan(0);
    expect(lesson?.quiz.length).toBeGreaterThanOrEqual(3);
  });


  it("includes an REB transition-metals lesson with complex-ion and catalysis learning checks", () => {
    const lesson = chemistryLab.lessons.find((item) => item.id === "transition-metals");
    expect(lesson).toBeDefined();
    expect(lesson?.stage).toBe("S6 (REB 2026)");
    expect(lesson?.objectives.length).toBeGreaterThanOrEqual(5);
    expect(lesson?.sections.some((section) => /variable oxidation states/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /coordinate bond/i.test(section.body))).toBe(true);
    expect(lesson?.sections.some((section) => /ligand exchange/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /geometrical isomerism/i.test(section.body))).toBe(true);
    expect(lesson?.sections.some((section) => /magnetic properties/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /confirmatory evidence/i.test(section.body))).toBe(true);
    expect(lesson?.workedExamples.length).toBeGreaterThanOrEqual(2);
    expect(lesson?.guidedPractice.length).toBeGreaterThan(0);
    expect(lesson?.quiz.length).toBeGreaterThanOrEqual(3);
  });

  it("includes a safe radioactivity lesson with nuclear equations and half-life practice", () => {
    const lesson = chemistryLab.lessons.find((item) => item.id === "radioactivity");
    expect(lesson).toBeDefined();
    expect(lesson?.stage).toBe("S6 (REB 2026)");
    expect(lesson?.objectives.length).toBeGreaterThanOrEqual(5);
    expect(lesson?.sections.some((section) => /half-life/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /never by seeking or handling radioactive sources/i.test(section.body))).toBe(true);
    expect(lesson?.sections.some((section) => /Electric and magnetic fields/i.test(section.body))).toBe(true);
    expect(lesson?.sections.some((section) => /fission and fusion/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /age estimation/i.test(section.heading))).toBe(true);
    expect(lesson?.quiz.length).toBeGreaterThanOrEqual(4);
    expect(lesson?.workedExamples.length).toBeGreaterThanOrEqual(2);
    expect(lesson?.guidedPractice.length).toBeGreaterThan(0);
    expect(lesson?.quiz.length).toBeGreaterThanOrEqual(3);
  });


  it("includes an REB S6 metal-extraction lesson with environmental learning checks", () => {
    const lesson = chemistryLab.lessons.find((item) => item.id === "metal-extraction");
    expect(lesson).toBeDefined();
    expect(lesson?.stage).toBe("S6 (REB 2026)");
    expect(lesson?.objectives.length).toBeGreaterThanOrEqual(5);
    expect(lesson?.sections.some((section) => /reactivity determines/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /Rwanda/i.test(section.heading + section.body))).toBe(true);
    expect(lesson?.sections.some((section) => /environmental and social impacts/i.test(section.heading))).toBe(true);
    expect(lesson?.workedExamples.length).toBeGreaterThanOrEqual(2);
    expect(lesson?.guidedPractice.length).toBeGreaterThan(0);
    expect(lesson?.quiz.length).toBeGreaterThanOrEqual(3);
  });


  it("includes an REB S6 cosmology lesson with redshift and Hubble-law practice", () => {
    const lesson = physicsLab.lessons.find((item) => item.id === "cosmology");
    expect(lesson).toBeDefined();
    expect(lesson?.stage).toBe("S6 (REB 2026)");
    expect(lesson?.objectives.length).toBeGreaterThanOrEqual(6);
    expect(lesson?.sections.some((section) => /Hubble's law/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /Big Bang/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /Milky Way/i.test(section.heading))).toBe(true);
    expect(lesson?.workedExamples.length).toBeGreaterThanOrEqual(2);
    expect(lesson?.guidedPractice.length).toBeGreaterThan(0);
    expect(lesson?.quiz.length).toBeGreaterThanOrEqual(4);
  });


  it("includes a complete circular-motion and equilibrium lesson", () => {
    const lesson = physicsLab.lessons.find((item) => item.id === "circular-motion-equilibrium");
    expect(lesson).toBeDefined();
    expect(lesson?.stage).toBe("S5–S6 (REB 2026)");
    expect(lesson?.objectives.length).toBeGreaterThanOrEqual(6);
    expect(lesson?.sections.some((section) => /centripetal acceleration/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /moments and the turning effect/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /conditions for equilibrium/i.test(section.heading))).toBe(true);
    expect(lesson?.workedExamples.length).toBeGreaterThanOrEqual(2);
    expect(lesson?.guidedPractice.length).toBeGreaterThan(0);
    expect(lesson?.quiz.length).toBeGreaterThanOrEqual(3);
  });

  it("includes SHM, superposition, interference and diffraction learning checks", () => {
    const lesson = physicsLab.lessons.find((item) => item.id === "shm-wave-interference");
    expect(lesson).toBeDefined();
    expect(lesson?.stage).toBe("S5–S6 (REB 2026)");
    expect(lesson?.objectives.length).toBeGreaterThanOrEqual(6);
    expect(lesson?.sections.some((section) => /simple harmonic motion/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /superposition and interference/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /diffraction/i.test(section.heading))).toBe(true);
    expect(lesson?.workedExamples.length).toBeGreaterThanOrEqual(2);
    expect(lesson?.guidedPractice.length).toBeGreaterThan(0);
    expect(lesson?.quiz.length).toBeGreaterThanOrEqual(4);
  });


  it("includes sets and counting-principles learning with Venn diagrams", () => {
    const lesson = mathematicsLab.lessons.find((item) => item.id === "sets-counting");
    expect(lesson).toBeDefined();
    expect(lesson?.stage).toBe("S1–S3 (REB 2026)");
    expect(lesson?.objectives.length).toBeGreaterThanOrEqual(6);
    expect(lesson?.sections.some((section) => /union, intersection and complement/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /permutations and combinations/i.test(section.heading))).toBe(true);
    expect(lesson?.workedExamples.length).toBeGreaterThanOrEqual(2);
    expect(lesson?.guidedPractice.length).toBeGreaterThan(0);
    expect(lesson?.quiz.length).toBeGreaterThanOrEqual(3);
  });

  it("includes S6 Core complex-number algebra and Argand-plane practice", () => {
    const lesson = mathematicsLab.lessons.find((item) => item.id === "complex-numbers");
    expect(lesson).toBeDefined();
    expect(lesson?.stage).toBe("S6 Core (REB 2026)");
    expect(lesson?.objectives.length).toBeGreaterThanOrEqual(6);
    expect(lesson?.sections.some((section) => /imaginary unit/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /Argand plane/i.test(section.heading))).toBe(true);
    expect(lesson?.workedExamples.length).toBeGreaterThanOrEqual(2);
    expect(lesson?.guidedPractice.length).toBeGreaterThan(0);
    expect(lesson?.quiz.length).toBeGreaterThanOrEqual(3);
  });


  it("includes S1-S3 classification, identification and biodiversity learning", () => {
    const lesson = biologyLab.lessons.find((item) => item.id === "classification-biodiversity");
    expect(lesson).toBeDefined();
    expect(lesson?.stage).toBe("S1–S3 (REB 2026)");
    expect(lesson?.simulationId).toBe("classification-key");
    expect(lesson?.objectives.length).toBeGreaterThanOrEqual(6);
    expect(lesson?.sections.some((section) => /taxonomic ranks/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /identification keys/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /biodiversity and conservation/i.test(section.heading))).toBe(true);
    expect(lesson?.workedExamples.length).toBeGreaterThanOrEqual(2);
    expect(lesson?.guidedPractice.length).toBeGreaterThan(0);
    expect(lesson?.quiz.length).toBeGreaterThanOrEqual(3);
  });



  it("includes Basic Mathematics propositional logic and truth tables", () => {
    const lesson = mathematicsLab.lessons.find((item) => item.id === "sets-counting");
    expect(lesson?.objectives.some((objective) => /negation, conjunction, disjunction and implication/i.test(objective))).toBe(true);
    expect(lesson?.sections.some((section) => /mathematical logic and truth tables/i.test(section.heading))).toBe(true);
    expect(lesson?.quiz.some((question) => /implication p → q/i.test(question.question))).toBe(true);
  });

  it("includes S5-S6 Core conditional probability and random-variable learning", () => {
    const lesson = mathematicsLab.lessons.find((item) => item.id === "probability-distributions");
    expect(lesson).toBeDefined();
    expect(lesson?.stage).toBe("S5–S6 Core (REB 2026)");
    expect(lesson?.simulationId).toBe("probability");
    expect(lesson?.objectives.length).toBeGreaterThanOrEqual(6);
    expect(lesson?.sections.some((section) => /conditional probability/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /expectation and variance/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /binomial distribution/i.test(section.heading))).toBe(true);
    expect(lesson?.workedExamples.length).toBeGreaterThanOrEqual(2);
    expect(lesson?.guidedPractice.length).toBeGreaterThan(0);
    expect(lesson?.quiz.length).toBeGreaterThanOrEqual(3);
  });


  it("includes safe electrical protection and basic electronics learning", () => {
    const lesson = physicsLab.lessons.find((item) => item.id === "wiring-electronics");
    expect(lesson).toBeDefined();
    expect(lesson?.stage).toBe("S3–S4 (REB 2026)");
    expect(lesson?.simulationId).toBe("circuit");
    expect(lesson?.objectives.length).toBeGreaterThanOrEqual(6);
    expect(lesson?.sections.some((section) => /protective devices/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /basic electronic components/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /never open, modify or attempt to wire a mains circuit/i.test(section.body))).toBe(true);
    expect(lesson?.workedExamples.length).toBeGreaterThanOrEqual(2);
    expect(lesson?.guidedPractice.length).toBeGreaterThan(0);
    expect(lesson?.quiz.length).toBeGreaterThanOrEqual(3);
  });


  it("covers curved-mirror image formation in the optics lesson", () => {
    const lesson = physicsLab.lessons.find((item) => item.id === "optics-light");
    expect(lesson?.objectives.some((objective) => /concave and convex spherical mirrors/i.test(objective))).toBe(true);
    expect(lesson?.sections.some((section) => /curved mirrors and image formation/i.test(section.heading))).toBe(true);
    expect(lesson?.quiz.some((question) => /convex mirror/i.test(question.question))).toBe(true);
  });

  it("covers sound resonance and intensity outcomes", () => {
    const lesson = physicsLab.lessons.find((item) => item.id === "waves-sound");
    expect(lesson?.objectives.some((objective) => /resonance, damping and how sound intensity/i.test(objective))).toBe(true);
    expect(lesson?.sections.some((section) => /resonance and sound intensity/i.test(section.heading))).toBe(true);
    expect(lesson?.quiz.some((question) => /resonance/i.test(question.question))).toBe(true);
    expect(lesson?.quiz.some((question) => /intensity when distance doubles/i.test(question.question))).toBe(true);
  });


  it("covers mass-spectrum interpretation in atomic structure", () => {
    const lesson = chemistryLab.lessons.find((item) => item.id === "atomic-structure");
    expect(lesson?.objectives.some((objective) => /mass spectrum/i.test(objective))).toBe(true);
    expect(lesson?.sections.some((section) => /mass spectrometry and isotopic abundance/i.test(section.heading))).toBe(true);
    expect(lesson?.quiz.some((question) => /mass spectrum/i.test(question.question))).toBe(true);
  });


  it("includes S1-S3 Chemistry in society and waste-management learning", () => {
    const lesson = chemistryLab.lessons.find((item) => item.id === "chemistry-society-waste");
    expect(lesson).toBeDefined();
    expect(lesson?.stage).toBe("S1–S3 (REB 2026)");
    expect(lesson?.simulationId).toBe("carbon");
    expect(lesson?.sections.some((section) => /waste hierarchy/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /environmental and health considerations/i.test(section.heading))).toBe(true);
    expect(lesson?.workedExamples.length).toBeGreaterThanOrEqual(2);
    expect(lesson?.guidedPractice.length).toBeGreaterThan(0);
    expect(lesson?.quiz.length).toBeGreaterThanOrEqual(3);
  });

  it("includes carbon allotropes, oxides and carbonate reactions", () => {
    const lesson = chemistryLab.lessons.find((item) => item.id === "carbon-inorganic-compounds");
    expect(lesson).toBeDefined();
    expect(lesson?.stage).toBe("S3–S4 (REB 2026)");
    expect(lesson?.simulationId).toBe("reaction-library");
    expect(lesson?.sections.some((section) => /carbon allotropes/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /carbon dioxide and carbon monoxide/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /carbonates and hydrogencarbonates/i.test(section.heading))).toBe(true);
    expect(lesson?.workedExamples.length).toBeGreaterThanOrEqual(2);
    expect(lesson?.guidedPractice.length).toBeGreaterThan(0);
    expect(lesson?.quiz.length).toBeGreaterThanOrEqual(3);
  });


  it("covers S6 acid-base equilibria, buffers and salt hydrolysis", () => {
    const lesson = chemistryLab.lessons.find((item) => item.id === "acid-base-equilibria");
    expect(lesson).toBeDefined();
    expect(lesson?.stage).toBe("S6 (REB 2026)");
    expect(lesson?.simulationId).toBe("ph-lab");
    expect(lesson?.sections.some((section) => /Brønsted–Lowry and Lewis/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /buffer solutions and buffer action/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /salt hydrolysis/i.test(section.heading))).toBe(true);
    expect(lesson?.workedExamples.length).toBeGreaterThanOrEqual(2);
    expect(lesson?.guidedPractice.length).toBeGreaterThan(0);
    expect(lesson?.quiz.length).toBeGreaterThanOrEqual(3);
  });



  it("includes Rwanda protected-area case studies in Biology ecology", () => {
    const lesson = biologyLab.lessons.find((item) => item.id === "ecology");
    expect(lesson?.sections.some((section) => /Rwanda ecosystem case studies/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /Nyungwe National Park/i.test(section.body))).toBe(true);
    expect(lesson?.sections.some((section) => /Akagera National Park/i.test(section.body))).toBe(true);
    expect(lesson?.quiz.some((question) => /Rwandan protected area/i.test(question.question))).toBe(true);
    expect(lesson?.sections.some((section) => /field sampling and biodiversity measurement/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /quadrat/i.test(section.body) && /transect/i.test(section.body))).toBe(true);
    expect(lesson?.workedExamples.some((example) => /quadrats/i.test(example.title))).toBe(true);
    expect(lesson?.quiz.some((question) => /quadrats/i.test(question.question))).toBe(true);
  });

  it("includes a practical investigation rubric in Biology research", () => {
    const lesson = biologyLab.lessons.find((item) => item.id === "research");
    expect(lesson?.sections.some((section) => /practical investigation skills and assessment rubric/i.test(section.heading))).toBe(true);
    expect(lesson?.quiz.some((question) => /practical report/i.test(question.question))).toBe(true);
  });

  it("includes measurement uncertainty propagation and graph analysis in Physics", () => {
    const lesson = physicsLab.lessons.find((item) => item.id === "measurements-vectors");
    expect(lesson?.objectives.some((objective) => /uncertainties appropriately/i.test(objective))).toBe(true);
    expect(lesson?.sections.some((section) => /combining uncertainties/i.test(section.heading))).toBe(true);
    expect(lesson?.sections.some((section) => /graph-based experimental analysis/i.test(section.heading))).toBe(true);
    expect(lesson?.workedExamples.some((example) => /measurement uncertainties/i.test(example.title))).toBe(true);
  });

  it("keeps the five subject IDs distinct", () => {
    expect(new Set(labs.map((lab) => lab.id)).size).toBe(5);
    expect(labs.map((lab) => lab.id).sort()).toEqual([
      "ai",
      "biology",
      "chemistry",
      "mathematics",
      "physics",
    ]);
  });
});
