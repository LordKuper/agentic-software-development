# Test plan — entry 3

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
