---
responsibility:
  owns: decisions for this sprint
  excludes: durable decisions, state, review notes
  delegates_to: docs/ (durable decisions), state.json (state), reviews/ (verdicts)
---

# Decisions Log

## Entries

<!-- entries appended below this line -->
- 2026-12-15 — Workflow choice: user selected `lite`.
- 2026-12-15 — Approach choice: user selected shorter canonical instructions and narrower existing role and phase context grants (option 1).
- 2026-12-15 — Scope draft: AC-1 through AC-4 each have 0 review iterations naming the criterion (lower bound) and 0 fix rounds. No open issues, open PRs or due stubs at intake. For 045#A-4, F-4 and the current provider and tester policies show that the long-suite timeout recovery is operational guidance work. For 045#P-1, the retrospective records 187 s and 158 s runs with setup overhead and a 67 s historical baseline; the current code-style rules do not supply a controlled baseline. Both proposals are separate from the model and context change.
- 2026-12-15 — Scope draft revised at user direction: remove Codex model-switching quota retries and substantially shorten providers.md. AC-1 and AC-4 revised; AC-5 and AC-6 added. Each affected criterion has 0 review iterations naming it (lower bound) and 0 fix rounds.
- 2026-12-15 — Scope draft clarified at user direction: audit every file in `.asd/rules/` and decide keep/shorten/remove by substantive block. AC-6 and AC-7 require a decision record and preserve essential requirements while removing discretionary procedure. Before/after size is supporting evidence, without a fixed percentage. Each affected criterion has 0 review iterations naming it (lower bound) and 0 fix rounds.
- 2026-12-15 — Scope draft clarified at user direction: AC-6 covers current normative and instructional content anywhere under `.asd/`, including embedded instructions and material outside role bundles. AC-6 has 0 review iterations naming it (lower bound) and 0 fix rounds.
- 2026-12-15 — User selected include for both retro items: `045-research-agent-workflows#A-4` → AC-8 and `045-research-agent-workflows#P-1` → AC-9. Both criteria have 0 review iterations naming them (lower bound) and 0 fix rounds. Record the dispositions in the retro backlog on scope acceptance.
- 2026-12-15 — Scope accepted: the user explicitly approved AC-1 through AC-9. Recorded both retro inclusions in the backlog. Audit stays enabled because the changes affect model routing, instructions and workflow contracts.
- 2026-12-15 — Audit accepted adaptively against the approved scope: audit.md lists instruction owners and dispositions across ASD; live Terra and persistent process probes passed; current context check is green and contract tests cover named selectors, roster and parser surfaces. The first full run passed 342/342. The scouts supplied partial summaries; completed the source inventory inline. Advance to plan.
- 2026-12-15 — plan.md accepted adaptively: AC-1 through AC-9 map to bounded Tasks, model change and retirement are explicitly authorized, and the configured build and context check passed. The plan preserves gates, host write ownership and external subprocess recovery. Both preliminary full-suite runs passed 342/342. Advance to implementation.
- 2026-12-15 — route Task 1: standard, dispatch HEAD 003a26b0202ae6e85ba8383166da8414112af4c7; risk change: dispatch failure handling
- 2026-12-15 — Caller sweep identified timing and context lookups of the retired Codex quota suffix/helper in runtime.js. Assigned their removal to Task 1 and any test adaptation to Task 2. Scope unchanged; explicit historical timing attrs still read normally.
- 2026-12-15 — Task 1 complete at 2ae1a7de and ca2b3f79. The owned 12 quota definitions were removed by unforced sync. The regenerated definition and refreshed host catalog report Terra / high. Sync, lint and context checks passed.
- 2026-12-15 — route Task 2: standard, dispatch HEAD ca2b3f79; risk none via focused sync, runtime timing and framework contract tests
- 2026-12-15 — Split the source-text work into non-overlapping provider rules, remaining rules, agent bodies, workflow/skills and templates Tasks for waves 3–4. This is a scheduling change within the approved criteria; shared heading names stay stable and Wave 4 uses the Wave 3 grants.
- 2026-12-15 — Task 2 complete at 821da81b: 145/145 impacted, including the external quota-cache tests. Verified both red proofs against 003a26b0 with the same assertions, one matched case and exit 1 each (quota roster and Terra model respectively), then green on current source. A transient symlink-fixture rename EPERM did not recur in the final impacted run.
