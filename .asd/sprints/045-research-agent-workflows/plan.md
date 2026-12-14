---
responsibility:
  owns: task breakdown, task status, sprint-specific DoD additions
  excludes: requirements, design decisions, code, review findings, standing DoD
  delegates_to: reviews/
---

# Plan

## Overview

Integrate three independently researched sources and resolve the live Codex scout access failure. Existing rule homes are `.asd/rules/sprint-lifecycle.md` "Staged solution design", `.asd/rules/ux-principles.md` "Readability over Decoration" and "Visual Hierarchy follow Importance", `.asd/rules/design-system.md` "Process for Add or Edit", and `.asd/rules/providers.md` "Semantic operations -> host convention". Preserve hard scope gates and the existing accessibility source of truth.

Technical research: Codex custom agents inherit the parent sandbox and cannot grant themselves an absent tool or a separate read-only sandbox. Prefer a dedicated reader; otherwise allow the scout only local file listing, search and line-numbered reading in assigned paths, with no writes, network, escalation or arbitrary code. This is a role-policy boundary in a write-capable session. If no reading route works, return an actionable incomplete-scan signal and let the phase owner scan inline. Sources: [OpenAI subagent controls](https://learn.chatgpt.com/docs/agent-configuration/subagents#approvals-and-sandbox-controls), [Codex rules](https://learn.chatgpt.com/docs/agent-configuration/rules), audit live baseline. No new external API or dependency is required.

## Definition of Done

Standing DoD applies (`sprint-lifecycle.md` "Plan file format"). Record the paired scope behavior pilot and the final live scout attempt, including limitations and observed outcomes.

### Task 1: Reuse known scope requirements
Material risk: change: workflow gate
Reachability: scope writes Requirements and selected approach in research.md and decisions-log.md; scope re-entry reads those stage markers before continuing, including after an interruption.
- [x] Update `.asd/workflows/asd-phase-scope.md` step 2 and `.asd/rules/sprint-lifecycle.md` "Staged solution design" to reuse supplied facts, state material assumptions and ask only unresolved questions that affect the outcome; preserve stage writes, re-entry and all explicit hard choices. Covers AC-1 and AC-5.
- [x] Update affected mirrors in `.asd/rules/artifact-layout.md` and `.asd/templates/t_research.md`; Task 3 owns the affected README mirror. Check other restating sites found by searching `requirements interview`, `refinement interview`, `Interview the user`, and `Staged solution design` in current rules, workflows, templates and README.

### Task 2: Improve contextual visual guidance
Material risk: change: contextual typography and color guidance
- [x] Extend `.asd/rules/ux-principles.md` with script-appropriate prose measure, line spacing and wrapping in representative content at supported widths; contextual color meaning must remain clear without hue. Retain contextual judgment and avoid universal numeric aesthetic prescriptions. Covers AC-3–4.
- [x] In `.asd/rules/design-system.md` verification, consider rendered role pairings on affected surfaces, themes and states while preserving applicable accessibility and contrast requirements. Covers AC-4–5.

### Task 3: Restore read-only Codex scout access
Material risk: change: security
Reachability: scout role defines permitted reading and incomplete returns; audit, plan and cleanup phase dispatches interpret an incomplete scan and the owner performs it inline when necessary, including after interrupted dispatch.
- [x] Update `.asd/agents/asd-scout.md` and `.asd/rules/providers.md` for a dedicated reader first and a Codex local read-only command fallback restricted to assigned paths, listing/searching/line-numbered reads; forbid mutation, network, redirection, escalation and arbitrary code. State that this is policy-bound under inherited permissions. If no input can be read, report an incomplete scan without a false completed result. Covers AC-6.
- [x] Inspect `.asd/workflows/asd-phase-audit.md`, `.asd/workflows/asd-phase-plan.md` and `.asd/workflows/asd-phase-cleanup.md` and align optional scout-failure handling with an inline scan; update affected role description and README mirrors if needed. No generated views are edited by the developer. Covers AC-5–6.

## Dependencies

| Wave | Tasks |
|---|---|
| 1 | Task 1, Task 2, Task 3 |

The main orchestrator syncs changed provider views after the wave and commits them. `impl-test` owns the two-scenario before/after pilot, final live scout dispatch and any appropriate test selection; the pilot uses the same provider/model and scenario per baseline and changed version, records observations and inconclusive outcomes, and never substitutes for the hard gates. The scout baseline is recorded in audit.md.

## Decision coverage

| Decision | Covered by |
|---|---|
| Accepted scope and issue #158 inclusion | AC-1–6 / Tasks 1–3; impl-test pilot and scout verification |

## Out of scope

General-purpose agent-evaluation infrastructure, per-task review requirements, and broad visual restyling.
