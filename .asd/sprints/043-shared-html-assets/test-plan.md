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

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| Active stylesheet links, snapshot provenance and CSS/SVG restrictions (findings 1–3, 5) | An inactive link or an unauthorized token or style can pass the check. | existing CLI contracts | keep | `runtime-html-assets` already exercises inactive links, digest mismatch, invalid token selectors and SVG styling. The review-fix mutations confirm the regressions in entry 2. |
| Shared HTML module distribution (finding 6) | Extracted code can be missing in a consumer checkout or break the older generator modes. | existing CLI and release contracts | keep | The isolated consumer fixture runs the extracted module, `runtime-tools` checks shared and legacy token-generator modes, and `update` checks the upstream hash ledger. |
| Promotion reference instructions (finding 4) | An ordinary relative reference can break when the artifact moves. | rule comparison | none | The restored author instruction rebases paths calling for it and preserves remote URLs. No machine parses that prose. |
| Brace-valued styles (iter-02 finding 1) | A nested block in a custom property can conceal a shared token override. | existing CLI regression | add | Extend the invalid-styles contract with a brace-valued override. |
| Interrupted snapshot writes (iter-02 finding 2) | A partial digest write can leave a new or refreshed snapshot unusable. | CLI fault injection | add | Inject one digest write failure that leaves partial bytes. Verify refresh restores the three prior files and creation leaves no partial files. Retry the same approved preparation in both cases. |

## Removed tests

| Test | Reason | In change scope |
|---|---|---|

## Added tests

| Test | Gap proof | Regression proof |
|---|---|---|
| `tests/runtime-html-assets.test.js:sprint-043 AC-4/AC-6: html-assets rejects invalid local links, authored styles and token definitions` (extended) | The existing area passed 3/3 against pre-fix module `aa727ce9`. Capture `.asd/tmp/043-review-fix-tests-2-proof.runner.log`. | With the same pre-fix module, `node tests/run.js runtime-html-assets --filter 'rejects invalid local links'` → exit 1, failed 0/1 at `sprint-043 AC-4/AC-6: html-assets rejects invalid local links, authored styles and token definitions` when a brace-valued override was accepted. |
| `tests/runtime-html-assets.test.js:sprint-043 AC-1/AC-4: html-assets recovers a failed snapshot refresh` and `sprint-043 AC-1/AC-4: html-assets recovers a failed snapshot creation` | The existing 3/3 cases at `aa727ce9` did not inject a file write failure. Same capture. | With the pre-fix module, `node tests/run.js runtime-html-assets --filter 'recovers a failed snapshot refresh'` and `node tests/run.js runtime-html-assets --filter 'recovers a failed snapshot creation'` each exit 1 and fail their one named test. Refresh changed prior bytes and first preparation left partial files. |

## Suite run

- Command: `node tests/run.js contract-rules contract-templates contract-workflows hooks migrations runtime-html-assets runtime-review runtime-routing runtime-timing runtime-tools sync-cli sync-render update`
- Scope: impacted
- Scope evidence: the extracted module is loaded only by the two HTML-related CLI commands. Repository searches also selected runtime, workflow, template and release ledger consumers. The runner and agent-only contracts have no affected consumers, so the safety valve keeps the 13-area run.
- Result: pass — 324/324, exit 0, 89,345 ms. The pre-strategy run satisfies step 8 by reuse. Relevant production, test and stub paths were clean at the same SHA before and after, and strategy made no executable changes. Capture `.asd/tmp/043-test-entry-3-entry-3-existing.runner.log`.
- Lint / build: pass (`git diff --cached --check`, `node .asd/sync.js --check`).
- Slowest tests (ms): config-check 2935, one-command commit 2907, branch fast-forward 2363, named Codex profiles 2286, invalid HTML links and tokens 2150, commit-check 2083, snapshot and promotion 1964, Windows preflight 1936, memory-check 1833 and timing command ledger 1719. Full test names in the capture.
- HEAD: `928f7dd9f836f5e3fe558e24b6950dcd0d8ef43b`
- Browser smoke: `node .asd/tmp/043-test-author-smoke.cjs` → pass, exit 0, Chrome 158.0.8127.37 headless on `file:` URLs with DevTools media emulation. The promoted page used the updated swatch `rgb(68, 85, 102)` in both themes. The archived snapshot retained `rgb(17, 34, 51)` and the expected dark text `rgb(230, 230, 230)`. The sprint page before relocation used the same swatch and the expected light text `rgb(26, 28, 30)`. Capture `.asd/tmp/043-test-author-browser.runner.log`.
- Provider boundary: existing provider recovery contracts stayed green. The new local-source fixture uses `*.dc.html` for an editable canvas and a separate authored `.html` fallback. These checks exercise local behavior and the Figma publication workflow contract.
- Line delta: tests +253/−21 (net 232); other +774/−291 (net 483)

Review-fix checks (wave-1/iter-02):

- Command: `node tests/run.js runtime-html-assets runtime-tools update`
- Scope: impacted
- Result: pass — 78/78, exit 0, 26,866 ms. Code, tests and stub paths were clean before and after. Capture `.asd/tmp/043-review-fix-tests-2-checks.runner.log`.
- HEAD: `00a30b144e6c2941a061a347f5102585f8904aad`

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
