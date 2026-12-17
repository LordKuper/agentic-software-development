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
| 2 | | delta since entry 1 |

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| D-1, AC-1/AC-7: test-design References | Phase form and navigable cross-references drift. | Workflow-form contract in `contract-agents`; phase and cited-section contracts in `contract-workflows`. | keep | Existing contracts reject missing sections and broken workflow mirrors. |
| D-2, AC-6/AC-7: new context-ceiling keys | Some phase bundles lack enforceable ceilings. | Seeded keyset and lowered-ceiling contract in `runtime-timing`. | keep | The existing check verifies phase-key completeness and proves the ceiling refuses an oversized bundle. |
| Workflow release metadata updated with D-1 | The installed workflow can lag the canonical fix. | `update` installation and release metadata contracts; build check. | keep | Existing tests cover release-managed sources and generated copies. |

The explicit fix hunks in `ee82b9f7` and `0ebfbd60` are included with the evidence-revision delta because the previous Entry log was closed after those fixes landed. No new test or removal was needed. Workflow, context and installation metadata feed shared suite contracts; the safety-valve gate requires an unscoped run.

Pre-strategy verification: `node tests/run.js contract-agents contract-workflows runtime-timing update` at `b6fa7b0bda5c7e712384dd6e631a1e19cf7f0781` → exit 0, 96/96.

## Removed tests

| Test | Reason | In change scope |
|---|---|---|

## Added tests

| Test | Gap proof | Regression proof |
|---|---|---|

## Suite run

- Command: `node tests/run.js`
- Scope: full
- Scope evidence: The impacted selection traces `.asd/runtime.js`, the shared `tests/lib.js` entry, SessionStart, workflow and template contracts, sync and migration consumers, and the changed AC tags. The safety valve widens the gate to all 15 areas because the shared runtime and its exported contracts load across the suite.
- Result: fail — exit 1, 344 passed, 3 failed, 0 skipped. The form and context-ceiling failures are D-1 and D-2. The remaining failure was Windows `EPERM` while the unchanged 9.0.0 migration replaced a disposable config fixture. This test passed pre-strategy, failed twice on a filtered retry in the persistent-session environment and passed on a direct filtered retry at `ee82b9f7` (1/1). A fresh unscoped run is required for green evidence.
- Lint / build: pass / pass
- HEAD: 163c1ebbff4befc03c9e7d961806d76529dafeb6
- Child Git preflight: exit 0, checkout and HEAD matched in the runner's environment. Code, test and stub paths were clean before and after the gate.
- Pre-strategy: `node tests/run.js contract-agents contract-rules contract-templates contract-workflows hooks migrations runtime-html-assets runtime-review runtime-routing runtime-timing runtime-tools sync-cli sync-render update` at `8dd27c18` → exit 1, 342 passed and 3 failed. The stale test expectation was corrected in entry 1; the other two failures are D-1 and D-2.
- Targeted fix verification: `node tests/run.js contract-agents runtime-timing` at `ee82b9f7dc69f8e98f0e6526bd8bc660789ffa33` → exit 0, 34/34, including the failing cases for D-1 and D-2.
- Slowest tests: 1840 ms — sprint-023 AC-2 base-branch fast-forward and divergence; 1560 ms — sprint-019 AC-8 scoped commit; 1030 ms — sprint-043 AC-1–3 HTML asset promotion; 1027 ms — sprint-017 AC-8 draft review patch; 965 ms — sprint-014 AC-2 recover dispatch from trailer; 963 ms — sprint-033 AC-12/21 commit-check; 898 ms — sprint-038 AC-1/2 config-check; 895 ms — sprint-043 AC-4/6 HTML asset validation; 884 ms — sprint-020 AC-9 persist-review; 868 ms — sprint-023 AC-4 memory-check.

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
