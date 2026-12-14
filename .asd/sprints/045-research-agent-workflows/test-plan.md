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
| 3 | 36e83d30 | delta since entry 2 |

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| AC-4 and AC-5, review finding 1, rendered contrast order | The old token is measured before the new binding takes effect | Inspect design-system §10 and its consumers. Run the existing rules, templates, workflows, runtime context, sync and update areas. | none | Step 6 binds affected consumers to the changed token and step 7 verifies accessibility and measures rendered foreground/background pairs with that token applied. Searches for `design-system.md`, `Process for Add or Edit`, `Verify contrast and accessibility` and `Update consumer components` in tests, CI, runtime, skills and workflows found no parser for the changed prose. The existing named areas cover the context and hash ledger of the managed rule. No runner or test code changed. |
| AC-1, wave 1 iteration 2 finding 1, interrupted scope recovery | A resumed write omits the accepted approach or overwrites saved research | One fresh default-role Codex agent applied the rules at `c23e4e45` to a disposable pair of sprint files and read back the recovered `research.md` before drafting acceptance criteria. | none | The actual fixture write restored the logged requirements to persist density per user, default to normal, and preserve accessibility. It added `Chosen: A`, matching the logged decision and the existing approach. Read-back confirmed the original requirements, finding F, approaches A and B, and recommendation A were preserved. One agent was sampled and the exact inherited model ID was unavailable. The live sprint files were outside this check. |

Pre-strategy run on `5f4a4414`: `node tests/run.js contract-rules contract-templates contract-workflows runtime-timing sync-cli sync-render update` passed 182/182 with no skips (exit 0). Lint and sync build passed. The managed design-system rule and release manifest changed after the prior suite gate. This entry requires a fresh suite gate.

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

- Command: `node tests/run.js contract-rules contract-templates contract-workflows runtime-timing sync-cli sync-render update`
- Scope: impacted
- Scope evidence: traced the changed design-system rule and release manifest through canonical rule/template/workflow contracts, runtime context, sync rendering and update tests. No test or executable production code changed. This fresh run covers the changed rule's contracts and managed-hash consumers.
- Result: pass — fresh impacted suite gate run, 182 passed, 0 failed, 0 skipped, exit 0.
- Lint / build: pass — `git diff --cached --check` and `node .asd/sync.js --check`.
- HEAD: 35f6b5bf802c755df6907884ba1a2ad353f982f8
- Line delta: tests +0/−0 (net 0); other +42/−32 (net 10)

## Defects

| ID | Entry | Location | Symptom | Failing test | Status | Fix commit |
|---|---|---|---|---|---|---|
| D-1 | 1 | .asd/agents/asd-scout.md | AssertionError [ERR_ASSERTION]: .asd/agents/asd-scout.md: Tools holds only run, deny, write, write_self_hosting, web (got read,deny) | sprint-026 AC-12 (D2/D3): each agent json section carries its keys, the Signals tokens are the protocol's, and the base description fits the 300-char cap | fixed | bae4bb9e |
