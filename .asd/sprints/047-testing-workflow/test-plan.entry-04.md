# Test plan — sprint 047-testing-workflow, entry 4

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| Iteration 3 F-1, AC-2/AC-6: inline amendment completion | A verified no-op amendment could fail the impl completion check because no Tester dispatch supplied a write scope. | Trace the inline handoff and its scoped writes into step 9's completion allowlist. | keep | The gate explicitly accepts the selected round, plan binding and decisions evidence even without a Tester dispatch. Test-file edits still require an authorized dispatch and its write scope. |
| Iteration 3 F-2, AC-3/AC-6: impl-test early-verification grant | The base Tester could receive no rule or named authority input for an approved skip. | Generate the actual impl-test Tester context with the CLI and check the early-verification section supplies `inputs.accepted_debt`. | add | Tests the emitted bundle rather than only the grant table. Source trace confirms both dispatches pass the exact test, decision, defect and stub references. |
| Iteration 2 F-1, AC-7: localized early-evidence template | Localizing ordinary headings could translate a parser token and prevent a valid close. | Existing extended `impl-test-close` check with the localized header row. | keep | It uses the template translation exemptions, closes and preserves the evidence. The old-template mutation and rewording control are recorded in entry 3. |
| Iteration 2 F-2, AC-3/AC-6: accepted-debt re-verification | A skipped early check could block the flow or count as verified without current authority. | Existing workflow and context-grant contracts; trace exact decision, defect identity and status, registered stub, and current skip through impl-test and terminal review. | keep | The workflow checks authority at each entry and still requires both suite gates. The change describes orchestrator and Tester decisions. |
| Iteration 2 F-3, AC-2/AC-6: amended-plan early handoff | Work on amended Tasks could begin before the selected plan has matching evidence, including after review fixes clear. | Existing routing and phase contracts; trace amended plan binding, inline round recovery, carried evidence and initial-work guard. | keep | The accepted amendment records a new binding and verifies the handoff before initial dispatch. The existing contracts cover phase and context structure. |

No additional test, removal or stub work was needed. The safety valve requires a new full run because the review fixes change shared phase contracts, Tester grants and release-managed workflow surfaces. Use the clean attached verification worktree with process-local Git long-path support as in entry 3.

Pre-strategy verification: `node tests/run.js contract-agents contract-rules contract-templates contract-workflows runtime-routing runtime-tools runtime-timing` at `e8bfb74ac20076086cc20b05bf17dbc652ee3666` → exit 0, 154/154. Child Git preflight matched the commit. Relevant paths were clean before and after the check.

## Removed tests

| Test | Reason | In change scope |
|---|---|---|

## Added tests

| Test | Gap proof | Regression proof |
|---|---|---|
| `tests/runtime-timing.test.js`: the impl-test Tester context includes the shared early verification authority | Search `Early verification` and `accepted_debt` in pre-fix context tests found no impl-test Tester bundle check for this section and input. | Prior provider grant from `e55ed2b1^` and a separate mutation renaming the authority input in the granted section: each `node tests/run.js runtime-timing --filter "the impl-test Tester context includes"` → exit 1 on “sprint-047 AC-3/AC-6: the impl-test Tester context includes the shared early verification authority” (1 match). A prose-only rewording with the input intact passed; runs: 3. |
