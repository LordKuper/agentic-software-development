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

## Suite run

- Command: `node tests/run.js contract-agents contract-rules contract-templates contract-workflows runtime-routing runtime-tools runtime-timing`
- Scope: impacted
- Scope evidence: Iteration 3 fixes affect the completion allowlist, Tester context grant and dispatch contracts for early verification.
- Result: pass — exit 0, 155 passed, 0 failed, 0 skipped.
- Lint / build: pass / pass
- HEAD: edabfa1ddb4f1c2f69e0cc1b192ab585c6ba17b5
- Child Git preflight matched the original checkout and HEAD. Relevant paths were clean before and after the run.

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
- Line delta: tests +164/−22 (net 142); other +343/−175 (net 168)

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
