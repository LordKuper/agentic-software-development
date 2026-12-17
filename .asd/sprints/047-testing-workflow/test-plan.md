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

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| Task 1, AC-1 and AC-6: plan handoff and revision freeze | A current sprint skips test design or an active sprint is rerouted into it; invalid state appears routable. | Runtime graph and CLI contracts in `runtime-routing`; installed hook integration in `hooks`. | keep | Fixtures cover Standard and Lite, absent and explicit revisions, the seed template, CLI refusal and archived recovery. Sprint 047 resolves as legacy Lite with plan → impl. |
| Tasks 1–2, AC-3 and AC-6: rollback and fix routes | A rollback keeps stale review state or a fix can no longer return through impl-test. | Graph rollback and fix-edge tests in `runtime-routing`; phase return contract in `contract-workflows`. | keep | A direct graph check owns each edge, and the per-phase return check compares the union of both revisions with what each workflow may emit. |
| Task 2, AC-1–3: early evidence, accepted oracle and verified handoff | Pending work cannot resume at the same baseline; a RED result, deferral or final verification is lost or credited to a gate. | Template contract in `contract-templates`; source trace through test-design steps 2–6, impl mode selection, impl-test early verification and impl-review oracle verification. | keep | Template tests pin the handoff fields; the source trace checks ownership and use of those fields through the interpreted workflows. The legacy route did not enter test-design. |
| Task 3, AC-3–4: proportional testing and changed assertions | Test doubles, snapshots or broad setup can hide changes to accepted behavior. | Source trace through `code-style.md` §17, reviewer rules and `asd-phase-impl-test.md`; existing test contracts for runnable checks and grants. | none | The change is guidance for evaluating behavior, assertions and controlled I/O. There is no separate runtime implementation of those judgments to test. |
| Task 4, AC-5: bounded cleanup graph pilot | Consolidation drops proof of cleanup's position or sole next phase. | Consolidated per-workflow phase graph contract, with two independently seeded graph mutations. | keep | Each branch failed independently in Task 4. The surviving graph test covers both, so a separate test would duplicate it. |
| Tasks 2–3, AC-7: model-neutral delivery and mirrors | A phase goes missing from one provider or a released source, despite working in the local graph. | `contract-agents`, `contract-rules`, `contract-templates`, `contract-workflows`, `sync-cli`, `sync-render`, `update`; build check. | keep | Shared selections exercise generated views, grants, the README chain and phase discovery, and consumer installation paths. No model-specific behavioral claim was added. |

The removed routing-helper identifiers and 98 substantive deleted source lines were searched across the repository, including agent memory. The helper hits were archived history. Current textual overlaps were retained plan setup language, the legacy routing diagram, and expanded review and commit rules. No agent-memory hit, temporary-test removal or impl-test stub handoff was found.

## Removed tests

| Test | Reason | In change scope |
|---|---|---|
| `tests/contract-workflows.test.js`: cleanup sits directly before retro in every workflow definition and routes only to retro | redundant: survivor `tests/contract-workflows.test.js`: workflow phase graph, cleanup edges, documentation and dispatch targets agree, branches validating the final chain positions and cleanup's sole next target in each graph | yes (Task 4, AC-5) |

## Added tests

Task 4 authored the following tests in `38e92574`. Entry 1 treats them as existing coverage. Each mutation ran in isolation.

| Test | Gap proof | Regression proof |
|---|---|---|
| `tests/runtime-routing.test.js`: active and scope-update-seeded workflow revisions keep their plan handoff | Search `workflow_revision` and `resolveWorkflow` in pre-Task-4 tests: no seeded or legacy runtime route assertions. | Changed seed to revision 1; directed the legacy plan to impl-test in a separate mutation. Each `node tests/run.js runtime-routing --filter "active and scope-update-seeded workflow revisions"` → exit 1, the named test (1 match); runs: 2. |
| `tests/runtime-routing.test.js`: rollback resets test-design only on revision 2 and preserves both fix loops | Search `rollback_reset` and the fix edges in pre-Task-4 test bodies: no effective-revision rollback or fix-edge owner. | Removed the new reset, test-fix edge and review-fix edge separately. Each `node tests/run.js runtime-routing --filter "rollback resets test-design only"` → exit 1, the named test (1 match); runs: 3. |
| `tests/runtime-routing.test.js`: workflow-route CLI refuses an unknown revision without rewriting the active state | Search `workflow-route` and `workflow_revision` in pre-Task-4 tests: no CLI rejection case for revisions. | Allowed revision 3. `node tests/run.js runtime-routing --filter "workflow-route CLI refuses an unknown revision"` → exit 1, the named test (1 match); runs: 1. |
| `tests/hooks.test.js`: SessionStart recovers an archived test-design entry only on revision 2 | Search archived recovery cases in pre-Task-4 `hooks.test.js`: no archived state with a phase specific to one revision. | Ignored test-design phase membership when recovering an archive. `node tests/run.js hooks --filter "recovers an archived test-design entry"` → exit 1, the named test (1 match); runs: 1. |
| `tests/contract-templates.test.js`: early evidence keeps round state, RED and defer dispositions, and final verification separate from the suite record | Search `Early test evidence`, `Test-design round` and `Implemented verification` in pre-Task-4 tests: no evidence-template contract. | Independently removed pending state, the baseline field, defer disposition, RED exit evidence and the implemented-verification column. Each `node tests/run.js contract-templates --filter "early evidence keeps round state"` → exit 1, the named test (1 match). Rewording resume guidance with fields intact → exit 0 (1 match); runs: 6. |

The existing SessionStart successor test gained frozen revision coverage. Forcing revision 2 in the hook made `node tests/run.js hooks --filter "SessionStart shows the frozen revision successor"` exit 1 on that test (1 match).

Entry 1 updated the existing `tests/runtime-timing.test.js` context-grant contract for the orchestrator's recovery input, as accepted in Task 2 and specified in `asd-phase-test-design.md` step 3. Removing the test-design grant in isolation made `node tests/run.js runtime-timing --filter "split recovery and plan grants"` exit 1 on “sprint-040 AC-5, sprint-047 AC-6: split recovery and plan grants reach only their consuming phases” (1 match), with the assertion “Creator dispatch recovery”.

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
