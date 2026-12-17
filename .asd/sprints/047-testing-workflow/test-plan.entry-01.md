# Test plan — sprint 047-testing-workflow, entry 1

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
