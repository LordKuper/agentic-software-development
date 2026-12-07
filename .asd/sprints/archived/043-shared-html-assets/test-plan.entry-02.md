# Test plan — entry 2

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
