---
responsibility:
  owns: approved decisions for THIS sprint
  excludes: cross-sprint/durable decisions, sprint state, review notes
  delegates_to: docs/** + adr fold targets (durable design decisions), CHANGELOG.md (releases), .asd/project/stubs.md (standing open defects), .asd/project/retro-backlog.md (retro row dispositions), state.json (state), reviews/ (verdicts)
---

# Decisions Log

## 2026-11-30 — Workflow choice

- **Decision**: The user selected Lite.
- **Rationale**: Explicit workflow selection.
- **Affected docs**: state.json.

## 2026-11-30 — HTML assets approach

- **Decision**: The user specified a sprint-wide snapshot of design tokens and styles in the sprint mockups folder and exactly one live project-wide set shared by persistent HTML artifacts, enforced by deterministic checks. Existing HTML migrates when next changed.
- **Rationale**: Preserve each sprint's visual baseline while keeping persistent documents consistent and avoiding duplicated inline styles.
- **Affected docs**: research.md; sprint.md.

## 2026-11-30 — Scope accepted

- **Decision**: The user accepted the HTML assets scope and included retro rows 041-routerai-external-review#A-3 and #P-1 as AC-7 and AC-8.
- **Rationale**: Explicit user selection; the rows cover state seed validation and measured suite cost reduction.
- **Affected docs**: sprint.md; .asd/project/retro-backlog.md.

## 2026-11-30 — Audit accepted

- **Decision**: Advance to planning using audit.md.
- **Rationale**: Canonical contracts and existing runtime and test coverage were checked; the requested contract changes are intentional, with no unresolved contradiction found.
- **Affected docs**: audit.md.

## 2026-11-30 — Retro verification

- **Decision**: At 6af62c277e444d67ad599c2482b3d0c31614ed71 both deferred rows remain relevant: tests/runtime-review.test.js exercises the template but does not validate each newly seeded state, and suite reduction has not been established for this sprint.
- **Rationale**: F-3 records compact state rejection; P-1 records a 104-second suite against a 51-second historical median, requiring a fresh baseline.
- **Affected docs**: sprint.md; .asd/project/retro-backlog.md.

## 2026-11-30 — Plan accepted

- **Decision**: Accept plan.md adaptively and advance to implementation.
- **Rationale**: The user specified the asset lifecycle and deterministic checks, existing migration compatibility is retained, the scanner must not silently narrow supported syntax, and sync build passed. Advisor recommended adaptive acceptance with those constraints and a single suite-revision owner.
- **Affected docs**: plan.md; state.json.

- 2026-11-30 — route Task 1: escalated, dispatch HEAD a47ac6ba; risk: public contract, migration.
- 2026-11-30 — AC-8 baseline at a47ac6ba in a clean non-nested detached worktree: `node tests/run.js` exit 0, 331/331, 41,909 ms; Node 24.22.3, Git 2.56.0.windows.4. An earlier nested-worktree run failed one draft-snapshot assertion (330/331, 50,262 ms); the same focused test passed in the external worktree. Full log: `.asd/tmp/043-baseline-external-suite.log`.
- 2026-11-30 — Task 1 implemented in 38dd5e37; CLI smoke covered project/sprint preparation, approved projection, promotion, archive and undefined token; generated views synchronized and build passed.
- 2026-11-30 — route Task 2: standard, dispatch HEAD f10132ff.
- 2026-11-30 — Task 2 658fa45f: impacted areas 112/112; shared-generator regression proof `node tests/run.js runtime-tools --filter 'design-tokens rewrites only the reference rows'` fails 0/1 against a47ac6ba runtime (unsupported `--shared`), passes 1/1 on current runtime; legacy inline cases retained.
- 2026-11-30 — route Task 3: standard, dispatch HEAD eaa8bf4b; risk: workflow gate.
- 2026-11-30 — Task 3 451a7a2e: review-state-check passed against the actual sprint state without changing its SHA-256; build, lint and context checks passed; release ledger synchronized.
- 2026-11-30 — route Task 4: standard, dispatch HEAD 870e0b72.
- 2026-11-30 — Task 4 414b9261: impacted areas 71/71; gap proof `git grep -n 'review-state-check' eaa8bf4b -- tests` found none; fail-first `node tests/run.js runtime-review --filter 'sprint-043 AC-7: review-state-check'` matched 1, failed 0/1 exit 1 against eaa8bf4b, passes current; compact valid JSON seeded violation exits 2 with unchanged SHA.
- 2026-11-30 — Initial implementation assessment accepted adaptively: all plan Tasks complete; build, lint, context and agnix passed; no new stubs. AC-8 suite revision proceeds in impl-test.
- 2026-11-30 — route impl-test strategy: standard, dispatch HEAD 0487faa5.
- 2026-11-30 — route impl-test author: standard, dispatch HEAD 941543c8.
- 2026-11-30 — impl-test: defects D-1 to impl test-fix
- 2026-11-30 — route test-fix D-1: standard, dispatch HEAD bc74ed08; risk change: HTML discovery parser.
- 2026-11-30 — impl test-fix: D-1 fixed in 4a842260, defect row updated in 6cb7c2cd; build, lint, context and agnix passed; return to impl-test.
- 2026-11-30 — route impl-test re-entry: standard, dispatch HEAD 1e8dfd3b.
- 2026-11-30 — route suite revision: standard, dispatch HEAD b7f028f1.
- 2026-11-30 — suite revision d1d667f6: full suite 335/335 before and after, 135791 ms to 119994 ms under variable host load; three revised checks 4648 ms to 1746 ms; update/migration execution retained and seeded-defect proofs recorded in test-plan.md.
- 2026-11-30 — route impl-test suite gate: standard, dispatch HEAD d1d667f6.
- 2026-11-30 — impl-test: impacted set green (326/326), suite revision complete
- 2026-11-30 — impl-review wave-1/iter-01: interrupted initial combined dispatch because its manifest was emitted without `--self-hosting`; regenerated the manifest with that flag and dispatched a fresh reviewer before accepting any verdict.
- 2026-11-30 — External review wave-1/iter-01 skipped after explicit account hold (cli=claude, model=sonnet); full 25-file scope retained in external.md for carryover; F-1.
- 2026-11-30 — impl-review wave-1/iter-01: combined CONCERNS findings 1–6 route to impl review-fix; external availability skip recorded, no latch.
- 2026-11-30 — route review-fix wave-1/iter-01: escalated, dispatch HEAD 70485673; risk change: broad-reasoning, public contract. Advisor: a shipped module in `.asd/skills/asd-design-system/` is within the self-hosting allowlist; preserve CLI and avoid changing state.json schema for snapshot provenance.
- 2026-11-30 — route review-fix tests wave-1/iter-01: standard, dispatch HEAD 137cdc85; production fixes 229fedf4 and release ledger synchronized.
- 2026-11-30 — impl fix for wave-1/iter-01: findings 1–6 addressed in 229fedf4 and c5c619c5, test adaptations 7d5b80db / 28df5dea; 115/115 targeted, build, lint, context and agnix passed; return to impl-test.
- 2026-11-30 — route impl-test entry 3: standard, dispatch HEAD 928f7dd9.
- 2026-11-30 — impl-test: impacted set green (324/324), no new tests
- 2026-11-30 — External review wave-1/iter-02 skipped via account-hold negative cache (cli=claude, model=sonnet); 26-file union retained in external.md for carryover; F-1.
- 2026-11-30 — impl-review wave-1/iter-02: combined CONCERNS findings 1–2 route to impl review-fix; external availability skip recorded, no latch.
- 2026-11-30 — route review-fix wave-1/iter-02: standard, dispatch HEAD aa727ce9; risk change: snapshot recovery, CSS parser.
- 2026-11-30 — route review-fix tests wave-1/iter-02: standard, dispatch HEAD 723aa8f3; production fix 26b39bbb and ledger synchronized.
- 2026-11-30 — impl fix for wave-1/iter-02: findings 1–2 addressed in 26b39bbb, tests 00a30b14 / 9af96148; 78/78 targeted and build, lint, context, agnix passed; return to impl-test.
- 2026-11-30 — route impl-test entry 4: standard, dispatch HEAD d1c4606d.
- 2026-11-30 — impl-test: impacted set green (326/326), no new tests
- 2026-11-30 — External review wave-1/iter-03 skipped via account-hold negative cache (cli=claude, model=sonnet); 26-file union retained in external.md; F-1.
- 2026-11-30 — impl-review wave-1/iter-03: combined CONCERNS finding 1 routes to impl review-fix; external availability skip recorded, no latch.
- 2026-11-30 — route review-fix wave-1/iter-03: standard, dispatch HEAD e12e012b; risk change: snapshot recovery.
- 2026-11-30 — route review-fix tests wave-1/iter-03: standard, dispatch HEAD 06a7f535; production fix 99a1afd0 and ledger synchronized.
- 2026-11-30 — impl fix for wave-1/iter-03: finding 1 addressed in 99a1afd0, tests 077a4c45 / e45de371; 80/80 targeted and build, lint, context, agnix passed; return to impl-test.
- 2026-11-30 — route impl-test entry 5: standard, dispatch HEAD 30aa0cbe.
- 2026-11-30 — impl-test: impacted set green (328/328), no new tests
- 2026-11-30 — External review wave-1/iter-04 skipped via account-hold negative cache (cli=claude, model=sonnet); 26-file union retained in external.md; F-1.
- 2026-11-30 — route impl-review terminal suite: runner, dispatch HEAD 1eb88930.
- 2026-11-30 — impl-review DoD: combined APPROVE at wave-1/iter-04; external unavailable (F-1); terminal full suite 339/339 at 1eb88930, exit 0, 106.9 s.
- 2026-11-30 — design-promote skipped: no enabled persistent documents or mockups.
- 2026-11-30 — cleanup checkpoint 016542a6.
- 2026-11-30 — cleanup: removed none; reverted none; verified n/a: no removals.
- 2026-11-30 — retrospective.html written: one friction entry, one covered action and one systemic proposal; non-empty branch. Sprint assets prepared and validated.
- 2026-11-30 — Release v14.14.0 prepared at 5943c9df; release suite 339/339 at that HEAD, exit 0, 37.0 s; PR publication accepted adaptively from user scope and plan evidence.
- 2026-11-30 — PR #153 opened for v14.14.0; external review skip and its 26 unreviewed files disclosed in the PR description.
- 2026-12-07 — Sprint closed and archived; PR #153 merged as 3bac69e657c553eaa2807633bdc6d1d7d50d0605; archived HTML assets checked.
