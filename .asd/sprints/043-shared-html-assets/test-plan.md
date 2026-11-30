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

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| Prepare, bind, promote and archive (AC-1–AC-3) | One snapshot per sprint can pick up live changes, archive links can break, or a promoted page can keep snapshot links. | CLI integration | add | Exercise an isolated repository, with a nested mockup and a retrospective even when no mockups are authored. Prepare without DESIGN.md, then generate the project pair from a design file, and prepare an independent snapshot. Check stable bytes after a live theme edit and after archive relocation, rebind a promoted page to the live pair, and verify a second project document uses the same pair. Exercise an approved token projection and idempotence in the same journey. |
| Link and token validation (AC-4) | Existing tests can miss accepted absent, duplicated, wrong-scope or unavailable CSS, authored styling, out-of-date product tokens and undefined or unauthorized token references. | CLI boundary contract | add | Cover valid HTML and CSS with comments and quoted markup. Seed missing/duplicate/wrong links, missing files, inline styles and presentation attributes, token redeclaration, undefined fallback, alias cycle and flattened-name collision. Scope-wide validation must reject a shared CSS change that invalidates linked consumers. Assert nonzero exit and diagnostic file/token where relevant. |
| Progressive migration and provider boundary (AC-5–AC-6) | A scan can mistake a legacy page or provider-owned source for migrated HTML, or exempt an authored local preview. | CLI integration | add | Verify a scope scan tolerates legacy inline files and `*.dc.html`, including sample stylesheet links inside legacy comments (D-1). Bind and validate a migrated copy. Confirm a local fallback follows the authored HTML rules. Cover provider rules for remote output by inspection and keep existing publication/recovery checks. |
| Rendered project and sprint pages (AC-2–AC-3, AC-6) | Valid links and token names can still produce wrong computed colors or missing preview styling. | local Chromium smoke | add | Use the installed Chrome or Edge in an isolated profile. Open representative authored local HTML via `file:` and assert computed light/dark colors and live product swatch styling before and after promotion/relocation. Keep browser tooling outside the portable suite. |
| Shared and legacy design-system token reference tables (AC-3, AC-5) | Regeneration can alter unrelated HTML or stop serving older callers. | existing CLI contract | keep | `runtime-tools` already checks both modes, line endings and repeated calls (Task 2, `658fa45f`). |
| State seed preflight (AC-7) | Scope can advance with a syntactically valid state the verdict writer cannot update. | existing CLI contract | keep | `runtime-review` checks both frozen workflows, compact JSON rejection, writer agreement and byte preservation (Task 4, `414b9261`). |
| Full-suite revision (AC-8) | A faster suite could lose executable consumer update and migration guarantees. | suite revision and before/after measurement | keep | Preserve executable update/migration cases and use isolated defect seeds before removing duplicate coverage. Run step 9a after a green gate and measure elapsed time in a comparable non-nested worktree. |

## Removed tests

| Test | Reason | In change scope |
|---|---|---|

## Added tests

| Test | Gap proof | Regression proof |
|---|---|---|
| `tests/runtime-html-assets.test.js:sprint-043 AC-1/AC-2/AC-3: html-assets keeps a sprint snapshot independent and rebinds promoted pages to one live pair` | `git grep -n 'html-assets' 941543c8 -- tests` returned no matches. The existing generator tests did not exercise asset preparation, binding or relocation. | Mutation regenerated an existing sprint snapshot from live DESIGN.md. `node .asd/tmp/043-test-author-mutation.cjs snapshot` ran `node tests/run.js runtime-html-assets --filter 'keeps a sprint snapshot independent'` in an isolated copy → exit 1, matched 1, failed `sprint-043 AC-1/AC-2/AC-3: html-assets keeps a sprint snapshot independent and rebinds promoted pages to one live pair` on snapshot bytes. Runs: 1. |
| `tests/runtime-html-assets.test.js:sprint-043 AC-4/AC-6: html-assets rejects invalid local links, authored styles and token definitions` | Same search. No existing test invoked `html-assets check`, including shared CSS changes that invalidate linked consumers. | Mutation omitted undefined token rejection. `node .asd/tmp/043-test-author-mutation.cjs undefined` ran `node tests/run.js runtime-html-assets --filter 'rejects invalid local links'` in an isolated copy → exit 1, matched 1, failed `sprint-043 AC-4/AC-6: html-assets rejects invalid local links, authored styles and token definitions` when the seeded undefined fallback passed validation. Unmutated test passed 1/1 and confirmed validator exit 2 for each seeded invalid case. Runs: 1. |
| `tests/runtime-html-assets.test.js:sprint-043 AC-5/AC-6 D-1: html-assets checks migrated pages while skipping legacy examples and provider source` | Same search. Existing legacy generator-mode coverage does not exercise a scope scan with legacy and migrated consumers. | Fail-first vs D-1: `node tests/run.js runtime-html-assets --filter 'AC-5/AC-6 D-1'` → exit 1, matched 1, failed `sprint-043 AC-5/AC-6 D-1: html-assets checks migrated pages while skipping legacy examples and provider source` on the legacy page's inline `<style>`. Runs: 1. |

## Suite run

- Pre-strategy command: `node tests/run.js contract-rules contract-templates contract-workflows hooks migrations runtime-review runtime-routing runtime-timing runtime-tools sync-cli sync-render update`
- Pre-strategy scope evidence: searches over runtime invocation, changed templates and workflows, release manifest and migrated updater contracts selected these 12 areas. Runner and agent-only contract areas have no affected consumers in this pass.
- Pre-strategy result: pass — 321/321, exit 0, 42,844 ms at `0487faa5c226c7fa8dc4a6b44058df15d8669f5a`. Capture `.asd/tmp/043-test-strategy-strategy-existing.runner.log`.
- Browser smoke: `node .asd/tmp/043-test-author-smoke.cjs` → pass, exit 0, Chrome 158.0.8127.37 headless on `file:` URLs with DevTools media emulation. The promoted page used the updated swatch `rgb(68, 85, 102)` in both themes. The archived snapshot retained `rgb(17, 34, 51)` and the expected dark text `rgb(230, 230, 230)`. The sprint page before relocation used the same swatch and the expected light text `rgb(26, 28, 30)`. Capture `.asd/tmp/043-test-author-browser.runner.log`.
- Provider boundary: existing provider recovery contracts stayed green. The new local-source fixture uses `*.dc.html` for an editable canvas and a separate authored `.html` fallback. These checks exercise local behavior and the Figma publication workflow contract.
- Command: `node tests/run.js contract-rules contract-templates contract-workflows hooks migrations runtime-html-assets runtime-review runtime-routing runtime-timing runtime-tools sync-cli sync-render update`
- Scope: impacted
- Scope evidence: the new HTML asset area and the 12 pre-strategy areas cover the changed CLI handlers and shared verdict-state helpers. The runner and agent-only contract areas have no affected consumers. No suite-wide runner change.
- Result: fail — 323/324 passed, exit 1, 38,194 ms. Sole failure `sprint-043 AC-5/AC-6 D-1: html-assets checks migrated pages while skipping legacy examples and provider source`. Capture `.asd/tmp/043-test-author-author-impacted-final.runner.log`.
- HEAD:

## Defects

| ID | Entry | Location | Symptom | Failing test | Status | Fix commit |
|---|---|---|---|---|---|---|
| D-1 | 1 | `.asd/runtime.js` | AC-5: `html-assets --mode check` exits 2 on an untouched legacy document with inline CSS and a marked stylesheet link shown only in an HTML comment. Scope discovery selects a nonlinked legacy page, then rejects its existing `<style>`. | none (AC-5) | fixed | `4a842260` |

## Suite revision

- Release baseline: 331/331 tests in 41,909 ms at `a47ac6ba` in a clean detached worktree outside the main checkout (Node 24.22.3 and Git 2.56.0.windows.4). Record an immediate pre-revision green run and test line count before optimizing to isolate revision cost from new coverage.
- Prior nested-worktree run is excluded from the comparison because its draft-snapshot case failed only in that environment.

| Area | State | Tests before → after | Seeded-defect proof |
|---|---|---|---|
