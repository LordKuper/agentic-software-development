---
responsibility:
  owns: test approach for sprint change scope, removal reasons, no-test decisions, suite run result, code defects found by tests, manual-verification spec
  excludes: task breakdown, requirements, review verdicts, code, change surface
  delegates_to: plan.md, persistent docs, reviews
---

# Test plan — sprint 044-ui-guidance-tokens

## Entry log

| Entry | HEAD analysed | Scope |
|---|---|---|
| 1 | 1b52fd33 | full change surface |

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| Composite typography aliases in project and sprint HTML assets (AC-3) | A grouped style can produce an undefined parent variable or omit supplied fields | component/contract | add | Exercise project and sprint `prepare`, `bind` and `check` using the existing CLI fixture and a linked stylesheet consuming the per-property aliases. Declare the alias before its source, exercise all supported fields and retain an ordinary scalar alias. Existing asset tests use only scalar aliases. |
| Invalid composite targets and publication (AC-4) | A missing or wrong-kind target can be accepted or can alter usable assets. Synthesized names can introduce a cycle or collision. | component/contract | add | From prepared project assets and a prepared sprint snapshot, reject absent, group and scalar targets. Check named diagnostics and unchanged project and sprint asset bytes, including the snapshot digest. Exercise a cycle and a flattened-name collision through a generated alias. Existing tests cover ordinary missing references, cycles, collisions and snapshot-write failures. |
| Composite typography in the token table and legacy inline CSS (AC-3, AC-5) | Synthetic fields can displace the authored reference row, change the reported count, or regress legacy output | component/contract | add | Extend the existing shared/legacy `design-tokens` case for expanded inline declarations and the unchanged authored row/count contract. Its shared marker, scalar alias, LF/CRLF and idempotence assertions stay in force. |
| Existing scalar references and asset lifecycle (AC-4, AC-5) | Shared projection can disrupt a scalar alias, link binding or archive independence | component/contract | keep | Existing `runtime-html-assets` coverage checks project/sprint preparation, promotion, archive checks, recovery and general CSS validation. Existing `runtime-tools` coverage owns scalar preview output. |
| UX principles and reviewer guidance (AC-1, AC-2, AC-5) | Rules could misstate user impact or prevent design-system judgment | static/arch | none | Review the guidance and confirm Combined composes Quality. The edited prose leaves parsed rubric headings and keys intact. Keep existing agent and rule contracts and generated view sync checks. |
| Suite costs and update coverage (AC-6) | Measured timing gains can depend on load or come from dropping real behavior checks | component/contract | keep | Keep the liveness CLI exit/output assertions and the executable update and migration tests. Task 3 measured two full runs per revision with unchanged counts. Record timings as evidence without a wall-clock assertion. |

## Removed tests

| Test | Reason | In change scope |
|---|---|---|

## Added tests

| Test | Gap proof | Regression proof |
|---|---|---|
| `tests/runtime-html-assets.test.js: sprint-044 AC-3: html-assets publishes grouped component typography aliases in project and sprint assets` | Search `typography`, `design-tokens` and `html-assets` in the existing runtime test areas found scalar aliases and a typography map with scalar leaves, with no component alias to a grouped typography style. | Fail-first vs #156, pre-fix `2abd2428`: `node tests/run.js runtime-html-assets --filter "publishes grouped component typography aliases"` → exit 1, 0/1 passed. That test fails at `prepare` with `undefined token --typography-sm-label-md`. Runs: 1. |
| `tests/runtime-html-assets.test.js: sprint-044 AC-4: html-assets rejects invalid composite typography aliases before publishing assets` | Existing asset validation tests cover undefined, cyclic and duplicate scalar or authored CSS variables, with no test of wrong-kind component typography targets or failures through generated aliases. | Fail-first vs pre-fix `2abd2428`: `node tests/run.js runtime-html-assets --filter "rejects invalid composite typography aliases"` → exit 1, 0/1 passed. That test fails when `prepare` accepts a scalar color as the component's typography. Runs: 1. |
| `tests/runtime-tools.test.js: sprint-033 AC-32, sprint-043 AC-3/AC-5, sprint-044 AC-3/AC-5: design-tokens rewrites only the reference rows for the shared template or both marked regions for legacy HTML, preserving line endings and idempotence` | The existing preview fixture covers typography leaves and a scalar color reference. It has no reference to a typography map in either preview form. | Fail-first vs pre-fix `2abd2428`: `node tests/run.js runtime-tools --filter "design-tokens rewrites only the reference rows"` → exit 1, 0/1 passed. That test fails on legacy inline CSS, which still emits the reference to the parent variable. Runs: 1. |

Fail-first captures are under `.asd/tmp/044-ui-guidance-tokens-impl-test-author-impl-test-044-fail-first-*.runner.log`. The runs used a scratch copy of the pre-fix commit with the new regression cases and left the working production sources alone.

## Suite run

- Pre-strategy command: `node tests/run.js runtime-html-assets runtime-tools runtime-timing runtime-routing runtime-review contract-agents contract-rules contract-templates contract-workflows sync-cli sync-render update migrations`
- Pre-strategy result: 327/327 passed, exit 0 at `8d0291ee51b4f41ca2b772bf4614a17fcc4a1a7b`. Capture `.asd/tmp/044-ui-guidance-tokens-impl-test-strategy-impl-test-entry1-pre-strategy.runner.log`.
- Command: `node tests/run.js runtime-html-assets runtime-tools runtime-timing runtime-routing runtime-review contract-agents contract-rules contract-templates contract-workflows sync-cli sync-render update migrations`
- Scope: impacted
- Scope evidence: The safety valve keeps the run scoped. `designLeaves` feeds only `html-assets` and `design-tokens`. The changed asynchronous runner helper and its wrapper have call sites in `runtime-review`, `runtime-tools`, `runtime-routing` and `runtime-timing`. The selected areas cover the changed agent, rules, generated views and manifest, with executable update and migration checks. The production/test/stub paths used by the run were clean before and after.
- Result: pass — 329/329 passed, 0 failed, 0 skipped, exit 0. Capture `.asd/tmp/044-ui-guidance-tokens-impl-test-author-impl-test-044-suite-gate.runner.log`.
- Lint / build: pass. `git diff --cached --check` exited 0 and `node .asd/sync.js --check` reported 80 current views.
- Slowest tests: base branch refresh and divergence (1676 ms), invalid HTML links/styles/tokens (1319 ms), named-path commits (1314 ms), independent HTML snapshots and promotion (995 ms), configuration validation (978 ms), draft snapshot and patch (975 ms), review persistence (970 ms), stamped review manifest (878 ms), full-file review scope (877 ms), named-path commit check (791 ms). The capture retains exact runner names.
- HEAD: `44ca07c5381f0038f26e4ac8d02f1cb89d71b`
- Line delta: tests +96/−11 (net 85); other +49/−14 (net 35)

## Defects

| ID | Entry | Location | Symptom | Failing test | Status | Fix commit |
|---|---|---|---|---|---|---|

## Suite revision

- Before: `459cbbdd`, 339 tests, 10,078 tracked text lines under `tests/`, full runs 33.907 s and 37.436 s.
- After: `f730671c`, 339 tests, 10,095 tracked text lines under `tests/`, full runs 35.151 s and 34.039 s. These counts isolate Task 3 before the composite typography regression cases were added.
- The two liveness CLI cases together took 2.150–2.189 s before and 0.145–0.158 s after. Both still execute the actual CLI and check output and exit status. Observed full-run durations overlap. Executable update and migration tests passed in all four full runs and their files were unchanged.
- Timing captures: `.asd/tmp/044-impl-task-3-perf-*.runner.log`. Seeded and control captures: `.asd/tmp/044-ui-guidance-tokens-impl-test-revision-revision-*.runner.log`. Each seed was applied and restored in an isolated copy.

| Area | State | Tests before → after | Seeded-defect proof |
|---|---|---|---|
| `runtime-timing` liveness CLI | done | 2 → 2 | Change which verdict emits `STALL`. `node tests/run.js runtime-timing --filter "agentLiveness turns a subagent transcript"` → exit 1, 0/1 passed, `sprint-021 AC-7 (D7): agentLiveness turns a subagent transcript into running, done or a stall with its reason, and agent-liveness prints one STALL line per stalled agent and fails when it finds no transcript`. Invert saved-return validation. `node tests/run.js runtime-timing --filter "agent-liveness --returns reports an agent"` → exit 1, 0/1 passed, `sprint-036 AC-14: agent-liveness --returns reports an agent whose return file passes the persist-review checks as done, without a transcript and silently, and leaves an agent whose return file is missing, interrupted or checked against a missing manifest, or whose returns file is unparseable, to the transcript verdict`. Both unseeded controls exit 0, 1/1 passed. |
