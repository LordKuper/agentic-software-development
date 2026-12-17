---
responsibility:
  owns: sprint scope, goal, top-level acceptance criteria
  excludes: task breakdown, design decisions, code, audit findings
  delegates_to: plan.md (tasks), design/ docs (decisions), audit.md (audit)
---

# Sprint 046-codex-model-context

## Goal

Assign Terra to the Codex `asd-dev-mechanical` variant and remove automatic quota retries that switch Codex models. Audit every current source of rules and instructions across `.asd/` and decide what to keep, shorten or remove in each substantive block. Substantially shorten `.asd/rules/providers.md` and the documentation supplied to Sol, Astra and the corresponding Claude Code roles. Keep concise task descriptions, mandatory constraints and input/output contracts. Leave task execution choices to the agents.

Make long test runs resilient to command timeouts and measure full-suite cost under comparable conditions.

## Acceptance

- AC-1: The Codex `asd-dev-mechanical` definition resolves `terra` to `gpt-6.1-terra` at `high`. The Claude Code mechanical assignment and other primary model assignments stay as configured.
- AC-2: Canonical instructions and existing role/phase context grants for Dev, Tester, Researcher, Advisor and internal reviewers retained for Sol/Astra and their Claude Code counterparts carry role objectives, applicable permissions and workflow constraints, required checks and exact input/output contracts. Remove repeated or irrelevant instructions and discretionary task procedures. Apply the same rule to the actual wrapped reviewer prompt where it supplies those models.
- AC-3: Record before/after UTF-8 bytes for the affected rendered instructions and actual role/phase bundles. Demonstrate smaller Dev implementation, Tester implementation-test and internal implementation-review contexts. Justify any targeted input already as short as its contract permits. Verify all required role/phase references resolve in both provider views.
- AC-4: Verify the generated Terra definition and retained dispatch/return contracts with the framework checks and targeted coverage. Confirm generated views match the canonical sources and the full suite passes.
- AC-5: A Codex delegation rejected for quota follows the existing failure path without switching models. Remove Codex `-quota` definitions through generated-view ownership and update the dispatch rules, README and tests. Preserve Claude Code retries and the separate external review subprocess's failure and retry-after handling.
- AC-6: The audit inventories all files under `.asd/` that carry current rules or instructions, including `rules/`, `agents/`, `workflows/`, `skills/`, instruction-bearing `templates/` and `project/` files, and normative text embedded elsewhere. Include instructions outside role bundles. For each distinct rule, instruction, example or contract, record its source and a keep/shorten/remove decision with a brief reason. Decide separately on mandatory requirements and discretionary advice in mixed blocks. List all audited files, including those requiring no edits, and trace the implemented changes back to the decisions. Record owner-controlled recommendations that require separate authorization.
- AC-7: Keep content that defines a task, permission, mandatory constraint, gate, acceptance check, compatibility requirement or input/output contract. Shorten useful content to its essential instruction or canonical reference. Remove duplicated and obsolete text and discretionary procedures that agents can derive. Apply this review across all of `.asd/rules/providers.md`; retain the essential provider differences, mappings and contracts and report the before/after prose bytes separately from the machine-readable context grant block. Verify selectors, heading references and both provider views.
- AC-8 (retro `045-research-agent-workflows#A-4`): Run long test commands in a persistent session that retains complete output and the process exit code. Record the essential requirement at its canonical instruction point. Verify that a run can outlast the initial wait and that its final log and status can be recovered without starting it again.
- AC-9 (retro `045-research-agent-workflows#P-1`): Measure full-suite runtime on comparable runs, with runner setup reported separately from suite execution. Record the baseline, major bottlenecks and a justified decision for each candidate optimization. Apply changes supported by the measurements and verify that the full suite passes with meaningful coverage preserved.

## Out of scope

- New model-specific context routing, changes to review or workflow gates, and rewrites of historical sprint artifacts. Generated copies are checked against canonical sources. Temporary outputs and files containing only runtime data are outside the prose audit.
