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

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| D-1, AC-1/AC-7: test-design References | Phase form and navigable cross-references drift. | Workflow-form contract in `contract-agents`; phase and cited-section contracts in `contract-workflows`. | keep | Existing contracts reject missing sections and broken workflow mirrors. |
| D-2, AC-6/AC-7: new context-ceiling keys | Some phase bundles lack enforceable ceilings. | Seeded keyset and lowered-ceiling contract in `runtime-timing`. | keep | The existing check verifies phase-key completeness and proves the ceiling refuses an oversized bundle. |
| Workflow release metadata updated with D-1 | The installed workflow can lag the canonical fix. | `update` installation and release metadata contracts; build check. | keep | Existing tests cover release-managed sources and generated copies. |
| Combined F-1/F-2/F-4: selected round and early reverification | A resumed workflow can reuse a completed round for another plan, bypass review resets, or retain an obsolete verification after an in-place fix. | Existing phase and context-grant contracts; source trace through sprint selection, test-design entry, impl's initial predecessor and impl-review's terminal gate. | keep | These transitions are interpreted workflow instructions. The executable evidence gate is covered separately below. |
| Combined F-3: early RED admission | A RED row closes with no independent proof or a refused close changes the plan or decisions log. | `impl-test-close` CLI regression and early-evidence template contract. | add | Covers a new parsed section, the atomic refusal, and the separation between RED and suite evidence. |

The explicit fix hunks in `ee82b9f7` and `0ebfbd60` are included with the evidence-revision delta because the previous Entry log was closed after those fixes landed. No new test or removal was needed. Workflow, context and installation metadata feed shared suite contracts; the safety-valve gate requires an unscoped run.

Pre-strategy verification: `node tests/run.js contract-agents contract-workflows runtime-timing update` at `b6fa7b0bda5c7e712384dd6e631a1e19cf7f0781` → exit 0, 96/96.

Review risk: the existing Git wrapper in `.asd/runtime.js` accepts exit 1 from `git diff --no-index` and ignores its stderr. When Git could not open a 314-character prior-snapshot path, that exit produced no patch for the changed draft. The combined manifest still contained an addition hunk and was published without the changed draft. The process-local Git setting below enabled access to the snapshot and restored both hunks.

## Removed tests

| Test | Reason | In change scope |
|---|---|---|

## Added tests

| Test | Gap proof | Regression proof |
|---|---|---|
| `tests/runtime-tools.test.js`: impl-test-close validates early RED admission before writing either record | Search `impl-test-close` and `Early test evidence` in pre-fix tests: close only checked `Added tests`, with no early RED fixture. | Prior runtime from `fb364378^` and a separate seeded pre-refusal write: `node tests/run.js runtime-tools --filter "impl-test-close validates early RED admission"` → exit 1 each on “sprint-047 AC-2/AC-3: impl-test-close validates early RED admission before writing either record” (1 match). Prior runtime accepted missing proof; seeded write changed the supposedly untouched plan. Runs: 2. |
| `tests/contract-templates.test.js`: early evidence keeps round state, RED and defer dispositions, and final verification separate from the suite record (extended) | The existing template test checked the RED execution record but did not check a separate `Gap proof` column. | Prior template from `fb364378^`: `node tests/run.js contract-templates --filter "early evidence keeps round state"` → exit 1 on “sprint-047 AC-2/AC-3: early evidence keeps round state, RED and defer dispositions, and final verification separate from the suite record” (1 match). Rewording resume prose with the columns intact passed. Runs: 2. |

## Suite run

- Command: `node tests/run.js`
- Scope: full
- Scope evidence: The impacted selection traces `.asd/runtime.js`, the shared `tests/lib.js` entry, SessionStart, workflow and template contracts, sync and migration consumers, and the changed AC tags. The safety valve widens the gate to all 15 areas because the shared runtime and its exported contracts load across the suite.
- Result: pass — exit 0, 347 passed, 0 failed, 0 skipped.
- Lint / build: pass / pass
- HEAD: 016263c2aae50e1b497481cfcb3aff8d19a76843
- Worktree: `C:/Users/Michieru/.codex/worktrees/047-verification/agentic-software-development`. The runner launched `suite-git-check` and the suite in the same environment with process-local `GIT_CONFIG_COUNT=1`, `GIT_CONFIG_KEY_0=core.longpaths` and `GIT_CONFIG_VALUE_0=true`. The Git preflight exited 0 at the SHA above. The verification checkout was clean before and after. The original checkout had the same HEAD and no staged, unstaged or untracked changes outside sprint bookkeeping when the result was transferred.

Earlier runs:

- Entry 1 in the original `D:` worktree: pre-strategy impacted run at `8dd27c18` exited 1 with 342/345. The full gate at `163c1ebb` exited 1 with 344/347, reproducing D-1 and D-2 and hitting Windows `EPERM` in the unchanged 9.0.0 migration's fixture replacement. The targeted D-1/D-2 verification at `ee82b9f7` passed 34/34.
- Entry 2 in the original `D:` worktree: full gate at `c0e31c21` exited 1 with 346/347 and a repeat of migration `EPERM`. An independent direct full run at `016263c2` exited 1 with 345/347 and hit the same replacement error in both migration cases. The native Windows replacement probe also reproduced access denial in that worktree.
- Entry 2 in the deep `C:` worktree at `016263c2`, with default Git settings: full gate exited 1 with 346/347. Git could not read the previous snapshot's long path. With the process-local long-path setting, the named `draft-snapshot and emit-manifest patch changed` selection then passed 1/1 before the full green gate.
- Line delta: tests +100/−22 (net 78); other +263/−144 (net 119)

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
