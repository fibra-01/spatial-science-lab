# Spatial Science Lab — Phase 1 audit and implementation matrix

Date: 2026-12-29

## Baseline inspection (before new edits)

| Area | What already existed | Gap found |
| --- | --- | --- |
| Routes | `/`, `/labs`, `/labs/{biology,chemistry,physics,mathematics,ai}`, `/tutor`, `/api/tutor` | API tutor accepts only 4 subjects; local tutor already supports all 5. |
| Lessons | 44 structured lessons across 5 labs (Biology 10, Chemistry 8, Physics 9, Mathematics 9, AI 8) | Good coverage, but curriculum had a separate 40-unit dataset with duplicated summaries/quizzes and a separate progress key. Mathematics curriculum included sequences/series with no matching lesson. |
| Curriculum / Learning Hub | 40 standalone units with search, filters, quiz and progress | Disconnected from lab lessons and progress; duplicates lesson content instead of linking to real lessons. |
| Chemistry data/tools | 118 elements, substance catalogue, 3D structures, 34 reaction presets, atom builder, molecule explorer, mole bench, pH/titration, equilibrium, carbon footprint | No interactive equation balancer, no formula-parser/molar-mass tool, no reaction-energy tool, no periodic-table layout. Formula parser ignored ionic charges; balancer did not include charge conservation or guarantee a minimal positive solution. |
| pH calculations | Strong/weak acid/base and titration functions | Strong acid/base ignored water autoionization at very low concentrations; weak acid/base used approximations; invalid inputs could return misleading values. |
| Progress | Per-lab lesson completion + quiz best score; Learning Hub separate progress | Missing quiz history, per-topic mastery, resume learning, question difficulty; progress storage split across two keys. |
| Local tutor | Deterministic retrieval over all 63 lessons, worked examples, quizzes, 53 virtual experiments, follow-up context, safety responses and fallback; regression tests require every lesson simulation to be indexed and ordered | Good local foundation; explanation mode and retrieval quality continue to be refined. |
| Engineering | `npm test` passed 22 tests; `npm run typecheck` passed | `npm run lint` failed with 13 errors (setState in effects, refs during render, unescaped apostrophe, `any`, `<a>` links, lint scanning backup snapshots). No chemistry or progress unit tests. |
| Design / safety | Warm ivory/white/gold/sage pages; safe virtual labs; no secrets committed | Backup snapshots in `src/` were linted; some inline dark panels existed alongside the warm theme; no completion report. |

## Implementation order

1. Preserve user work and backup snapshots (safety checkpoint already created; backups kept in place, excluded from lint).
2. Unify curriculum topics with real lab lessons using stable IDs; add the missing sequences/series lesson.
3. Correct chemistry engines (formulas/charges, ionic + minimal balancing, water autoionization-aware pH, reaction energy) and add tests.
4. Add the missing chemistry virtual tools (periodic table, equation balancer, formula/molar-mass lab, reaction energy).
5. Add unified local progress storage (migration from existing keys, corrupt-storage safety), quiz history, mastery, difficulty, resume.
6. Extend tutor routing/API subject support and keep local deterministic tutor offline.
7. Fix accessibility/lint issues, improve UI states, update docs.
8. Run tests, typecheck, lint and production build; report facts in `COMPLETION_REPORT.md`.

## Safety notes

- Working tree was preserved; existing backup files (`*.before-*`, `*.backup.*`, `*.bak`) and untracked user files remain on disk.
- Equilibrium simulation already matches the thermodynamic model from `origin/chemistry/equilibrium-model`; it is kept intact rather than overwritten.
- No API keys or secrets are committed. External tutor remains optional and server-side only.


## Follow-up status — 31 December 2026

This matrix records the initial audit before the 30 December integration work. It is retained as historical context; the following items should not be treated as still missing from the current codebase:

- The Learning Hub curriculum is now derived from the five laboratory lesson datasets using stable `labId:lessonId` IDs. The Mathematics laboratory includes a dedicated Sequences and Series lesson.
- Chemistry now includes formula parsing and molar-mass calculations, charge-aware equation balancing, pH and titration calculations, reaction-energy data, a periodic-table explorer, and corresponding virtual tools.
- The progress model now unifies lesson completion, lesson views, quiz attempts, best scores and question-level statistics. The student dashboard includes resume links, mastery summaries, quiz history and incorrect-answer review.
- The tutor API accepts Molecular science, Chemistry, Biology, Physics, Mathematics and AI Science. The local tutor remains available without an API key.
- Chemistry, progress, curriculum, simulation-catalogue and tutor tests are present in the repository.

### New quality and learner-data improvements

The `feat/complete-spatial-labs` branch adds:

- A local JSON export of the learner's progress record. The export is generated in the browser and is not uploaded to a server.
- Automated curriculum and molecular-structure integrity tests.
- A GitHub Actions workflow that runs TypeScript checks, automated tests and a production build.

### Still requiring verification or further work

- The first CI run found a TypeScript error in a preserved historical layout snapshot. The TypeScript configuration now excludes the same backup patterns already excluded by ESLint; the updated run must confirm this fix.
- The new progress-export test initially assumed a fixed completion timestamp. It has been corrected to validate the generated timestamp without depending on the machine clock.
- The chemistry structure catalogue still needs a dedicated scientific review of resonance depictions, orbital/hybridisation wording and conformational coordinates. The visual models are educational approximations and should not be presented as quantum-accurate structures.
- The full lint run and accessibility review remain separate verification tasks; the new workflow currently gates typechecking, tests and the production build.


## Follow-up implementation — 31 December 2026

The following improvements have now been committed on `feat/complete-spatial-labs`:

- The 3D chemical gallery now renders single, double and triple bonds with distinct line counts, using the stored bond order rather than discarding it.
- Diatomic structure metadata no longer presents a fictitious bond angle. Hydrogen, oxygen, nitrogen, fluorine, chlorine, hydrogen chloride and carbon monoxide are labelled as diatomic for this purpose.
- Orbital/hybridisation descriptions for O2, F2, Cl2, H2, HCl, H2S and PH3 have been clarified to avoid presenting a bonding shorthand as a universal hybridisation fact.
- The sulfur trioxide angle label now uses atom connectivity notation (O–S–O).
- Molecular-structure regression tests cover diatomic angle metadata and require resonance notes for the resonance-sensitive structures.
- Tutor API tests cover malformed JSON, invalid subject/question input, the local no-key fallback, server-side external-key use and upstream network failure.
- The README now describes the five laboratories, local progress storage, tutor modes, model limitations and current curriculum-review boundaries.

### Remaining acceptance work (not yet complete)

These changes do not establish complete S1–S6 syllabus coverage or a complete scientific review of every structure. Before calling the platform complete, the following still need evidence:

1. Run and pass the full CI workflow on the latest branch head, including the new tutor-route tests.
2. Review every molecular structure's coordinates, bond lengths, angles, resonance depiction, stereochemistry/conformation and polarity against reliable chemistry references. Where a simplified Lewis contributor is shown, label it consistently and avoid implying fixed unequal bonds in a resonance hybrid.
3. Verify every simulation's numerical model, parameter boundaries, units, reset/pause behaviour and explanatory assumptions with automated tests and manual interaction.
4. Map each lesson to the current official Rwanda S1–S6 curriculum and identify uncovered learning outcomes; lesson counts alone are not proof of syllabus completeness.
5. Complete keyboard, screen-reader, contrast, reduced-motion, small-screen and 3D fallback reviews across all routes.
6. Exercise the tutor and progress workflows in a real browser, including storage denial/corruption, rate limiting, API-key absence, provider failure and mobile layouts.
7. Verify the deployed application and its server-side environment configuration. No deployment verification is implied by repository CI.


## Further quality corrections — 31 December 2026

A second audit found several places where the displayed model or explanation could mislead learners. The following targeted fixes are now on the feature branch:

- Physics wave motion now uses the selected wavelength in the graph's spatial scale and advances one cycle per reciprocal-period interval. It starts paused, offers a play/pause control, and pauses when the system changes to reduced-motion preference.
- The artificial-neuron explorer now reports the mathematical output range of ReLU, sigmoid and tanh. It no longer labels an arbitrary fixed output threshold as a universal neuron firing rule.
- Resonance-sensitive structures now store fractional average bond orders (1.25, 1.33, 1.5 and 2.5 where appropriate). The 3D gallery renders the fractional component as a shortened parallel line and labels that convention for learners. Updated structures include ozone, sulfur dioxide, sulfur trioxide, nitrogen dioxide, dinitrogen monoxide, benzene-family rings, carbonate, nitrate, sulfate, phosphate and nitric acid.
- The separate single-molecule viewer now displays carbon dioxide's two C=O double bonds rather than rendering every connection as a single line.
- Sulfur hexafluoride no longer presents the traditional sp³d² label as literal d-orbital hybridisation; the description distinguishes the historical geometry shorthand from a modern molecular-orbital account.
- Regression tests cover fractional resonance orders, ordinary single-bond structures, and the SF₆ bonding explanation.

### Remaining acceptance work

These fixes improve selected high-risk explanations; they do not complete the chemistry audit. The full molecular catalogue still needs a reference-by-reference review. Numerical validation of every simulation, a complete current REB S1–S6 outcome crosswalk, screen-reader and keyboard testing, mobile/browser workflows, storage-denial handling, and deployed-site verification remain open. The latest branch-head CI run must pass before this follow-up is considered validated.


## REB curriculum audit and first targeted gap closure — 31 December 2026

- Added `docs/REB_CURRICULUM_CROSSWALK.md`, an initial honest crosswalk against the REB 2026–2027 S1–S6 subject progression. It distinguishes partial matches, explicit gaps, extension material and items that still need unit-level validation. It documents the separate Basic/Core Mathematics pathways and makes clear that AI Science is supplementary rather than an REB subject.
- Added a dedicated S5 (REB 2026) lesson: **Solutions, Concentration and Acid–Base Titration**. It includes learning objectives, concentration and mole-ratio explanations, endpoint/equivalence-point distinctions, worked calculations, guided practice, quiz explanations, measurement uncertainty and a clear supervised-laboratory safety boundary.
- Added an S4–S5 Chemical Energetics, Entropy and Free Energy lesson covering energy profiles, bond-enthalpy estimates, calorimetry, entropy and Gibbs free energy, linked to the existing reaction-energy simulation.
- Added an S2–S3 lesson on inorganic salts, solubility, precipitation, net ionic equations and interpreting qualitative ion-analysis evidence. The practical discussion is framed around supervised school learning rather than independent chemical handling.
- Connected the S5 lesson to the existing `ph-lab` virtual titration simulation. The simulation is a simplified strong-acid/strong-base model; it is not a substitute for the full titration syllabus or a model of every acid system.
- Added a curriculum-integrity regression test for the lesson's S5 stage, learning components, virtual simulation link and safety framing.

The crosswalk is an implementation backlog, not evidence of complete alignment. The next chemistry gaps to implement are inorganic salts/qualitative ion analysis, thermodynamics, transition metals and radioactivity. Each must be taught at the required grade level and reviewed against the actual REB key unit competences before being marked covered.


### Chemistry gap closure — 31 December 2026

- Added **Transition Metals, Complex Ions and Catalysis** (S5–S6): d-block definition, variable oxidation states, colour, ligands, complex-ion charge calculations, catalysis, worked examples, guided practice and quiz explanations.
- Added **Radioactivity, Nuclear Equations and Half-Life** (S4–S6): alpha, beta-minus and gamma changes, conservation in nuclear equations, half-life calculations, statistical interpretation, applications and radiation-safety principles.
- Both lessons have real-world application and misconception enrichment, plus curriculum-integrity regression tests. They are marked **Partial** in the REB crosswalk until exact unit-level outcomes and teacher review are completed.
- Radioactivity content is conceptual and safety-focused; it does not instruct learners to obtain or handle radioactive sources.

- A source-based S6 scope pass expanded these lessons to include ligand exchange, complex naming and shapes, geometrical isomerism, magnetic behaviour and qualitative identification for transition metals; and radiation properties/deflection, decay series, fission/fusion and age-dating applications for radioactivity. The curriculum crosswalk continues to mark both topics Partial pending teacher review.

- Added **Metal Extraction, Resources and Environmental Impact** (S6): ore/mineral terminology, reactivity-based extraction principles, high-level comparisons across metals named in the REB unit, Rwanda-relevant mineral examples, environmental impacts, prevention and recycling. It is conceptual and comparative, not a practical extraction guide. The crosswalk marks the unit Partial pending full REB assessment mapping and teacher review.


### Physics gap closure — S6 cosmology

- Added **Galaxies, Cosmology and the Expanding Universe** (S6): galaxy classes and clusters, the Milky Way, Kepler's laws, cosmological redshift, Hubble's law, Big Bang evidence and broad stellar-evolution pathways.
- Includes worked calculations, guided practice, quiz explanations, applications and misconception corrections. The REB crosswalk marks the broader Solar System/cosmology strand Partial because the full unit-by-unit Solar System scope still needs review.


### Physics gap closure — circular motion, equilibrium and waves

- Added **Circular Motion, Moments and Equilibrium** (S5–S6): angular speed, period/frequency, centripetal acceleration and resultant force, moments, centre of gravity, stability and static equilibrium.
- Added **Simple Harmonic Motion, Superposition and Interference** (S5–S6): SHM equations and phase relationships, mass-spring and small-angle pendulum periods, superposition, constructive/destructive interference, standing waves and diffraction.
- Both lessons include worked calculations, guided practice, quizzes, real-world applications and misconception corrections. The REB crosswalk remains Partial pending full unit-level mapping and teacher review.


### Mathematics gap closure — sets, counting and complex numbers

- Added **Sets, Venn Diagrams and Counting Principles** (S1–S3): set notation and operations, Venn diagrams, union formula, addition/multiplication principles, permutations and combinations.
- Added **Complex Numbers and the Argand Plane** (S6 Core): complex arithmetic, conjugates, modulus, argument, geometric representation and quadratic equations with non-real roots.
- Both lessons include worked examples, guided practice, quizzes, real-world applications and misconception corrections. The crosswalk remains Partial pending exact REB unit mapping and teacher review; complex numbers are explicitly marked as S6 Core content rather than a universal Basic pathway requirement.


### Biology gap closure — classification and biodiversity

- Added **Classification, Biodiversity and Identification** (S1–S3): taxonomic ranks, binomial nomenclature, broad organism groups, dichotomous identification keys, biodiversity levels and conservation approaches.
- Includes worked examples, guided practice, quizzes, applications and misconception corrections. Coverage remains Partial pending local biodiversity case studies, full unit mapping and teacher review.


### Interactive Physics follow-through

- Added a circular-motion and moments bench with adjustable mass, speed, radius, clockwise/anticlockwise forces and perpendicular distances. It reports centripetal acceleration/force, period, individual moments and the net turning effect.
- Added an SHM and interference bench with adjustable amplitude, frequency, oscillator phase and wave path difference. It displays displacement, velocity, acceleration, phase difference and resultant amplitude.
- Registered both simulations in the Physics catalogue and linked the corresponding new lessons to the simulations. Catalog count and lesson-to-simulation integrity tests were updated.


### Mathematics gap closure — probability and random variables

- Added **Conditional Probability and Random Variables** (S5–S6 Core): conditional probability, independence, tree diagrams, discrete distributions, expectation, variance, binomial and normal models.
- Linked the lesson to the existing dice probability simulation. Added worked examples, guided practice, quizzes, applications and misconception corrections. The crosswalk remains Partial pending two-variable statistics, full REB unit mapping and teacher review.

- Added an interactive **Complex Plane** explorer to the Mathematics virtual lab. Learners can vary real and imaginary parts and inspect the Argand-plane point, conjugate, modulus, argument and quadrant. The S6 Core complex-numbers lesson now opens this simulation directly; the catalogue count and lesson-link tests were updated.


### Progress-storage resilience

- The unified progress store now reacts to cross-tab storage-clear events, so the active tab reloads the empty/migrated state instead of retaining stale completion data.
- Added browser-level regression tests for normal persistence, cross-tab clearing, blocked storage reads/writes and corrupted persisted JSON. Progress remains local to the learner's browser; storage denial falls back to in-memory state for the current session.


### Physics gap closure — electrical safety and basic electronics

- Added **Electrical Safety, Wiring Concepts and Basic Electronics** (S3–S4): parallel household circuits, conceptual live/neutral/protective-earth roles, fuses, circuit breakers, residual-current devices, power/energy calculations and basic components.
- The lesson is deliberately conceptual and explicitly prohibits unsupervised mains wiring or repair. It links to the existing circuit simulation and includes tests, worked examples, guided practice and explained quizzes.


### Physics gap closure — optics and sound extensions

- Extended **Optics and Light** with concave/convex spherical mirrors and their image properties, vocabulary and a misconception-tested quiz item.
- Extended **Waves and Sound** with resonance, damping, sound intensity and inverse-square distance behaviour, plus applications and explained quiz checks.
- The REB crosswalk remains Partial pending exact grade-by-grade unit and assessment mapping.


### Chemistry gap closure — mass spectrometry

- Extended **Atomic Structure and the Mole** with mass-to-charge ratio, mass-spectrum axes and peak interpretation, isotope abundance and weighted relative atomic mass.
- Added a mass-spectrum misconception correction and a regression test. The crosswalk remains Partial pending exact REB S4 outcome and assessment mapping.


### Chemistry gap closure — society, waste and inorganic carbon

- Added **Chemistry in Society, Materials and Waste Management** (S1–S3): everyday chemistry, waste streams, waste hierarchy, hazardous-waste separation, life-cycle trade-offs and community circular-material choices.
- Added **Carbon, Oxides, Carbonates and Inorganic Carbon Chemistry** (S3–S4): carbon allotropes, complete/incomplete combustion, carbon monoxide hazards, carbon dioxide reactions, carbonate/hydrogencarbonate chemistry, limestone and the carbon cycle.
- Both lessons include worked examples, guided practice, explained quizzes, real-world applications and misconception corrections. The crosswalk remains Partial pending local case studies and unit-level REB review.


### Chemistry gap closure — S6 acid-base equilibria

- Added **Acid–Base Equilibria, Buffers and Salt Hydrolysis** (S6): Lewis and Brønsted–Lowry theories, weak-acid/base equilibria, Ka/Kb/pKa, buffer action, Henderson–Hasselbalch calculations, salt hydrolysis and titration curves.
- Added regression tests, real-world applications and misconception corrections. The lesson links to the existing pH bench, but the crosswalk explicitly records that the simulation does not yet model every buffer or salt-hydrolysis equilibrium.


### Chemistry simulation improvement — buffer capacity

- Extended the pH and titration virtual lab with an interactive acidic-buffer model. Learners can adjust pKa, weak-acid and conjugate-base amounts, and a small strong-acid/base addition to compare initial and final pH using the Henderson–Hasselbalch relationship.
- The model detects when one buffer component is exhausted and avoids reporting a misleading buffer pH. The pure calculation helper has tests for acid/base additions, equal-ratio buffers and capacity limits. Salt hydrolysis is still not simulated.


### Interactive Biology classification

- Added a step-by-step dichotomous identification key to the Biology virtual lab. Learners answer paired observable-feature questions, see the decision path and receive a bounded broad-group result with limitations explained.
- Linked the S1–S3 classification/biodiversity lesson to the new simulation, registered it in the catalogue and tutor, and updated experiment-count and lesson-link tests.


### Cross-subject practical skills and assessment

- Biology research now includes an explicit practical-investigation rubric covering testable questions, variables, safe planning, measurement, recording, graphing, analysis, uncertainty, evaluation and communication.
- Physics measurement now includes instrument resolution, random/systematic error, uncertainty propagation for products, graph gradients and a worked uncertainty calculation.
- The REB crosswalk now reflects these improvements and updates remaining priorities rather than listing already-added topics as unimplemented.


### Mathematics Basic/Core pathway views

- Added an accessible pathway selector to the Mathematics laboratory: All content, Basic Mathematics and Core Mathematics.
- The Basic view hides explicitly marked Core-only lessons (currently complex numbers and conditional probability/random variables) and the linked complex-plane experiment; Core and All views retain the full lesson and simulation collection. Other topics remain visible pending exact REB pathway mapping, avoiding unsupported assumptions about the Basic syllabus.
- Added pure filtering tests to verify the views and ensure the source curriculum array is not mutated.

- Extended the pH virtual lab with a **Salt Hydrolysis Explorer** comparing idealised strong-acid/strong-base, weak-acid/strong-base and strong-acid/weak-base salts. The calculation helper and tests cover neutral, alkaline and acidic outcomes; the UI explicitly documents its equilibrium approximations and limitations.

- Extended the Physics units virtual lab with a measurement-uncertainty bench (measured interval and percentage uncertainty) and a graph-gradient explorer. These interactive controls complement the measurement lesson's uncertainty propagation and practical graph-analysis outcomes.


### Tutor API request hardening

- The tutor API now enforces an 8 KiB JSON body limit while streaming the request, validates the parsed JSON, bounds the in-process address-tracking map, and returns a `Retry-After` header when the per-address request limit is reached.
- Added route tests for oversized bodies and the retry delay. The rate limiter remains best-effort and process-local; a shared store and trusted-proxy configuration are required for robust multi-instance production enforcement.


### Biology local biodiversity context

- Added Rwanda protected-area case studies to the Ecology lesson: Nyungwe montane rainforest, Akagera savannah/wetland habitats, Volcanoes high-altitude habitats and the role of wetlands in water storage and habitat protection.
- Added an explained quiz item and enrichment notes distinguishing Rwanda's ecosystem types. These are broad teaching case studies; species inventories and district-level field datasets still need specialist review.

- Mathematics' shared S1–S3 sets/counting lesson now also introduces propositional logic, truth operators and truth tables; the Basic/Core pathway crosswalk and curriculum-integrity tests reflect this addition.

- Extended Biology Ecology with quadrat and transect sampling, species-richness concepts, sampling-bias precautions, a worked abundance estimate and an explained quiz item. Fieldwork is framed around teacher guidance, permissions and minimal habitat disturbance.
