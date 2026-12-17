---
responsibility:
  owns: task breakdown, task status, sprint-specific DoD additions
  excludes: requirements, design decisions, code, review findings, standing DoD
  delegates_to: reviews/ (findings)
---

# Plan

## Overview

Implement the approved test-design phase and related testing policy across ASD's canonical workflow, with safe compatibility for active sprints.

## Definition of Done

Standing DoD applies (sprint-lifecycle.md "Plan file format").

### Task 1: Resolve versioned workflow routes
AC-1, AC-6, AC-7.
Material risk: change: active sprint routing and review rollback compatibility
Reachability: scope seeds workflow revision; sprint resume, plan successor, NEXT validation and rollback read the same effective graph; interrupted after update, legacy state retains its original route
- [ ] Update Standard and Lite graphs to insert test-design before initial impl and reset impl-review on explicit rollback to it; preserve fix loops.
- [ ] Implement and expose one validated effective-graph resolver: new sprint state selects the new graph, missing revision selects legacy routing, unknown revisions fail closed. Keep existing in-flight and scope-update-seeded sprints on their prior route, including 047.
- [ ] Update scope seeding, sprint orchestration and routing contracts to use the effective graph consistently, including resume, predecessors, allowed NEXT and rollback. Preserve provider-neutral source and generated-view ownership.

### Task 2: Define test-design and phase handoffs
AC-1, AC-2, AC-3, AC-6.
Material risk: change: expected RED and recovery across phase boundaries
Reachability: test-design records the accepted oracle, test and baseline evidence; impl and impl-test read it, verify final results and preserve it across interruption and rotation
- [ ] Define the new canonical phase workflow and discovery skill, its orchestrator and Tester dispatch, inputs, outputs, no-op, interruption recovery and safe test-only commits or documented deferral when RED cannot be run.
- [ ] Update plan, impl, impl-test, review, lifecycle, checkpoints and relevant templates to pass early evidence without treating expected RED as a passing suite; preserve legacy behavior and existing fix loops.
- [ ] Permit Dev only a named selectable feedback check from the accepted handoff; Tester owns tests and all impacted/full-suite gates. Keep ordinary build, lint and configured-check gates.

### Task 3: Update verification policy and delivery mirrors
AC-3, AC-4, AC-7.
Material risk: change: test oracle integrity and removal of unique coverage
- [ ] Revise test and reviewer rules to trace material expectations to contracts, review assertions and snapshots, preserve distinct risk coverage and justify pruning.
- [ ] Permit deterministic controlled real I/O for integration, choosing fakes and mocks when appropriate rather than a blanket prohibition; preserve isolation and applicable safety boundaries.
- [ ] Update README, provider mappings, role descriptions, context grants, release-managed source metadata and required workflow mirrors. Orchestrator synchronizes generated views once per wave.

### Task 4: Validate workflows and bounded suite revision
AC-1, AC-2, AC-3, AC-5, AC-6, AC-7.
Material risk: artifact: workflow compatibility and preserved cleanup contracts
Test-only: tests/**
- [ ] Add meaningful tests for new and legacy Standard/Lite routes, active and scope-update-seeded states, unknown revisions, rollback, fix loops, RED evidence, defer, resume, and early evidence retention.
- [ ] Consolidate the duplicate cleanup graph test in tests/contract-workflows.test.js into the existing per-workflow contract while preserving predecessor and sole-successor checks. Demonstrate both using separate targeted mutations; report counts and timing as diagnostics.

## Risks
- The current self-hosted sprint follows the legacy route, so the new phase is verified through controlled fixtures and tests rather than retroactively claimed as complete.
- A normal hook may reject a deliberately red test; record the expected behavior and defer execution without bypassing the hook.

## Dependencies

| Wave | Tasks |
|---|---|
| 1 | Task 1 |
| 2 | Task 2 |
| 3 | Task 3 |
| 4 | Task 4 |

- Each wave follows the preceding wave. Orchestrator synchronizes affected generated views after each production wave; Tester owns Task 4 and its commits. Detailed per-file ownership follows dispatch payloads.

## Decision coverage

| Decision | Covered by |
|---|---|
| Separate pre-implementation phase and detailed changes to existing phases | AC-1–3, AC-6; Tasks 1–3 |
| Name the phase test-design | AC-1; Tasks 1–3 |
