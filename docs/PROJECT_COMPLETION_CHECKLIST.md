# Spatial Science Lab — Project Completion Checklist

This checklist defines what must be true before the project is described as complete. It distinguishes implemented work from work that still requires independent review or deployment evidence.

## Current verified baseline

- Five laboratory areas: Biology, Chemistry, Physics, Mathematics & Computational Science, and supplementary AI Science.
- 63 structured lessons and 53 registered virtual experiments.
- Curriculum gap crosswalk: [REB_CURRICULUM_CROSSWALK.md](./REB_CURRICULUM_CROSSWALK.md).
- Feature inventory: [FEATURE_MATRIX.md](./FEATURE_MATRIX.md).
- Latest branch-head CI verification is recorded in the active pull request. Re-run CI after every code change.

## Completion gates

| Area | Current status | Evidence still required for completion |
|---|---|---|
| Curriculum lesson content | <badge>In progress</badge> | Map every relevant REB unit and key competency to lesson objectives, explanations, worked examples, practice and assessment; obtain Rwanda subject-teacher review. |
| Basic/Core Mathematics pathways | <badge>In progress</badge> | Verify every lesson and experiment against the official Basic and Core pathways; update provisional filtering only from confirmed mapping. |
| Virtual experiments | <badge>In progress</badge> | Verify each model's scientific assumptions, input ranges, outputs, limitations, keyboard use and small-screen layout. Add models for any material outcomes that remain unsupported. |
| AI Science extension | <badge>In progress</badge> | Complete age-appropriate lessons, responsible-use guidance, worked examples, assessments and validation of interactive model outputs. |
| Local AI tutor | <badge>Implemented</badge> | Continue retrieval regression testing against all lessons; test safety responses, malformed input, empty data and failure cases. |
| External AI tutor | <badge>Optional</badge> | Verify server-side key configuration, deployment secrets, provider error handling, cost controls and a shared production rate-limit store. The local tutor must remain usable without an API key. |
| Learner progress | <badge>Implemented locally</badge> | Decide whether browser-local progress is sufficient. If cross-device sync is required, design consent, authentication, export/deletion and secure server storage first. |
| Accessibility | <badge>In progress</badge> | Run keyboard-only and screen-reader checks, contrast review, reduced-motion review, focus management and accessible chart/model alternatives. |
| Responsive design | <badge>In progress</badge> | Manually test representative pages and every lab at phone, tablet and desktop widths; verify no clipped controls or horizontal overflow. |
| Security and privacy | <badge>In progress</badge> | Review API input limits, rate limiting, trusted proxy configuration, server-side secrets, data retention, dependency advisories and privacy disclosures. |
| Automated quality | <badge>Implemented</badge> | Keep TypeScript, tests, lint and production build green on the final branch head. Add regression tests for every fixed defect. |
| Deployment | <badge>Pending</badge> | Verify the intended production/preview deployment, environment variables, routes, asset loading, API behaviour and runtime logs. |
| Final handover | <badge>Pending</badge> | Update README and release notes, confirm the final PR diff, create the final ZIP from the verified branch, and provide a concise known-limitations report. |

## Required release verification

1. Confirm the final branch head and pull-request checks refer to the same commit.
2. Run the full automated workflow: TypeScript, automated tests, ESLint and production build.
3. Deploy a preview and perform a browser smoke test of all five labs, lesson navigation, quizzes, progress, simulations, and tutor fallback.
4. Perform responsive and accessibility checks on representative lesson and simulation screens.
5. Check server-side environment variables and verify that no secrets appear in client bundles or logs.
6. Ask qualified Rwanda subject teachers to review curriculum mapping and science accuracy; correct feedback and re-run checks.
7. Review the remaining limitations with the project owner. Do not claim REB endorsement or complete syllabus coverage without formal evidence.
8. Only after the release gates are met, generate the final ZIP from the exact verified branch head.

## Change-control rules

- Preserve existing work and architecture unless a change is justified.
- Never report a feature as complete solely because its page or data entry exists; verify the behaviour and its tests.
- Keep curriculum items marked Partial where unit-level mapping or expert review is incomplete.
- Do not merge the pull request or publish a final ZIP without the project owner's explicit approval.
