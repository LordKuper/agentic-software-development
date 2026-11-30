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
| 2 | | delta since entry 1 |

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| Scope-wide legacy discovery (D-1, AC-4–AC-6) | A deferred violation can disappear when an actual marked link occurs later in the page. | existing CLI regression | add | Extend D-1's scope-wide test to catch authored inline CSS before the first marked link. Keep the comment-only legacy and provider cases. |

## Removed tests

| Test | Reason | In change scope |
|---|---|---|

## Added tests

| Test | Gap proof | Regression proof |
|---|---|---|
| `tests/runtime-html-assets.test.js:sprint-043 AC-5/AC-6 D-1: html-assets checks migrated pages while skipping legacy examples and provider source` (extended) | Seeded dropped early styling diagnostics with `node .asd/tmp/043-test-author-mutation.cjs deferred` → exit 0, matched 1, passed 1/1 before the new assertion. | Same isolated mutation and command invoked `node tests/run.js runtime-html-assets --filter 'AC-5/AC-6 D-1'` → exit 1, matched 1, failed `sprint-043 AC-5/AC-6 D-1: html-assets checks migrated pages while skipping legacy examples and provider source` because CSS preceding the marked link was accepted. Runs: 1. |

## Suite run

- Entry 2 pre-strategy command: `node tests/run.js contract-rules contract-templates contract-workflows hooks migrations runtime-html-assets runtime-review runtime-routing runtime-timing runtime-tools sync-cli sync-render update`
- Entry 2 pre-strategy result: pass — 324/324, exit 0, 38,455 ms at `1e8dfd3b`. Capture `.asd/tmp/043-test-reentry-reentry-existing.runner.log`.
- Browser smoke: `node .asd/tmp/043-test-author-smoke.cjs` → pass, exit 0, Chrome 158.0.8127.37 headless on `file:` URLs with DevTools media emulation. The promoted page used the updated swatch `rgb(68, 85, 102)` in both themes. The archived snapshot retained `rgb(17, 34, 51)` and the expected dark text `rgb(230, 230, 230)`. The sprint page before relocation used the same swatch and the expected light text `rgb(26, 28, 30)`. Capture `.asd/tmp/043-test-author-browser.runner.log`.
- Provider boundary: existing provider recovery contracts stayed green. The new local-source fixture uses `*.dc.html` for an editable canvas and a separate authored `.html` fallback. These checks exercise local behavior and the Figma publication workflow contract.
- Command: `node tests/run.js contract-rules contract-templates contract-workflows hooks migrations runtime-html-assets runtime-review runtime-routing runtime-timing runtime-tools sync-cli sync-render update`
- Scope: impacted
- Scope evidence: the D-1 delta is confined to internal HTML discovery under `html-assets`, its test and the release ledger. These 13 areas cover the runtime CLI and ledger consumers. The runner and agent-only contract areas have no affected consumers. The safety valve keeps the scoped run.
- Result: pass — 324/324, exit 0, 38,393 ms. D-1 passed with the new early-diagnostics assertion. Capture `.asd/tmp/043-test-reentry-reentry-gate.runner.log`.
- Lint / build: pass (`git diff --cached --check`, `node .asd/sync.js --check`).
- Slowest tests (ms): branch fast-forward 1510, one-command commit 1300, agent-liveness returns 1128, agent-liveness stall transcript 1071, HTML invalid links and tokens 869, snapshot and promotion 859, draft-snapshot manifest 859, config-check 858, full-files emit-manifest 846, persist-review 807. Full test names in the capture.
- HEAD: `1d212dd8de394198bee35a8c16838a7caf5e4f5d`

## Defects

| ID | Entry | Location | Symptom | Failing test | Status | Fix commit |
|---|---|---|---|---|---|---|
| D-1 | 1 | `.asd/runtime.js` | AC-5: `html-assets --mode check` exits 2 on an untouched legacy document with inline CSS and a marked stylesheet link shown only in an HTML comment. Scope discovery selects a nonlinked legacy page, then rejects its existing `<style>`. | none (AC-5) | fixed | `4a842260` |

## Suite revision

- Release baseline: 331/331 tests in 41,909 ms at `a47ac6ba` in a clean detached worktree outside the main checkout (Node 24.22.3 and Git 2.56.0.windows.4). Record an immediate pre-revision green run and test line count before optimizing to isolate revision cost from new coverage.
- Prior nested-worktree run is excluded from the comparison because its draft-snapshot case failed only in that environment.

| Area | State | Tests before → after | Seeded-defect proof |
|---|---|---|---|
