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
| 2 | c8d97deb | delta since entry 1 |

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| D-1, AC-5 and AC-6, scout tool declaration | Role loader rejects the tool key, or the repaired role cannot scan | Existing tool-key contract and fresh scout dispatch | none | The existing role contract failed on the unsupported key and passed after the repair. The live check below exercises the fallback. No new test is justified. |
| AC-1, review finding 2, scope refinement and re-entry | Resume repeats research or an accepted decision, or skips the required choice | Two fresh Codex default-role subagents independently applied scope step 2 and lifecycle staged solution design at `c23e4e45` to complete saved Requirements, Findings and Approaches without `Chosen`. | none | With approach A already accepted in the log for the same evidence, the agent skipped stages (a) and (b), called for the state check, and proposed restoring the logged refined requirements and `Chosen: A` in `research.md` before drafting acceptance criteria, without asking again. With no logged choice and two viable approaches, the agent skipped stages (a) and (b), asked for the mandatory approach choice without another requirements interview, and placed the log and `Chosen` writes before drafting acceptance criteria. One simulation per case. The agents described the writes, and the workspace was untouched. The exact inherited model ID was unavailable. The scenarios check behavior under prose guidance, so no deterministic test was added. |

## Behavioral pilot

AC-2. The orchestrator ran four fresh default-role Codex subagents with the same inherited model. The exact model identifier was unavailable. Each brief was sampled once per revision from excerpts of the original scope rules at `94e31d7` and revised rules at `c23e4e45`. The task was to choose the next scope action without executing it.

| Brief | Original rules | Revised rules |
|---|---|---|
| Complete brief with requirements already supplied | Asked for confirmation of supplied requirements. | Proceeded to research without a question and preserved the later approach and scope decisions. |
| Ambiguous brief with unresolved persistence and default behavior | Asked about persistence, default behavior, application scope and a broad catch-all. | Asked about persistence and default behavior and preserved the later approach and scope decisions. |

These are individual observations from excerpted instructions. They support the expected next action in these two cases. They cannot establish repeatability across agents or execution through every stage of a real sprint.

## Scout verification

AC-6. The baseline [audit dispatch](audit.md) reported no permitted reader and left the assigned scan incomplete. In the revised run, the orchestrator assigned only `.asd/rules/ux-principles.md` to a fresh Codex scout and let the loaded role supply the permission. The scout ran `nl -ba .asd/rules/ux-principles.md`, returned citations for lines 11 and 27, and made no writes. The observed read succeeded through the existing local command tool. Restrictions on the scout's commands are role policy under the parent sandbox and permissions.

## Removed tests

| Test | Reason | In change scope |
|---|---|---|

## Added tests

| Test | Gap proof | Regression proof |
|---|---|---|

## Suite run

- Command: `node tests/run.js contract-agents contract-rules contract-templates contract-workflows runtime-timing sync-cli sync-render update`
- Scope: impacted
- Scope evidence: traced the changed scout definition and manifest hashes through role schema, workflow grants, context, sync rendering and update tests. No shared runner or runtime changed. Reused the entry 1 command to exercise the repaired contract and its consumers.
- Result: pass — fresh suite gate run, 191 passed, 0 failed, 0 skipped, exit 0.
- Lint / build: pass — `git diff --cached --check` and `node .asd/sync.js --check`.
- HEAD: e7f92306e67fd455e36561ac00652193c90342e3
- Line delta: tests +0/−0 (net 0); other +41/−31 (net 10)

## Defects

| ID | Entry | Location | Symptom | Failing test | Status | Fix commit |
|---|---|---|---|---|---|---|
| D-1 | 1 | .asd/agents/asd-scout.md | AssertionError [ERR_ASSERTION]: .asd/agents/asd-scout.md: Tools holds only run, deny, write, write_self_hosting, web (got read,deny) | sprint-026 AC-12 (D2/D3): each agent json section carries its keys, the Signals tokens are the protocol's, and the base description fits the 300-char cap | fixed | bae4bb9e |
