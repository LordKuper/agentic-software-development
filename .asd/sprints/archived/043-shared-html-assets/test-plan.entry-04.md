# Test plan — entry 4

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
