---
responsibility:
  owns: task breakdown, task status and sprint-specific verification
  excludes: requirements, code, review findings and standing definition of done
  delegates_to: sprint.md (acceptance), audit.md (evidence and dispositions), reviews/ (findings)
---

# Plan

## Overview

[Scope](sprint.md), [chosen approach](research.md) and [instruction inventory](audit.md). Use canonical sources and the existing role/phase selectors. Preserve contract shapes and all existing mandatory gates. Apply keep/shorten/remove from the audit to applicable content across ASD. Use the existing test runner and same-host baseline for the cost work.

## Definition of Done

Standing DoD applies (`sprint-lifecycle.md`, “Plan file format”). Record measured changes in rendered instructions and actual bundles by role/phase, and record provider prose separately from grant JSON. Verify full-suite cost with the same persistent runner and comparable Node/test arguments. Review the audit inventory against `git ls-files .asd` and the final patch, naming audited source blocks that need no edits.

### Task 1: Route Codex mechanical work to Terra and retire model switching
Material risk: change: dispatch failure handling
Reachability: impl sync writes the Terra definition and removes owned retired files before the next dispatch; the host reads the refreshed registry on a fresh session; interrupted before sync leaves the previous generated files until reconciliation.

- [x] Cover AC-1 and AC-5. Set the mechanical Codex alias to `terra`, resolve it to `gpt-6.1-terra`, retain `high` and preserve Claude and the other primary assignments. Keep the existing Codex failure path for quota rejections.
- [x] Remove Codex quota variant enumeration and its helper, export and suffix in `.asd/sync.js`, and remove their dispatch-resolution callers in `.asd/runtime.js` (`timingLookups`, `contextRefs`). Preserve base tier normalization and historical timing rows with explicit attributes. Reuse ownership-based orphan handling for former generated definitions. Keep Claude retry and External Review subprocess detection/cache intact.
- [x] Update `.asd/rules/agent-protocol.md` “Model quota retry”, `.asd/rules/providers.md` model table, quota and task-class sections, and README model, quota and roster mirrors. Check dependent `sprint-lifecycle.md` “Timing recovery” and provider branch references. Sweep `CODEX_QUOTA`, `codexQuotaFallback`, `-quota.toml`, quota alternative prose, the Codex roster count and mechanical Luna assignments.

After Task 1, the orchestrator reconciles both generated views, explicitly passing the old owned Codex quota targets for orphan cleanup. A modified orphan remains subject to its existing ownership decision. Verify fresh registration separately from warm-session bindings.

### Task 2: Update model-routing tests and ownership coverage
Material risk: none
Test-only: tests/sync-cli.test.js tests/sync-render.test.js tests/contract-templates.test.js tests/contract-rules.test.js tests/runtime-timing.test.js

- [x] Cover AC-1, AC-4 and AC-5. Update old quota roster assertions to assert the intended Codex registry, Terra / high and the two model-routing paths. Keep the path-ownership assertion that retired files are removed only when ASD owns them and existing external review behavior remains separate from agent dispatch.

### Task 3: Condense provider rules and narrow existing context grants
Material risk: change: broad-reasoning
Reachability: impl writes canonical selectors and sections in providers.md; subsequent dispatches consume them via runtime context after the canonical edits land; until the change lands the previous grant rows and rule titles remain authoritative together.

- [x] Cover AC-2, AC-3, AC-6 and AC-7 in `.asd/rules/providers.md`. Retain host operation and path mappings, actual capability differences, input/output contracts and routing grammar. Narrow existing role and phase grants to required sections. Check all affected role/phase references, the external wrapper boundaries, and measured prose bytes independent of the grant block.
- [x] Cover AC-8. Record a terse requirement in the provider operation mapping: a test run expected to outlast the initial wait must retain its full output and process exit code in a persistent session. Document evidence and link from the owning Tester rule only when needed.

### Task 4: Condense agent role instructions
Material risk: change: broad-reasoning

- [x] Cover AC-2, AC-3, AC-4 and AC-6 in `.asd/agents/`. Preserve each role's tool access, preconditions, required evidence and output formats, including exact rubric headings and gate signals. Remove duplicated advice at the consuming site when its owning rule remains in scope under Task 3.
- [x] Compare affected generated bodies and actual role/phase bundle sizes with the baseline. Verify agent input/output schemas, required rubric headings and both generated provider views.

### Task 5: Validate persistent runs and address measured test bottlenecks
Material risk: change: test evidence and timing comparability
Test-only: tests/**

- [x] Cover AC-4, AC-8 and AC-9. Check that long runs preserve output and exit status after the initial wait. Repeat the full-suite baseline and record Node process duration, launch/setup overhead and slow cases separately. Use the same host, Node invocation, child Git setup and suite selection for comparisons.
- [x] Apply a focused optimization only where repeated measurements and inspection identify avoidable setup or duplicate proof. Preserve distinct behavior and representative fixtures. Record any intentionally retained expensive cases and why. Run the full suite again and compare with the baseline.

The orchestrator records the Task 5 timing and coverage conclusions in the sprint evidence. Two preliminary persistent-session runs both passed 342/342 and measured 42,882 and 68,522 ms inside Node. Work continued in the workspace during these runs; use them to identify candidate cases, not as the controlled before/after comparison.

### Task 6: Condense the other shared rule texts
Material risk: change: broad-reasoning

- [x] Cover AC-2, AC-3 and AC-6 across `.asd/rules/*.md` excluding `providers.md`. Apply audit dispositions, preserve mandatory constraints, stage sequencing, paths and exact schemas. Keep heading references and parser-sensitive strings. Shorten rules to directly usable conditions and required evidence.

### Task 7: Condense workflow and skill instructions
Material risk: change: broad-reasoning

- [x] Cover AC-2 and AC-6 in `.asd/workflows/` and `.asd/skills/`. Apply file-specific audit dispositions. Preserve source/owner boundaries, preconditions, phase sequencing, dispatch and recovery contracts, required artifact and output schemas, and exact gate tokens. Keep discovery shims and executable code whose instruction disposition is keep.

### Task 8: Condense templates and the wrapped review prompts
Material risk: change: broad-reasoning

- [x] Cover AC-2 and AC-6 in `.asd/templates/`. Apply the audit to instruction-bearing schemas, comments and prompts including the actual wrapped review payloads. Keep headings/markers, field names, applicability, mandatory criteria and exact format consumed across hosts. Remove only redundant or discretionary passages. Record owner-controlled and embedded instructions that remain in force in the sprint evidence.

## Risks

Quota rejection is terminal for the Codex delegation, while started-dispatch recovery and the wrapped subprocess have independent contracts. A warm host can cache old role registrations. Retired-view cleanup depends on ownership markers. Context reductions risk hiding role permissions and output fields, so proofs must cover more than byte counts. Timing data is subject to process and host variance; tie improvements to cases and preserved assertions.

## Dependencies

| Wave | Tasks |
|---|---|
| 1 | Task 1 |
| 2 | Task 2 |
| 3 | Task 3, Task 6 |
| 4 | Task 4, Task 7, Task 8 |
| 5 | Task 5 |

Task 2 adapts behavioral/template test callers immediately after the generator change. Tasks 3 and 6 own disjoint rule files and retain existing selector and rule headings. Wave 4 uses the shorter rule bundles and keeps referenced headings. Tasks 4, 7 and 8 own disjoint folders. Task 5 measures the integrated suite. Deployment, alert keys, registry changes and config writes have no sprint task.

## Decision coverage

| Decision | Covered by |
|---|---|
| Terra for Codex mechanical work and no quota-based model switching in Codex | AC-1, AC-5 / Tasks 1–2 |
| Choose terse obligations and task contracts instead of prescribing how agents solve tasks | AC-2, AC-3 / Tasks 3–4 and 6–8 |
| Audit every operative instruction source in ASD and substantially shorten providers.md | AC-6, AC-7 / Tasks 3–4 and 6–8 |

## Out of scope

New model-specific context routing, changes to mandatory review or workflow gates, and historical rewrites.
