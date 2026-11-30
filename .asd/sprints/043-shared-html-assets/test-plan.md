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

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| Scope-wide legacy discovery (D-1, AC-4–AC-6) | A deferred violation can disappear when an actual marked link occurs later in the page. | existing CLI regression | add | Extend D-1's scope-wide test to catch authored inline CSS before the first marked link. Keep the comment-only legacy and provider cases. |
| HTML and token validation (combined findings 1–3, 5) | The CLI can accept inactive stylesheet links, unapproved snapshot tokens, invalid token selectors or authored SVG styling. | existing CLI regressions | add | Extend the two affected contracts in `runtime-html-assets`. Keep valid structural SVG, live project changes and archive relocation in the same fixtures. |
| Promotion rule (combined finding 4) | Moving a mockup can break references to moved assets. | rule comparison | none | The restored instruction to rebase ordinary relative references and preserve remote URLs governs the promotion author. No machine parses it. |
| Shipped HTML module (combined finding 6) | An isolated consumer can lose the helper or a dependency during extraction. | existing CLI contracts | keep | Copy the shipped module to the isolated consumer. Run existing prepare, bind, check and shared and legacy token-generation contracts. |

## Removed tests

| Test | Reason | In change scope |
|---|---|---|

## Added tests

| Test | Gap proof | Regression proof |
|---|---|---|
| `tests/runtime-html-assets.test.js:sprint-043 AC-5/AC-6 D-1: html-assets checks migrated pages while skipping legacy examples and provider source` (extended) | Seeded dropped early styling diagnostics with `node .asd/tmp/043-test-author-mutation.cjs deferred` → exit 0, matched 1, passed 1/1 before the new assertion. | Same isolated mutation and command invoked `node tests/run.js runtime-html-assets --filter 'AC-5/AC-6 D-1'` → exit 1, matched 1, failed `sprint-043 AC-5/AC-6 D-1: html-assets checks migrated pages while skipping legacy examples and provider source` because CSS preceding the marked link was accepted. Runs: 1. |
| `tests/runtime-html-assets.test.js:sprint-043 AC-1/AC-2/AC-3: html-assets keeps a sprint snapshot independent and rebinds promoted pages to one live pair` (extended) | Isolated digest check bypass passed 1/1, exit 0, with only the module copy adapted in the original fixture. Capture `.asd/tmp/043-review-fix-tests-mutations.runner.log`. | Same mutation and `node tests/run.js runtime-html-assets --filter 'keeps a sprint snapshot independent'` → exit 1, matched 1, failed `sprint-043 AC-1/AC-2/AC-3: html-assets keeps a sprint snapshot independent and rebinds promoted pages to one live pair` when unapproved tokens were accepted. Runs: 1. |
| `tests/runtime-html-assets.test.js:sprint-043 AC-4/AC-6: html-assets rejects invalid local links, authored styles and token definitions` (extended) | Three isolated mutations separately accepted links in noscript, treated `: root` as `:root`, or accepted SVG `display`. Each passed 1/1, exit 0, with only the module copy adapted in the original fixture. Same capture. | `node tests/run.js runtime-html-assets --filter 'rejects invalid local links'` → exit 1, matched 1, failed `sprint-043 AC-4/AC-6: html-assets rejects invalid local links, authored styles and token definitions` for each of the three mutations. Runs: 3. |

## Suite run

- Entry 2 pre-strategy command: `node tests/run.js contract-rules contract-templates contract-workflows hooks migrations runtime-html-assets runtime-review runtime-routing runtime-timing runtime-tools sync-cli sync-render update`
- Entry 2 pre-strategy result: pass — 324/324, exit 0, 38,455 ms at `1e8dfd3b`. Capture `.asd/tmp/043-test-reentry-reentry-existing.runner.log`.
- Browser smoke: `node .asd/tmp/043-test-author-smoke.cjs` → pass, exit 0, Chrome 158.0.8127.37 headless on `file:` URLs with DevTools media emulation. The promoted page used the updated swatch `rgb(68, 85, 102)` in both themes. The archived snapshot retained `rgb(17, 34, 51)` and the expected dark text `rgb(230, 230, 230)`. The sprint page before relocation used the same swatch and the expected light text `rgb(26, 28, 30)`. Capture `.asd/tmp/043-test-author-browser.runner.log`.
- Provider boundary: existing provider recovery contracts stayed green. The new local-source fixture uses `*.dc.html` for an editable canvas and a separate authored `.html` fallback. These checks exercise local behavior and the Figma publication workflow contract.
- Command: `node tests/run.js contract-rules contract-templates contract-workflows hooks migrations runner runtime-html-assets runtime-review runtime-routing runtime-timing runtime-tools sync-cli sync-render update`
- Scope: impacted
- Scope evidence: the 13 pre-revision areas cover the HTML discovery fix, runtime CLI and ledger consumers. The revision changes only local test setup in `runner.test.js` and `runtime-timing.test.js`. The existing runtime-timing area covers the latter, and runner is added. Shared test infrastructure is unaffected, so the safety valve keeps the 14-area scoped run.
- Result: pass — 326/326, exit 0, 122,309 ms after suite revision. Child Git preflight passed. HEAD and clean code, test and stub paths were verified before and after. Capture `.asd/tmp/043-suite-gate-revision-impacted-gate.runner.log`.
- Lint / build: pass (`git diff --cached --check`, `node .asd/sync.js --check`).
- Slowest tests (ms): branch fast-forward 5196, one-command commit 4101, HTML invalid links and tokens 2917, persist-review 2743, commit-check 2690, draft-snapshot manifest 2663, snapshot and promotion 2553, config-check 2394, memory-check 2183, full-files emit-manifest 2116. Full test names in the capture.
- HEAD: `d1d667f6ebece54b1587bff3496f660d127f33cc`
- Line delta: tests +241/−21 (net 220); other +651/−239 (net 412)

Review-fix checks (wave-1/iter-01):

- Command: `node tests/run.js runtime-html-assets runtime-tools contract-rules contract-workflows update`
- Scope: impacted
- Result: pass — 115/115, exit 0, 19,517 ms. Code, tests and stub paths were clean before and after. Capture `.asd/tmp/043-review-fix-tests-checks.runner.log`.
- HEAD: `7d5b80db84b65576eb17304b6ae0417d45447229`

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
