---
responsibility:
  owns: test approach for the sprint change scope, test evidence, removal reasons, suite results and defects
  excludes: requirements, Task breakdown, code and review verdicts
  delegates_to: plan.md (Tasks), sprint.md (acceptance criteria), implementation reviews (verdicts)
---

# Test plan — sprint 047-testing-workflow

## Entry log

| Entry | HEAD analysed | Scope |
|---|---|---|
| 1 | dc36eecd | full change surface |
| 2 | 1ead5d85 | delta since entry 1 |
| 3 | c54fa341 | delta since entry 2 |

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

## Suite run

- Command: `node tests/run.js contract-agents contract-rules contract-templates contract-workflows runtime-routing runtime-tools runtime-timing`
- Scope: impacted
- Scope evidence: Iteration 2 fixes affect early-evidence template translation, phase and agent contracts, and context grants.
- Result: pass — exit 0, 154 passed, 0 failed, 0 skipped.
- Lint / build: pass / pass
- HEAD: ff5d802eae8e1414a0736239e820ffefd341ad33
- Child Git preflight matched the original checkout and HEAD. Relevant paths were clean before and after the run.

Earlier runs:

- Entry 1 in the original `D:` worktree: pre-strategy impacted run at `8dd27c18` exited 1 with 342/345. The full gate at `163c1ebb` exited 1 with 344/347, reproducing D-1 and D-2 and hitting Windows `EPERM` in the unchanged 9.0.0 migration's fixture replacement. The targeted D-1/D-2 verification at `ee82b9f7` passed 34/34.
- Entry 2 in the original `D:` worktree: full gate at `c0e31c21` exited 1 with 346/347 and a repeat of migration `EPERM`. An independent direct full run at `016263c2` exited 1 with 345/347 and hit the same replacement error in both migration cases. The native Windows replacement probe also reproduced access denial in that worktree.
- Entry 2 in the deep `C:` worktree at `016263c2`, with default Git settings: full gate exited 1 with 346/347. Git could not read the previous snapshot's long path. With the process-local long-path setting, the named `draft-snapshot and emit-manifest patch changed` selection then passed 1/1 before the full green gate.
- Entry 2 full green gate: `node tests/run.js` passed 347/347 at `016263c2aae50e1b497481cfcb3aff8d19a76843` in `C:/Users/Michieru/.codex/worktrees/047-verification/agentic-software-development`. The runner launched `suite-git-check` and the suite in the same environment with process-local `GIT_CONFIG_COUNT=1`, `GIT_CONFIG_KEY_0=core.longpaths` and `GIT_CONFIG_VALUE_0=true`. Both checkouts agreed on HEAD, relevant paths were clean, and lint and build passed.
- Review-fix impacted run: `node tests/run.js contract-agents contract-rules contract-templates contract-workflows runtime-routing runtime-tools runtime-timing` passed 154/154 with exit 0 at `88cf54dfe830534cfd546444d06bc44d10944a69` in the original checkout. Child Git preflight, lint and build passed; relevant paths were clean.
- Entry 3 first full run at `d0a8145c` in the attached `C:` worktree, with the same process-local Git configuration: exit 1, 347/348. The sprint-041 AC-8 account-hold test took 8778 ms and reported `authentication-unavailable` instead of `negative-cache` with reason `account-hold`. The unchanged named test passed 30/30 separately. Delaying the second auth probe in isolation reproduced `ETIMEDOUT` and the same status with the account-hold entry intact. This supports a timeout explanation; the original child-process error was not captured.
- Entry 3 full rerun: `node tests/run.js` passed 348/348 at `d0a8145cc725377d23b549b558ea2b7996e32a7c` in the same clean attached `C:` worktree with the same process-local Git configuration as entry 2. Child Git preflight returned that SHA. The account-hold case passed in 167 ms. Both worktrees agreed on HEAD, relevant paths were clean, and lint and build passed.
- Line delta: tests +151/−22 (net 129); other +314/−168 (net 146)

## Defects

| ID | Entry | Location | Symptom | Failing test | Status | Fix commit |
|---|---|---|---|---|---|---|
| D-1 | 1 | `.asd/workflows/asd-phase-test-design.md` | `.asd/workflows/asd-phase-test-design.md: workflows form violated - required "References" is missing` | sprint-026 AC-12 (D2/D4/D5): every agent, phase workflow and standalone skill carries exactly its category's sections in the category's order - optional ones only where the form allows them | fixed | ee82b9f7 |
| D-2 | 1 | `.asd/project/context-ceilings.json` | `the committed ceilings cover exactly the role-phase pairs and project rule files a fresh seed derives - a role or phase added without a ceiling fails here` (all ten `*@test-design` keys are missing) | sprint-037 AC-1: context-check exits 0 over the committed ceilings, exits 1 naming the one bundle whose ceiling a seeded edit lowered below its size, and --seed --bundles writes a ceiling for the same role-phase keys the committed file holds, which a clean check then passes | fixed | 0ebfbd60 |

## Suite revision

Task 4 authorized and completed the pilot in the contract-workflows area. The timing figures are diagnostic for the cleanup selection.

- Before: 25 area tests, 578 lines; `node tests/run.js contract-workflows --filter cleanup` → exit 0, 3/3, 1 ms total for the selected tests.
- After: 24 area tests, 570 lines; the same command → exit 0, 3/3, 3 ms total for the selected tests.

| Area | State | Tests before → after | Seeded-defect proof |
|---|---|---|---|
| `tests/contract-workflows.test.js` | done | 25 → 24 | Swapping Standard's cleanup and preceding impl-review failed “standard: cleanup precedes retro, and retro precedes the final pr phase”. Adding impl as a second cleanup target failed “standard: cleanup routes only to retro”. Each `node tests/run.js contract-workflows --filter "workflow phase graph, cleanup edges"` → exit 1 on “workflow phase graph, cleanup edges, documentation and dispatch targets agree” (1 match); runs: 2. |
