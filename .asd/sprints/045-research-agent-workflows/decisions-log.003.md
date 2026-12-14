---
responsibility:
  owns: approved decisions for THIS sprint
  excludes: cross-sprint/durable decisions, sprint state, review notes
  delegates_to: docs/** + adr fold targets (durable design decisions), CHANGELOG.md (releases), .asd/project/stubs.md (standing open defects), .asd/project/retro-backlog.md (retro row dispositions), state.json (state), reviews/ (verdicts)
---

# Decisions Log

Per-sprint, append-only. Never edited or removed. Created at `scope`, rotated at phase entry (`.asd/rules/artifact-layout.md` "Decisions log"), archived with the sprint.

## Entry format

```markdown
## YYYY-MM-DD — <one-line summary>

- **Decision**: <what was decided> (≤3 sentences)
- **Rationale**: <why> (≤3 sentences)
- **Affected docs**: <links> (unrestricted)
```

A no-op skip, other zero-content decision, dispatch routing line or failed-dispatch reconstruction uses the one-line form instead:

```markdown
- YYYY-MM-DD — <phase> skipped: <reason>
- YYYY-MM-DD — route <taskIds>: <tier>, dispatch HEAD <sha>[; risk <declaration>]
- YYYY-MM-DD — reconstruction: landed <ids>; re-dispatched <ids>
- YYYY-MM-DD — stall: <agent> <dispatch ids>
- YYYY-MM-DD — cleanup checkpoint <sha>
- YYYY-MM-DD — cleanup: removed <paths/symbols>; reverted <ids or none>; verified <build, lint, tests @sha>
```

## Durability rule

A decision whose value must survive this sprint's archival is ALSO written into an existing persistent home — a `docs/` fold target, `CHANGELOG.md`, `.asd/project/stubs.md`, or `.asd/project/retro-backlog.md` (retro row dispositions). Never invent a new document type for this. This log records that the decision was made; the persistent home is what a later sprint can still read.

## Entries

<!-- entries appended below this line -->
- 2026-12-14 — route impl-review wave-1/iter-02 finding 1: standard, dispatch HEAD 1cde68a1.
- 2026-12-14 — route impl-review wave-1/iter-02 suite: runner, dispatch HEAD d1889c38.
- 2026-12-14 — Impl-review green handoff accepted adaptively: iteration 2's sole finding resolved in place; full suite 342/342 at d1889c38, lint and build passed.
- 2026-12-14 — route review-fix wave-1/iter-01: standard, dispatch HEAD bf8d0927; risk change: contrast verification order.
- 2026-12-14 — route review-fix wave-1/iter-01 finding 2: standard, dispatch HEAD 81eabcc3.
- 2026-12-14 — impl fix for wave-1/iter-01: findings resolved; contrast order corrected in e4b61c99 and scope refinement/re-entry pilot evidence recorded in 12a604e9.
- 2026-12-14 — route impl-test entry 3 strategy: standard, dispatch HEAD 5f4a4414.
- 2026-12-14 — route impl-test entry 3 suite: runner, dispatch HEAD 32995f83.
- 2026-12-14 — route test-fix D-1: standard, dispatch HEAD 2781dfca; risk change: security.
- 2026-12-14 — impl test-fix: defects D-1 resolved in bae4bb9e; generated views synced, build, lint, context and agnix passed.
- 2026-12-14 — route impl-test entry 2 strategy: standard, dispatch HEAD f9618fbd.
- 2026-12-14 — route impl-test entry 2 suite: runner, dispatch HEAD f671d2ff.
- 2026-12-14 — Impl review wave 1 iteration 1: Combined CONCERNS; route findings 1 (contrast verification order) and 2 (scope refinement and recovery evidence) to review-fix.
- 2026-12-14 — route Task 1: standard, dispatch HEAD 1bc4ffe1.
- 2026-12-14 — route Task 2: standard, dispatch HEAD 1bc4ffe1.
- 2026-12-14 — route Task 3: standard, dispatch HEAD 1bc4ffe1.
- 2026-12-14 — Impl assessment accepted adaptively: Tasks 1–3 committed, generated scout views synced; build, staged lint, context and agnix checks passed. No sprint stubs. The npm-cached agnix executable was absent; restored v0.61.0 from its official release after matching SHA-256, then the configured check passed with zero errors and warnings.
- 2026-12-14 — route impl-test entry 1 strategy: standard, dispatch HEAD c23e4e45.
- 2026-12-14 — impl-test: defects D-1 → impl test-fix (digest ac80a9fee9a082195cd3c246f47a30eef3cbf70ba1181065bda11d7de31c2787)
- 2026-12-14 — impl-test: impacted set green (191/191), 0 added/0 removed tests
- 2026-12-14 — impl-test: impacted set green (182/182), 0 added/0 removed tests
