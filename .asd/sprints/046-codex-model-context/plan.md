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

- [ ] Cover AC-1, AC-4 and AC-5. Update old quota roster assertions to assert the intended Codex registry, Terra / high and the two model-routing paths. Keep the path-ownership assertion that retired files are removed only when ASD owns them and existing external review behavior remains separate from agent dispatch.

### Task 3: Condense shared rule texts and narrow the existing context grants
Material risk: change: broad-reasoning
Reachability: impl writes canonical selectors and sections in providers.md; subsequent dispatches consume them via runtime context after the canonical edits land; until the change lands the previous grant rows and rule titles remain authoritative together.

- [ ] Cover AC-2, AC-3, AC-6 and AC-7. Apply the audit to `.asd/rules/*.md`. Remove duplicate and discretionary prose and preserve mandatory constraints, stage sequencing, paths and exact schemas. Keep headings required by CLI readers and tests, or update corresponding references in this task.
- [ ] In `providers.md`, retain host operation and path mappings, actual capability differences, input/output contracts and routing grammar. Narrow existing role and phase grants to required sections. Check all affected role/phase references, the external wrapper boundaries, and measured prose bytes independent of the grant block.
- [ ] Cover AC-8. Record a terse requirement in the provider operation mapping: a test run expected to outlast the initial wait must retain its full output and process exit code in a persistent session. Document evidence and link from the owning Tester rule only when needed.

### Task 4: Condense roles, workflows, skills and prompt/templates
Material risk: change: broad-reasoning

- [ ] Cover AC-2, AC-3, AC-4 and AC-6. Apply the audited dispositions to `.asd/agents/`, `.asd/workflows/`, `.asd/skills/` and instruction-bearing `.asd/templates/`, including actual wrapped reviewer prompts. Preserve each rule's tool access, preconditions, required evidence and output formats, including exact rubric headings, placeholders and gates.
- [ ] Remove duplicated advice at the consuming site when its owning rule remains in scope. Review project policy and embedded instructions elsewhere against the inventory and record owner-controlled recommendations or existing instructions that stay. Make an edit only where the disposition warrants it.
- [ ] Compare affected generated bodies and actual role/phase bundle sizes with the baseline. Verify runtime context, the required workflow and template contracts and both generated provider views. Coordinate headings touched by Task 3 before renaming any selector.

### Task 5: Validate persistent runs and address measured test bottlenecks
Material risk: change: test evidence and timing comparability
Test-only: tests/**

- [ ] Cover AC-4, AC-8 and AC-9. Check that long runs preserve output and exit status after the initial wait. Repeat the full-suite baseline and record Node process duration, launch/setup overhead and slow cases separately. Use the same host, Node invocation, child Git setup and suite selection for comparisons.
- [ ] Apply a focused optimization only where repeated measurements and inspection identify avoidable setup or duplicate proof. Preserve distinct behavior and representative fixtures. Record any intentionally retained expensive cases and why. Run the full suite again and compare with the baseline.

The orchestrator records the Task 5 timing and coverage conclusions in the sprint evidence. Two preliminary persistent-session runs both passed 342/342 and measured 42,882 and 68,522 ms inside Node. Work continued in the workspace during these runs; use them to identify candidate cases, not as the controlled before/after comparison.

## Risks

Quota rejection is terminal for the Codex delegation, while started-dispatch recovery and the wrapped subprocess have independent contracts. A warm host can cache old role registrations. Retired-view cleanup depends on ownership markers. Context reductions risk hiding role permissions and output fields, so proofs must cover more than byte counts. Timing data is subject to process and host variance; tie improvements to cases and preserved assertions.

## Dependencies

| Wave | Tasks |
|---|---|
| 1 | Task 1 |
| 2 | Task 2 |
| 3 | Task 3 |
| 4 | Task 4 |
| 5 | Task 5 |

Task 2 adapts behavioral/template test callers immediately after the generator change. Tasks 3 and 4 are sequential so a source and its consuming selector or cross-reference can be coordinated. Task 5 measures the integrated suite. Deployment, alert keys, registry changes and config writes have no sprint task.

## Decision coverage

| Decision | Covered by |
|---|---|
| Terra for Codex mechanical work and no quota-based model switching in Codex | AC-1, AC-5 / Tasks 1–2 |
| Choose terse obligations and task contracts instead of prescribing how agents solve tasks | AC-2, AC-3 / Tasks 3–4 |
| Audit every operative instruction source in ASD and substantially shorten providers.md | AC-6, AC-7 / Tasks 3–4 |

## Out of scope

New model-specific context routing, changes to mandatory review or workflow gates, and historical rewrites.
