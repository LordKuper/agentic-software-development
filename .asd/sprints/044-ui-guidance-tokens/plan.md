---
responsibility:
  owns: task breakdown and sprint-specific completion criteria
  excludes: requirements, design decisions, review findings, standing DoD
  delegates_to: reviews, persistent documents
---

# Plan

## Overview
Implement the accepted UI guidance and targeted typography alias behavior, and measure full-suite performance while preserving executable update coverage.

## Definition of Done
Standing DoD applies (`sprint-lifecycle.md` "Plan file format").

### Task 1: Refine UX principles and review
Material risk: change: reviewer guidance
- [ ] Update canonical UX principles for purposeful visual elements, meaningful accurate status and direct task-oriented copy; preserve context and existing design-system choices (AC-1).
- [ ] Update the existing Quality rubric to assess those principles and user impact; verify Combined inherits it and check README mirrors (AC-2, AC-5).

### Task 2: Project composite typography aliases
Material risk: change: public contract
- [ ] Expand supported component typography-style references into per-property CSS aliases in the shared projection used by project/sprint preparation and legacy previews; keep authored token rows and counts intact (AC-3).
- [ ] Distinguish style maps from groups and missing targets; retain scalar behavior, existing diagnostics, validation before publication and snapshot integrity. Preserve optional supported typography fields and existing CSS naming (AC-3, AC-4).
- [ ] Update applicable canonical documentation and README after checking affected mirrors (AC-5).

### Task 3: Measure and improve test suite
Material risk: change: test coverage
Test-only: tests/**
- [ ] Measure comparable full-suite cost, identify justified bottlenecks, make safe test-only improvements where evidence supports them and record before/after and retained executable update coverage (AC-6).

## Dependencies

| Wave | Tasks |
|---|---|
| 1 | Task 1, Task 2 |
| 2 | Task 3 |

Task 3 follows the production changes so measurements include their impact. The Tester handles regression coverage in impl-test; no existing test callers require a compile-only adapter to the internal projection change. Orchestrator syncs generated provider views after canonical work in wave 1, before the next wave.

## Risks
- The shared projection serves both current assets and legacy inline previews. Preserve the legacy path's existing validation contract, marker handling, token rows and line endings; shared preparation retains cycle, collision and missing-reference checks before writes.
- Supported typography style properties include fontFamily, fontSize, fontWeight, lineHeight, letterSpacing, fontFeature and fontVariation. Reject organizational-group aliases and unresolved targets rather than emitting an undefined variable; verify ordering and name collisions.
- Timing differences may be environmental. Use comparable measurements and report no justified optimization if coverage-preserving changes do not improve performance.

## Decision coverage

| Decision | Covered by |
|---|---|
| Include test-suite performance proposal | AC-6 / Task 3 |

## Out of scope
- General composite types and interpolation inside longer scalar values.
