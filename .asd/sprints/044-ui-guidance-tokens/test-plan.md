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
| 2 | 170302aa | delta since entry 1 |

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| Legacy preview collision handling (AC-4, Combined finding 1) | A projected CSS name can overwrite an authored declaration or leave the output partially rewritten | component/contract | add | Run legacy `design-tokens` with both source orders and verify the diagnostic and unchanged HTML. A scalar-only collision still follows the prior legacy behavior. |
| Shared preview validation and canonical naming (AC-4, AC-5, Combined findings 1 and 2) | Shared assets can lose their rejection path, or documentation can imply flat YAML keys are accepted | component/contract and review | keep | Existing shared asset coverage exercises projected collisions. Review the corrected nested-key description against the passing fixture. No parsed documentation token changed. |

## Removed tests

| Test | Reason | In change scope |
|---|---|---|

## Added tests

| Test | Gap proof | Regression proof |
|---|---|---|
| `tests/runtime-tools.test.js: sprint-044 AC-4: legacy design-tokens rejects projected typography collisions before writing HTML` | Search `design-tokens`, `typography` and `collision` in `tests/runtime-tools.test.js` and `tests/runtime-html-assets.test.js` found legacy success and shared collision checks. No legacy test combined an authored declaration with a colliding projected alias. The pre-strategy set was green. | Fail-first against `6f183ea8` with the new test in an isolated copy: `node tests/run.js runtime-tools --filter "rejects projected typography collisions"` → exit 1, 0/1 passed. `sprint-044 AC-4: legacy design-tokens rejects projected typography collisions before writing HTML` received CLI status 0 instead of 2. Capture `.asd/tmp/044-ui-guidance-tokens-impl-test-entry2-entry2-fail-first.runner.log`. Runs: 1. |

## Suite run

- Pre-strategy command: `node tests/run.js runtime-html-assets runtime-tools update`
- Pre-strategy result: 82/82 passed, exit 0 at `724878fe613d73376985e46ee740d2e98c24d3c8`. Capture `.asd/tmp/044-ui-guidance-tokens-impl-test-entry2-entry2-pre.runner.log`.
- Command: `node tests/run.js runtime-html-assets runtime-tools contract-rules sync-cli sync-render update migrations`
- Scope: impacted
- Scope evidence: The projection change reaches the HTML asset and token-preview commands. The canonical rule and hash ledger also reach rule contracts, generated views and executable update and migration tests. These named areas cover the affected paths. The production, test and stub paths were clean before and after the run.
- Result: pass — 185/185, 0 failed, 0 skipped, exit 0. Capture `.asd/tmp/044-ui-guidance-tokens-impl-test-entry2-entry2-gate.runner.log`.
- Lint / build: pass. `git diff --cached --check` exited 0 and `node .asd/sync.js --check` reported 80 current views.
- Slowest tests: base branch refresh and divergence (1524 ms), invalid HTML links/styles/tokens (1189 ms), named-path commits (1093 ms), independent HTML snapshots and promotion (908 ms), named-path commit check (715 ms), staged memory check (678 ms), invalid composite typography aliases (620 ms), checks-wait CLI (611 ms), invalid legacy token preview inputs (559 ms), creator dispatch recovery (492 ms). The capture retains exact runner names.
- HEAD: `4b33d917ed482e3617903eb319769bd5f3c299df`
- Line delta: tests +120/−11 (net 109); other +55/−14 (net 41)
- Terminal full-suite command: `node tests/run.js` (`test_durations`), Scope: full.
- Terminal result: pass — 342/342, exit 0, 75 s at `27c153f2d34a2d29f35a849bf7db09797e1f4ac3`. Capture `.asd/tmp/044-ui-guidance-tokens-impl-review-terminal-full.runner.log`.
- Terminal lint / build: pass — `git diff --cached --check` and `node .asd/sync.js --check` (80 current views). Smoke: not configured.
- Terminal slowest tests: named-path commits (1371 ms); invalid HTML assets (1364 ms); base branch update (1358 ms); snapshots and promotion (1131 ms); snapshot diff (973 ms); persist-review (944 ms); config-check (906 ms); commit-check (814 ms); memory-check (738 ms); named Codex profiles (732 ms).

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
