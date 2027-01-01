# Spatial Science Lab

Spatial Science Lab is an interactive learning platform for secondary-school science and mathematics. It brings structured lessons, worked examples, guided practice, quizzes, learner progress and safe virtual experiments into five connected laboratories.

The learning content is designed around Rwanda's secondary-school stages (S1–S6), with advanced high-school and introductory university extensions. The current lesson collection is a substantial foundation, not a claim that every topic in every national syllabus has been independently mapped and reviewed.

## Laboratories

- **Biology** — cell biology, human biology, plant biology, genetics, ecology, classification, microbiology and biotechnology, with a 3D cell viewer, interactive dichotomous identification key and practical-investigation rubric.
- **Chemistry** — atomic structure and mass spectra, periodicity, bonding, molecular geometry, stoichiometry, salts, carbon compounds, metal extraction, transition metals, radioactivity, acid-base equilibria and buffers, with interactive pH, titration and reaction models.
- **Physics** — measurement uncertainty, vectors, motion, circular motion, moments, equilibrium, energy, electrical safety and electronics, SHM, wave interference, optics, sound and cosmology, with adjustable simulations.
- **Mathematics & Computational Science** — algebra, geometry, trigonometry, functions, vectors and matrices, statistics, probability, calculus, sequences, sets, counting and complex numbers. The lab provides All, Basic and Core pathway views; only explicitly marked Core-only lessons and their linked experiments are hidden from the Basic view while detailed REB mapping continues.
- **AI Science** — AI foundations, data, machine learning, neural networks, language, computer vision, evaluation, fairness and responsible use.

Each laboratory has structured lessons with objectives, vocabulary, explanations, worked examples, guided practice and explained knowledge checks. The virtual-lab catalog includes interactive models and simulations. Their assumptions and simplifications should be read alongside the displayed results.

## Learning and progress

- The Learning Hub is generated from the same lesson data used by the five laboratories, so lesson links and progress IDs stay connected.
- The dashboard includes lesson completion, resume links, mastery summaries, quiz history and review of incorrect answers.
- Progress is stored locally in the browser on the current device. It is not a cloud account or cross-device synchronisation service.
- Learners can export a private JSON progress backup from the dashboard. The export is generated in the browser and is not uploaded by the application.

## Science tutor

The tutor has a deterministic, curriculum-grounded local mode that works without an API key. It retrieves relevant lesson material and can provide explanations, worked examples, quick checks and links to related topics.

An optional server-side OpenAI mode can be enabled by setting `OPENAI_API_KEY` in the deployment environment. The key must never be placed in client-side code or committed to the repository. The tutor is a study aid, not a substitute for a teacher, textbook or independent checking of important scientific claims.

## Scientific and educational limitations

- 3D molecular coordinates and bond drawings are educational representations, not quantum-chemical calculations or crystallographic datasets.
- Resonance, delocalised bonding, orbital descriptions and molecular conformations require context; a single Lewis contributor or simplified geometry must not be mistaken for the complete physical description.
- Virtual experiments are simulations. They do not replace supervised laboratory practice or establish that a real-world procedure is safe.
- Curriculum breadth and individual lesson accuracy still require review against the latest official Rwanda curriculum and suitable subject references before claiming complete S1–S6 syllabus coverage.

## Run locally

Requires Node.js 24 and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configure the optional external tutor

Create `.env.local` in the project root for local development:

```dotenv
OPENAI_API_KEY=your-server-side-api-key
```

Restart the development server after adding the variable. In production, configure the key in the hosting platform's server-side environment settings. Never share or commit the key. Without it, the local curriculum tutor remains available.

## Quality checks

```bash
npm run typecheck
npm test
npm run lint
npm run build
```

GitHub Actions runs these checks for pull requests and pushes to the configured branches.

## Deployment

Deploy as a Next.js application on a platform that supports server-side route handlers. Configure the optional `OPENAI_API_KEY` only in the platform's server-side environment settings.


### Rwanda curriculum alignment

Spatial Science Lab is designed around secondary-level STEM learning and is being mapped against the REB 2026–2027 S1–S6 syllabi. It is not yet a complete or formally validated REB curriculum implementation. See [the REB curriculum crosswalk](docs/REB_CURRICULUM_CROSSWALK.md) for current partial matches, uncovered topics, Basic/Core Mathematics pathway notes and the remaining validation work. AI Science is supplementary enrichment, not an REB subject.


## Project completion and release gates

Track verified implementation, remaining curriculum review, accessibility and deployment work in the [Project Completion Checklist](./docs/PROJECT_COMPLETION_CHECKLIST.md). The curriculum crosswalk and feature matrix distinguish implemented features from work that still needs validation.
