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
| 5 | 2b353540 | delta since entry 4 |

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| Snapshot staging and publication (iter-03 finding 1) | Persistent write or rename failure can corrupt the live snapshot or strand recovery files. | existing CLI fault injection | keep | The current tests cover persistent staging failure, restoration after digest publication fails, and preservation of prior bytes when rollback fails. Entry 4 holds the pre-fix failures. |

## Removed tests

| Test | Reason | In change scope |
|---|---|---|

## Added tests

| Test | Gap proof | Regression proof |
|---|---|---|

## Suite run

- Command: `node tests/run.js`
- Scope: full
- Scope evidence: reran every test after the release manifest version changed. Child Git discovered the current checkout and matched the expected commit. The commit and production, test and stub path cleanliness matched before and after the run.
- Result: pass — 339/339, exit 0, 37,007 ms. Capture `.asd/tmp/043-release-suite-release-full.runner.log`.
- Lint / build: pass (`git diff --cached --check`, `node .asd/sync.js --check`).
- Slowest tests (ms): branch fast-forward 1352, agent-liveness returns 1102, invalid HTML links and tokens 1094, commit-check 1091, agent-liveness stalls 1053, one-command commit 999, snapshot and promotion 879, persist-review 801, config-check 782 and draft-snapshot manifest 771. Full names in the capture.
- HEAD: `5943c9dfc288f64ce0c1be42cb15868aaea77765`
- Prior terminal suite: `node tests/run.js` passed 339/339, exit 0, 106.9 s at `1eb88930e6a3966a6ce3f7589e008700d48ed2dc`. Capture `.asd/tmp/043-terminal-suite-full.runner.log`.
- Prior entry 5 impacted run: `node tests/run.js contract-rules contract-templates contract-workflows hooks migrations runtime-html-assets runtime-review runtime-routing runtime-timing runtime-tools sync-cli sync-render update` passed 328/328, exit 0, 49,508 ms at `30aa0cbea3e3992324419c9fa2bb6b6c59ec02e5`. The release ledger, HTML asset module and test changes were covered by these 13 areas. The clean pre-strategy run was reused for step 8. Slowest tests (ms): one-command commit 1553, branch fast-forward 1550, invalid HTML links and tokens 1383, agent-liveness returns 1143, commit-check 1104, agent-liveness stalls 1090, config-check 1077, snapshot and promotion 1071, full-files emit-manifest 1024 and draft-snapshot manifest 1004. Capture `.asd/tmp/043-test-entry-5-entry-5-existing.runner.log`.
- Browser smoke: `node .asd/tmp/043-test-author-smoke.cjs` → pass, exit 0, Chrome 158.0.8127.37 headless on `file:` URLs with DevTools media emulation. The promoted page used the updated swatch `rgb(68, 85, 102)` in both themes. The archived snapshot retained `rgb(17, 34, 51)` and the expected dark text `rgb(230, 230, 230)`. The sprint page before relocation used the same swatch and the expected light text `rgb(26, 28, 30)`. Capture `.asd/tmp/043-test-author-browser.runner.log`.
- Provider boundary: existing provider recovery contracts stayed green. The new local-source fixture uses `*.dc.html` for an editable canvas and a separate authored `.html` fallback. These checks exercise local behavior and the Figma publication workflow contract.
- Line delta: tests +361/−21 (net 340); other +825/−291 (net 534)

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
