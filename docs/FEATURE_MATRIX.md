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
| Local tutor | Deterministic retrieval over all 44 lessons, worked examples, quizzes, experiments, follow-ups, safety and fallback, plus UI tests | Good foundation; explanation mode could be more explicitly step-by-step; no new tools indexed yet. |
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
