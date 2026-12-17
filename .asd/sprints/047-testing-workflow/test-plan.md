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
| 4 | f3a63007 | delta since entry 3 |
| 5 | 385a46ed | delta since entry 4 |

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| Iteration 3 F-1, AC-2/AC-6: no-op amendment completion | A no-op amended round could stop at the completion gate despite valid evidence. | Existing workflow contracts and source trace of the inline round writes into impl step 9. | keep | The allowlist covers a verified selected-round write without Tester dispatch, and confines test edits to authorized paths. This gate is interpreted workflow policy. |
| Iteration 3 F-2, AC-3/AC-6: exact debt authority in impl-test Tester context | A valid skip could be re-triaged when Tester lacks the verification rule or exact authority input. | Existing CLI regression in `runtime-timing` and dispatch source trace. | keep | The test checks the actual bundle for the shared verification section and `inputs.accepted_debt`. The two dispatches specify exact test, decision, defect and stub references. Omission mutations are recorded in entry 4. |

No additional test, removal or stub work was needed. The safety valve requires a new full run because phase handoffs, the shared Tester context and release metadata changed. Use the clean attached verification worktree with process-local Git long-path support as in entry 4.

Pre-strategy verification: `node tests/run.js contract-agents contract-rules contract-templates contract-workflows runtime-routing runtime-tools runtime-timing` at `bb3ff2a6c56766839f0cd4141cfd1cc7a1b0e437` → exit 0, 155/155. Child Git preflight matched the commit. Relevant paths were clean before and after the check.

## Removed tests

| Test | Reason | In change scope |
|---|---|---|

## Added tests

| Test | Gap proof | Regression proof |
|---|---|---|

## Suite run

- Command: `node tests/run.js`
- Scope: full
- Scope evidence: Iteration 3 fixes change shared phase handoffs, the Tester context grant and release metadata. The safety valve selected the unscoped suite.
- Result: pass — exit 0, 349 passed, 0 failed, 0 skipped.
- Lint / build: pass / pass
- HEAD: a5bd13c9e0c3154d9d0195c0ab2beb308275a0ce
- Worktree: `C:/Users/Michieru/.codex/worktrees/047-verification/agentic-software-development`. The runner launched `suite-git-check` and the suite in the same environment with process-local `GIT_CONFIG_COUNT=1`, `GIT_CONFIG_KEY_0=core.longpaths` and `GIT_CONFIG_VALUE_0=true`. Preflight returned the SHA above. The verification worktree was clean. The original checkout had the same HEAD and no staged, unstaged or untracked code, test or stub changes when the result was transferred.

Earlier runs:

- Entry 1 in the original `D:` worktree: pre-strategy impacted run at `8dd27c18` exited 1 with 342/345. The full gate at `163c1ebb` exited 1 with 344/347, reproducing D-1 and D-2 and hitting Windows `EPERM` in the unchanged 9.0.0 migration's fixture replacement. The targeted D-1/D-2 verification at `ee82b9f7` passed 34/34.
- Entry 2 in the original `D:` worktree: full gate at `c0e31c21` exited 1 with 346/347 and a repeat of migration `EPERM`. An independent direct full run at `016263c2` exited 1 with 345/347 and hit the same replacement error in both migration cases. The native Windows replacement probe also reproduced access denial in that worktree.
- Entry 2 in the deep `C:` worktree at `016263c2`, with default Git settings: full gate exited 1 with 346/347. Git could not read the previous snapshot's long path. With the process-local long-path setting, the named `draft-snapshot and emit-manifest patch changed` selection then passed 1/1 before the full green gate.
- Entry 2 full green gate: `node tests/run.js` passed 347/347 at `016263c2aae50e1b497481cfcb3aff8d19a76843` in `C:/Users/Michieru/.codex/worktrees/047-verification/agentic-software-development`. The runner launched `suite-git-check` and the suite in the same environment with process-local `GIT_CONFIG_COUNT=1`, `GIT_CONFIG_KEY_0=core.longpaths` and `GIT_CONFIG_VALUE_0=true`. Both checkouts agreed on HEAD, relevant paths were clean, and lint and build passed.
- Review-fix impacted run: `node tests/run.js contract-agents contract-rules contract-templates contract-workflows runtime-routing runtime-tools runtime-timing` passed 154/154 with exit 0 at `88cf54dfe830534cfd546444d06bc44d10944a69` in the original checkout. Child Git preflight, lint and build passed; relevant paths were clean.
- Entry 3 first full run at `d0a8145c` in the attached `C:` worktree, with the same process-local Git configuration: exit 1, 347/348. The sprint-041 AC-8 account-hold test took 8778 ms and reported `authentication-unavailable` instead of `negative-cache` with reason `account-hold`. The unchanged named test passed 30/30 separately. Delaying the second auth probe in isolation reproduced `ETIMEDOUT` and the same status with the account-hold entry intact. This supports a timeout explanation; the original child-process error was not captured.
- Entry 3 full rerun: `node tests/run.js` passed 348/348 at `d0a8145cc725377d23b549b558ea2b7996e32a7c` in the same clean attached `C:` worktree with the same process-local Git configuration as entry 2. Child Git preflight returned that SHA. The account-hold case passed in 167 ms. Both worktrees agreed on HEAD, relevant paths were clean, and lint and build passed.
- Iteration 2 review-fix impacted run: `node tests/run.js contract-agents contract-rules contract-templates contract-workflows runtime-routing runtime-tools runtime-timing` passed 154/154 with exit 0 at `ff5d802eae8e1414a0736239e820ffefd341ad33` in the original checkout. Child Git preflight, lint and build passed, with relevant paths clean before and after the run.
- Entry 4 full gate: `node tests/run.js` passed 348/348 at `84a314971ddfc15e8277ea4a51523c0f94ecf354` in the same clean attached `C:` worktree with the same process-local Git configuration as entry 2. Child Git preflight returned that SHA. Both worktrees agreed on HEAD, relevant paths were clean, and lint and build passed.
- Iteration 3 review-fix impacted run: `node tests/run.js contract-agents contract-rules contract-templates contract-workflows runtime-routing runtime-tools runtime-timing` passed 155/155 with exit 0 at `edabfa1ddb4f1c2f69e0cc1b192ab585c6ba17b5` in the original checkout. Child Git preflight, lint and build passed, with relevant paths clean before and after the run.
- Line delta: tests +173/−22 (net 151); other +348/−178 (net 170)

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
