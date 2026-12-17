# Test plan — sprint 047-testing-workflow, entry 3

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| Iteration 2 F-1, AC-7: localized early-evidence headers | The translated plan closes with a missing machine-readable disposition and refuses a valid RED row. | Extend the existing `impl-test-close` regression to render a French header using the template's English-token exemptions. | add | The generated fixture localizes ordinary headers and executes the original close parser with its prescribed machine tokens. |
| Iteration 2 F-2, AC-3/AC-6: accepted-debt authority | An approved early-test skip either blocks review or is credited without matching authority. | Trace the approved decision and digest, exact skipped test, accepted-debt defect status and registered stub through shared Early verification into the terminal review gate. | keep | The workflow checks the linked records and current scoped skip on every entry, preserves baseline proof and keeps both suite gates. The implementation is interpreted workflow policy. |
| Iteration 2 F-3, AC-2/AC-6: amended-plan handoff | Initial implementation dispatches changes from an amended plan before recording the new scope's evidence. | Trace scope approval and updated plan binding through the shared test-design round, including review-fix finalize and the initial dispatch guard. | keep | The amendment round keeps the selected baseline across interruption, evaluates newly changed risks and references unaffected evidence. Existing phase and context-grant contracts cover machine-facing structure. |
| Combined F-1/F-2, AC-1 and AC-6: plan-bound round selection and rollback-only reruns from later phases | Recovery can resume the wrong round or carry obsolete review approvals into a new implementation cycle. | Phase, workflow and route contracts; trace the accepted plan identity through plan, asd-sprint, test-design and initial impl. | keep | Existing contracts exercise frozen routing and reset edges. The selected-round write and the direct-entry guard are interpreted workflow handoffs. |
| Combined F-3, AC-2–3: independent admission proof | Early RED can close without evidence of a coverage gap, alter the plan on refusal, or populate the separate suite record. | Review-fix CLI regression and evidence-column contract. | keep | The new tests cover absent, empty and placeholder proof; prove both files stay unchanged on refusal; and preserve RED and suite evidence when a valid close advances the entry. Prior-runtime and atomicity mutations are recorded in entry 2. |
| Combined F-4, AC-3: reverification before terminal review | An in-place test change can leave stale verification attached to an early check. | Phase and agent grant contracts; trace changed path/revision rules, selected-round refresh and suite dispatch in impl-review and impl-test. | keep | Existing tests check the relevant workflow forms and grants. Reuse and affected-cell updates are orchestrator and Tester instructions. |

After reviewing the fix delta, no additional tests, removals or stub work were needed. The safety valve requires a new full run because the runtime, phase bundles and release-managed workflow surfaces changed. Run in the clean attached verification worktree with process-local Git long-path support as recorded for entry 2.

Pre-strategy verification: `node tests/run.js contract-agents contract-rules contract-templates contract-workflows runtime-routing runtime-tools runtime-timing` at `8555f0b520ad52daec914d6e08ee5091e2a95187` → exit 0, 154/154. Child Git preflight matched the commit. Relevant paths were clean before and after the check.

## Removed tests

| Test | Reason | In change scope |
|---|---|---|

## Added tests

| Test | Gap proof | Regression proof |
|---|---|---|
| `tests/runtime-tools.test.js`: impl-test-close validates early RED admission before writing either record (extended for iteration 2 F-1) | The existing close fixture used English for every header, so it did not exercise the template's translation exemptions. | Prior template from `247227a9^`: `node tests/run.js runtime-tools --filter "impl-test-close validates early RED admission"` → exit 1 on “sprint-047 AC-2/AC-3: impl-test-close validates early RED admission before writing either record” (1 match). The translated `Statut` header caused a real `Disposition` refusal. Rewording the instruction while keeping all literal tokens passed; runs: 2. |
