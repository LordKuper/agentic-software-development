---
responsibility:
  owns: test approach for sprint change scope, removal reasons, no-test decisions, suite run result, code defects found by tests, manual-verification spec
  excludes: task breakdown, requirements, review verdicts, code, change surface
  delegates_to: plan.md (tasks), persistent docs (requirements), reviews/impl/wave-<K>/iter-NN/combined.md (verdict)
---

# Test plan — sprint 045-research-agent-workflows

## Entry log

| Entry | HEAD analysed | Scope |
|---|---|---|
| 1 | 6606dbb8 | full change surface |

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| AC-1 and AC-2, scope questions and gates | Agent asks for known requirements or skips a hard decision | Paired behavioral pilot and existing workflow contracts | keep | Compare the same complete and ambiguous briefs in fresh contexts on the same host and model. Swap only the original and revised scope instructions. Check for material questions, hard decisions and re-entry evidence. Observe any inconclusive results. Static string checks cannot validate agent behavior. |
| AC-3 and AC-4, rendering and design guidance | Guidance introduces universal values or conflates diagnosis and contrast requirements | Source and consumer inspection | none | The change is guidance for evaluating real interfaces. It changes no rendered artifact, token values, thresholds or machine-parsed fields. |
| AC-5, role and workflow consistency | Unsupported role contract field, missing generated view or stale release ledger | Agent, rules, templates, workflows, runtime context, sync and update contracts | keep | Existing contracts load canonical files and check agent tool keys, bundle reachability and deterministic generation. |
| AC-6, Codex scout access | No usable read route, unauthorized write or a false completion | Existing role contract and live scout comparison | keep | Record the original failed scan from audit.md and inspect the revised role in a fresh Codex dispatch. Ask for actual line citations and the route used, and inspect its invocation for read-only access. The agent role is policy-bound by the parent session. Live dispatch requires orchestration outside the tester's tool grant. |

## Behavioral pilot

AC-2. The orchestrator ran four fresh default-role Codex subagents with the same inherited model. The exact model identifier was unavailable. Each brief was sampled once per revision from excerpts of the original scope rules at `94e31d7` and revised rules at `c23e4e45`. The task was to choose the next scope action without executing it.

| Brief | Original rules | Revised rules |
|---|---|---|
| Complete brief with requirements already supplied | Asked for confirmation of supplied requirements. | Proceeded to research without a question and preserved the later approach and scope decisions. |
| Ambiguous brief with unresolved persistence and default behavior | Asked about persistence, default behavior, application scope and a broad catch-all. | Asked about persistence and default behavior and preserved the later approach and scope decisions. |

These are individual observations from excerpted instructions. They support the expected next action in these two cases. They cannot establish repeatability across agents or execution through every stage of a real sprint.

## Removed tests

| Test | Reason | In change scope |
|---|---|---|

## Added tests

| Test | Gap proof | Regression proof |
|---|---|---|

No tests qualify for addition. The existing agent contract detected the role schema regression, and the behavioral pilot and live scout check cover the prose behavior.

## Suite run

- Command: `node tests/run.js contract-agents contract-rules contract-templates contract-workflows runtime-timing sync-cli sync-render update`
- Scope: impacted
- Scope evidence: searched the suite for changed canonical paths, role and contract terms, and affected AC references. The behavior changes are confined to instructions and mirrors; runtime, runner and shared executable setup are untouched. Selected the existing canonical format, cross-file contract, context, rendering and update checks.
- Result: fail — pre-strategy run, 190 passed, 1 failed, 0 skipped, exit 1. `contract-agents` reports the invalid `read` key in the scout's Tools JSON.
- Lint / build: pass
- HEAD: c23e4e45d60c39e0cad09994605cc4df6b731856

## Defects

| ID | Entry | Location | Symptom | Failing test | Status | Fix commit |
|---|---|---|---|---|---|---|
| D-1 | 1 | .asd/agents/asd-scout.md | AssertionError [ERR_ASSERTION]: .asd/agents/asd-scout.md: Tools holds only run, deny, write, write_self_hosting, web (got read,deny) | sprint-026 AC-12 (D2/D3): each agent json section carries its keys, the Signals tokens are the protocol's, and the base description fits the 300-char cap | fixed | bae4bb9e |
