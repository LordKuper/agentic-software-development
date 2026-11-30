---
responsibility:
  owns: test approach for sprint change scope, removal reasons, no-test decisions, suite run result, code defects found by tests, manual-verification spec (single home — never duplicated in a review file)
  excludes: task breakdown, requirements, review verdicts, code, change surface (derivable from the diff)
  delegates_to: plan.md (tasks), persistent docs (requirements), reviews/impl/wave-<K>/iter-NN/quality.md (verdict)
---

# Test plan — sprint 043-shared-html-assets

## Entry log

| Entry | HEAD analysed | Scope |
|---|---|---|
| 1 | befbb23a | full change surface |
| 2 | 0a8b1689 | delta since entry 1 |
| 3 | 08c9f661 | delta since entry 2 |
| 4 | aec41bfc | delta since entry 3 |

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| Brace-valued CSS declarations (iter-02 finding 1) | A block value can conceal a token override in shared styles. | existing CLI regression | keep | The invalid-styles test rejects the override and passed at the checked revision. Entry 3 holds the pre-fix failure. |
| Snapshot writes (iter-02 finding 2) | A failed digest write can leave a partially created or refreshed snapshot. | existing CLI fault injection | keep | The two recovery tests inject a partial digest write, check cleanup or exact prior bytes, and retry. Both passed at the checked revision. Entry 3 holds the pre-fix failures. |
| Snapshot staging and publication (iter-03 finding 1) | A fault that persists during recovery can corrupt the live digest, and a failed publication can strand prior asset bytes. | CLI fault injection | add | Keep the partial-write fault active through recovery. Reject digest publication after both CSS replacements, test restoration and retry, and verify the reported backup when a rollback rename also fails. |

## Removed tests

| Test | Reason | In change scope |
|---|---|---|

## Added tests

| Test | Gap proof | Regression proof |
|---|---|---|
| `tests/runtime-html-assets.test.js:sprint-043 AC-1/AC-4: html-assets recovers a failed snapshot refresh` (extended) | Existing tests passed 5/5 against pre-fix module `e12e012b`. The original digest fault cleared on first write. Capture `.asd/tmp/043-review-fix-tests-3-proof.runner.log`. | On `e12e012b`, `node tests/run.js runtime-html-assets --filter 'recovers a failed snapshot refresh'` → exit 1, failed 0/1 at `sprint-043 AC-1/AC-4: html-assets recovers a failed snapshot refresh` when the persistent fault left altered digest bytes. The existing creation check with the same stronger fault passed 1/1 at baseline and remains a compatibility control. |
| `tests/runtime-html-assets.test.js:sprint-043 AC-1/AC-4: html-assets restores a snapshot after failed digest publication` and `sprint-043 AC-1/AC-4: html-assets preserves recovery files when rollback fails` | Existing 5/5 cases at `e12e012b` did not inject rename errors. Same capture. | `node tests/run.js runtime-html-assets --filter 'restores a snapshot after failed digest publication'` and `node tests/run.js runtime-html-assets --filter 'preserves recovery files when rollback fails'` each matched one test and exited 1 at `e12e012b`, where prepare returned success without publishing by rename. The same named tests each exited 1 on the fixed module with a separate mutation that skips rollback or discards the recovery path and backup. |

## Suite run

- Command: `node tests/run.js contract-rules contract-templates contract-workflows hooks migrations runtime-html-assets runtime-review runtime-routing runtime-timing runtime-tools sync-cli sync-render update`
- Scope: impacted
- Scope evidence: the delta changes only the HTML asset module, its tests and the release ledger. Repository search traced direct and indirect consumers to these 13 areas. The existing runner and agent-only contracts are unaffected, so the safety valve keeps the scoped run.
- Result: pass — 326/326, exit 0, 68,191 ms. The pre-strategy run satisfies step 8 by reuse. Relevant production, test and stub paths were clean at the same SHA before and after. Strategy made no executable changes. Capture `.asd/tmp/043-test-entry-4-entry-4-existing.runner.log`.
- Lint / build: pass (`git diff --cached --check`, `node .asd/sync.js --check`).
- Slowest tests (ms): invalid HTML links and tokens 2796, branch fast-forward 2530, snapshot and promotion 2189, config-check 1986, emit-manifest ledger 1472, named Codex profiles 1335, agent-liveness returns 1279, context ceilings 1249, Windows preflight 1203 and one-command commit 1177. Full names in the capture.
- HEAD: `d1c4606da47eeeff223f79bd46b77c67a26bfb9b`
- Browser smoke: `node .asd/tmp/043-test-author-smoke.cjs` → pass, exit 0, Chrome 158.0.8127.37 headless on `file:` URLs with DevTools media emulation. The promoted page used the updated swatch `rgb(68, 85, 102)` in both themes. The archived snapshot retained `rgb(17, 34, 51)` and the expected dark text `rgb(230, 230, 230)`. The sprint page before relocation used the same swatch and the expected light text `rgb(26, 28, 30)`. Capture `.asd/tmp/043-test-author-browser.runner.log`.
- Provider boundary: existing provider recovery contracts stayed green. The new local-source fixture uses `*.dc.html` for an editable canvas and a separate authored `.html` fallback. These checks exercise local behavior and the Figma publication workflow contract.
- Line delta: tests +303/−21 (net 282); other +805/−291 (net 514)

Review-fix checks (wave-1/iter-03):

- Command: `node tests/run.js runtime-html-assets runtime-tools update`
- Scope: impacted
- Result: pass — 80/80, exit 0, 15,247 ms. Code, tests and stub paths were clean before and after. Capture `.asd/tmp/043-review-fix-tests-3-checks.runner.log`.
- HEAD: `077a4c456873d7127438f4d5f280dffed314ada0`

## Defects

| ID | Entry | Location | Symptom | Failing test | Status | Fix commit |
|---|---|---|---|---|---|---|
| D-1 | 1 | `.asd/runtime.js` | AC-5: `html-assets --mode check` exits 2 on an untouched legacy document with inline CSS and a marked stylesheet link shown only in an HTML comment. Scope discovery selects a nonlinked legacy page, then rejects its existing `<style>`. | none (AC-5) | fixed | `4a842260` |

## Suite revision

- Release baseline: 331/331 tests in 41,909 ms at `a47ac6ba` in a clean detached worktree outside the main checkout (Node 24.22.3 and Git 2.56.0.windows.4).
- Prior nested-worktree run is excluded from the comparison because its draft-snapshot case failed only in that environment.
- Before: `node tests/run.js` in the main checkout after child Git preflight at `b7f028f1` → 335/335, exit 0, 135,791 ms, 9,937 tracked test lines. Capture `.asd/tmp/043-suite-revision-revision-before.runner.log`.
- After: same command and checkout with this suite revision → 335/335, exit 0, 119,994 ms, 9,958 tracked test lines. Capture `.asd/tmp/043-suite-revision-revision-after.runner.log`. Full wall time fell 15,797 ms in this pair of runs. The three directly affected checks took 4,648 → 1,746 ms combined; other test timings varied. The executable updater and migration tests all ran in both suites.

| Area | State | Tests before → after | Seeded-defect proof |
|---|---|---|---|
| runner | done | 2 → 2 | The real CLI now runs against two minimal test areas. Load all areas regardless of the CLI argument → filter/area test 0/1, exit 1. Treat a null failure as a pass → null failure test 0/1, exit 1. Captures `.asd/tmp/043-suite-revision-revision-seed-area.runner.log` and `.asd/tmp/043-suite-revision-revision-seed-null.runner.log`. |
| runtime-timing | done | 25 → 25 | The grant sweep reads each referenced source once (3,115 reads → 21) and still exercises every role-phase pair. Return an empty built context → grant sweep test 0/1, exit 1. Capture `.asd/tmp/043-suite-revision-revision-seed-grant.runner.log`. |
