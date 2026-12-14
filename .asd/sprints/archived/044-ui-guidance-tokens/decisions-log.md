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
- 2026-12-07 — route Task 1: standard, dispatch HEAD f11eb1c74238405a03a65a113470134b9ddf4364.
- 2026-12-07 — route Task 2: standard, dispatch HEAD f11eb1c74238405a03a65a113470134b9ddf4364.
- 2026-12-07 — route Task 3: standard, dispatch HEAD 459cbbdd.
- 2026-12-07 — Task 3 performance: full suites 339/339 before 33.907 s and 37.436 s; after 35.151 s and 34.039 s. Two liveness tests together fell from 2.150–2.189 s to 0.145–0.158 s; update/migration tests unchanged and passed. No new or extended behavior regression test; regression proof not required. Commit f730671c.
- 2026-12-07 — Initial impl assessment accepted adaptively: all Tasks complete; sync build, staged lint, context and agnix passed; no new stubs.
- 2026-12-07 — route impl-test entry 1 strategy: standard, dispatch HEAD 8d0291ee51b4f41ca2b772bf4614a17fcc4a1a7b.
- 2026-12-07 — route impl-test entry 1 author: standard, dispatch HEAD 24fd65367cd8e0aad566d2dea812b19743d83625.
- 2026-12-07 — route impl-test suite revision: standard, dispatch HEAD 0237fdc2.
- 2026-12-07 — Impl review wave 1 iteration 1: Combined CONCERNS; route findings 1 and 2 to impl review-fix. First manifest omitted --self-hosting; interrupted before verdict and replaced with a fresh manifest; see F-1.
- 2026-12-07 — route review-fix wave-1/iter-01: standard, dispatch HEAD 6f183ea8; risk change: public contract.
- 2026-12-07 — Impl review-fix wave-1/iter-01: findings 1 and 2 fixed in 0358790a; generated hash ledger synced; build, lint, context and agnix passed.
- 2026-12-07 — route impl-test entry 2: standard, dispatch HEAD 724878fe.
- 2026-12-07 — Impl review wave 1 iteration 2: Combined APPROVE; both prior findings fixed and regression-checked.
- 2026-12-07 — route impl-review wave-1/iter-02 suite: runner, dispatch HEAD 27c153f2d34a2d29f35a849bf7db09797e1f4ac3.
- 2026-12-07 — Impl-review green handoff: Combined APPROVE; full suite 342/342 at 27c153f2, exit 0; lint/build passed.
- 2026-12-07 — design-promote skipped: no enabled persistent documents or mockups.
- 2026-12-07 — cleanup checkpoint aade7fde.
- 2026-12-07 — cleanup: removed none; reverted none; verified n/a: no removals.
- 2026-12-07 — retrospective.html written: one friction entry, one covered action and no new systemic proposals; non-empty branch. Sprint HTML assets prepared and checked.
- 2026-12-07 — PR publication accepted adaptively: user accepted scope and approach; combined review approved and full suite passed. Release version 14.14.1 follows the highest sprint commit type, fix.
- 2026-12-07 — Release verification at af626e86330d4f30ca89351a6fa0a86b2c128faf: full suite 342/342 in 43.761s, suite-git-check, lint and sync build passed.
- 2026-12-07 — PR #157 opened for release v14.14.1; issue #156 referenced for closure after release.
- 2026-12-07 — impl-test: impacted set green (329/329), regression coverage added
- 2026-12-07 — impl-test: entry 2 impacted set green (185/185)
- 2026-12-14 — Sprint closure: PR #157 merged as 94e31d769df994eeb3d9469e57dffc795c618fbe; release v14.14.1 exists. Archived by the next sprint's scope.
