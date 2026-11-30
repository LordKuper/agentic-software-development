---
responsibility:
  owns: task breakdown, task status (checkboxes), sprint-specific DoD additions
  excludes: requirements, design decisions, code, review findings, the standing DoD (owned by sprint-lifecycle.md "Plan file format")
  delegates_to: reviews/ (findings); persistent docs (requirements/design) are named in the impl dispatch payload, not linked here
---

# Plan

## Overview
Define shared sprint and project HTML assets, enforce their use deterministically, validate seeded sprint state and revise suite cost without losing update coverage.

## Definition of Done
Standing DoD applies (`sprint-lifecycle.md` "Plan file format").

## Technical basis
Research: [research.md](./research.md). A sprint keeps regular token and stylesheet files under `design/mockups/`; a project keeps one live pair under `docs/ux/`. Native relative stylesheet links resolve from each document ([HTML standard](https://html.spec.whatwg.org/multipage/links.html#link-type-stylesheet)). Snapshot files move with the sprint; promotion rebinds local HTML to the live pair. Seed the snapshot on first sprint HTML even if mockups are disabled. Approved in-sprint token changes must be reflected before the affected mockup is authored; archived snapshots remain independent of subsequent live edits.

Generate token CSS from the existing DESIGN.md reader, with a framework baseline when that input is absent. Keep legacy inline generator behavior for existing callers while migrating normal callers; keep the reference table in the HTML. Validate source links, inline styles, token declarations/references, fallbacks, aliases, missing files and collisions with deterministic diagnostics. Use a zero-dependency scanner supporting the current templates and mockups, comments, quoted strings, raw-text elements and nested CSS functions; verify its supported grammar against those inputs and fail closed on unsupported syntax, identifying the file and construction. Escalate any concrete loss of previously supported syntax before imposing it. Use a browser smoke check for representative rendering. CSS token existence alone cannot prove the computed cascade ([CSS variables](https://www.w3.org/TR/css-variables-1/)). Keep provider-owned canvas and Figma artifacts under their existing format-specific checks; enforce the HTML contract on authored local previews.

### Task 1: Shared assets and validation contract
Material risk: change: public contract
Material risk: change: migration
Reachability: authoring writes the snapshot and local links before artifact creation; design-promote reads the snapshot and rebinds promoted HTML to live assets after approved token changes; archival moves the entire sprint and its snapshot together.
Migration fixture: `.asd/tmp/043-fixture/page.html` references a token CSS and a shared CSS; `node .asd/runtime.js html-assets --check true --html .asd/tmp/043-fixture/page.html` exits 1 on the baseline because the check does not exist. The implemented check must accept the valid pair and reject an undeclared token, while legacy inline documents remain readable until updated. The exact final CLI can differ if its documented equivalent reproduces this check.
- [x] Extract shared theme tokens and styles from `.asd/templates/t_html-shell.html`, including design-system preview styles; specify canonical live and sprint locations and ship the default inputs.
- [x] Extend `.asd/runtime.js` token generation and implement deterministic shared-asset preparation, binding and validation, preserving the legacy inline token generator mode; detect unsupported syntax and token name collisions.
- [x] Update canonical rules, authoring skills, workflow callers and templates for snapshot creation, promotion, changed-resource revalidation, archive stability, progressive migration and provider boundaries; update README, release metadata and migration guidance.

### Task 2: Adapt affected contract tests
Material risk: none
Test-only: tests/*.test.js
- [x] Adapt existing HTML shell, generator, workflow and release contract assertions to Task 1 without weakening executable coverage.

### Task 3: Validate newly seeded sprint state
Material risk: change: workflow gate
Reachability: scope writes the actual seeded state before advancing; its preflight reads that state using the same structural writer preconditions as `record-verdicts`, without mutating verdicts.
- [x] Reuse the verdict writer's read-only structural validation to check a newly seeded state before scope advances; report a clear failure and preserve state bytes.
- [x] Update the scope workflow and documented runtime contract for the preflight.

### Task 4: Adapt state contract tests
Material risk: none
Test-only: tests/*.test.js
- [ ] Adapt existing runtime and workflow callers for Task 3 while preserving assertions and coverage.

AC-8 suite revision → impl-test: the Tester captures a same-environment full-suite baseline before the first suite optimization, then owns the revision, seeded-defect proofs and comparable before/after results. Task 4 preserves existing callers and update coverage for that revision.

## Dependencies

| Wave | Tasks |
|---|---|
| 1 | Task 1 |
| 2 | Task 2 |
| 3 | Task 3 |
| 4 | Task 4 |

- Task 2 adapts existing public-contract callers after Task 1; `node .asd/sync.js --check` is the build check for both waves after orchestrator synchronization.
- Task 4 adapts callers after Task 3. Impl-test alone owns AC-8 suite revision and its evidence.
- The orchestrator synchronizes generated views once per implementation wave and verifies the combined build.

## Decision coverage

| Decision | Covered by |
|---|---|
| Gradually migrate existing HTML when edited | AC-5 / Task 1 |
| Snapshot sprint assets; one live project set; deterministic enforcement | AC-1–AC-6 / Tasks 1–2 |
| Include seeded-state validation and suite revision | AC-7 / Tasks 3–4; AC-8 / Task 4 and impl-test suite revision |
