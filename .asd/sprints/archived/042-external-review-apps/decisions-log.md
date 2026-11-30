# Decisions log

## Entries

- 2026-11-27 — Workflow choice: user selected lite.
- 2026-11-27 — Approach: user required disabling connected apps for external Codex review at ASD level; enforce per invocation rather than modifying global Codex configuration.
- 2026-11-27 — Retro intake: user deferred 041-routerai-external-review#A-3 and #P-1; no open issues, open PRs or due stubs.
- 2026-11-27 — Scope accepted by the user's explicit instruction: disable connected apps for external Codex review as a mandatory ASD parameter.
- 2026-11-27 — User clarified that Claude Code can use Opus directly; leave external-review routes launched from Claude Code unchanged and apply the override to the Codex-host named-profile route.
- 2026-11-27 — Audit accepted adaptively: route, tests, documentation and CLI override behavior checked; no unresolved contradictions.
- 2026-11-27 — Plan accepted adaptively: explicit user requirement defines the route and boundary; exact route assertion identifies its test caller; sync build passed.
- 2026-11-27 — route Task 1: standard, dispatch HEAD 7ef4796d; risk change: public-contract.
- 2026-11-27 — Task 1 completed in 4a3762ca; sync hash refresh b84e0d70; build passed.
- 2026-11-27 — route Task 2: standard, dispatch HEAD b84e0d70.
- 2026-11-27 — Task 2 f7d40238: regression proof red against pre-fix runtime (missing override), green on current runtime; impacted runtime-routing 26/26.
- 2026-11-27 — Initial implementation assessment accepted adaptively: all tasks complete; sync, lint, context and agnix checks passed; no stubs introduced.
- 2026-11-27 — External review wave-1/iter-01 skipped: account-hold; cli=claude; model=sonnet. Five manifest files remain unreviewed; F-1.
- 2026-11-27 — route combined.md finding 1: standard, dispatch HEAD 11caf01c; in-place test evidence repair ebc1bcd3 records the failed command, test name and exit code.
- 2026-11-27 — Impl-review DoD: finding 1 resolved; external review unavailable (F-1); reused full suite 331/331 from 1363427698bd8b2d47d8a29411226f99d4b8c00b, no code/test/stub changes since.
- 2026-11-27 — design-promote skipped: no enabled documents or mockups.
- 2026-11-27 — cleanup checkpoint 0240b998.
- 2026-11-27 — cleanup: removed none; reverted none; verified n/a: no removals.
- 2026-11-27 — retrospective.html written: one friction entry, one covered action, one covered systemic proposal; non-empty branch.
- 2026-11-27 — Release v14.13.1 prepared in fdd785ec; full suite 331/331, build and lint passed at that HEAD; PR publication authorized adaptively by the user's scope and plan evidence.
- 2026-11-27 — PR #152 opened for v14.13.1; external review skip and its five unreviewed files disclosed in PR description.
- 2026-11-27 — impl-test: full suite green (331/331), 0 added/0 removed tests
- 2026-11-30 — Sprint closed and archived: PR #152 merged at 0eacbd93eaa49e4eae33c9e4e20db385c0146351; release v14.13.1 exists.
