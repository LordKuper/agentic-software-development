---
responsibility:
  owns: staged-design research for sprint scope
  excludes: acceptance criteria, technical design, plan, code
  delegates_to: sprint.md, plan.md, decisions-log.md
---

# Research

## Requirements

- Raw scope: Research useful ideas for ASD from https://github.com/obra/superpowers, https://x.com/isaacdsign/status/2129490920429044005 and https://x.com/isaacdsign/status/2130374365435060500, with a separate researcher for each; implement the findings.
- Problem: Identify useful, evidence-backed improvements to ASD from the three sources.
- Actors: ASD maintainers and users of its agent workflows.
- Functional requirements: Independently investigate each source, compare findings to current ASD, propose and implement worthwhile applicable improvements.
- Constraints: Preserve existing ASD contracts and self-hosting rules; cite evidence and distinguish unavailable content from verified findings.
- Success criteria: Each source is assessed, actionable findings are selected, implemented and validated.

## Findings

- Superpowers reuses supplied requirements and asks when an answer changes the design. Its maintainers report fewer motive questions in their own 35-scenario evaluation, not an ASD result. ASD scope currently prescribes initial and refinement interviews even when the brief already answers the questions. Its separate workflow, approach and scope decisions remain explicit. Sources: [brainstorming v7.1.0](https://github.com/obra/superpowers/blob/v7.1.0/skills/brainstorming/SKILL.md), [release](https://github.com/obra/superpowers/releases/tag/v7.1.0), `.asd/workflows/asd-phase-scope.md` step 2 and `.asd/rules/sprint-lifecycle.md` Staged solution design.
- Superpowers evaluates instruction changes through fresh-agent behavior in comparable scenarios. A small, bounded pilot can check a complete brief and a genuinely ambiguous brief without adding a universal gate or treating a single observation as proof. Source: [testing skills](https://github.com/obra/superpowers/blob/v7.1.0/skills/writing-skills/references/testing-skills-with-subagents.md); ASD test policy: `.asd/rules/code-style.md` §17.
- The first X link is Isaac's *Typography for Beginners*. Direct X access was unavailable; an independently published translation links the exact post, and the English mirror identifies the author and article. ASD already owns typography tokens and applies UX principles in UI review; script-appropriate prose measure, line spacing and realistic wrapping merit explicit contextual guidance. Numeric article defaults are heuristics, not universal accessibility thresholds. Sources: [English mirror](https://nitter.gq/isaacdsign/article/2129490920429044005), [translation](https://digest.hustwj.com/articles/%E7%BB%99%E5%88%9D%E5%AD%A6%E8%80%85%E7%9A%84%E5%AD%97%E4%BD%93%E6%8E%92%E7%89%88%E6%8C%87%E5%8D%97%EF%BC%9A%E6%AF%8F%E4%BD%8D%E8%AE%BE%E8%AE%A1%E5%B8%88%E9%83%BD%E8%AF%A5%E6%87%82%E7%9A%84%2025%20%E4%B8%AA%E6%A0%B8%E5%BF%83%E6%9C%AF%E8%AF%AD), [WCAG text spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing), `.asd/rules/ux-principles.md`, `.asd/rules/design-system.md`.
- The second X link is Isaac's *Color for Designers*, likewise corroborated by a translation linked to the exact post and an English mirror. ASD already specifies semantic roles, states and accessibility; checking actual rendered pairings in affected contexts and whether key meaning survives without hue are useful additions. Grayscale is a diagnostic, not a substitute for measured contrast. Sources: [English mirror](https://nitter.gq/isaacdsign/article/2130374365435060500), [translation](https://digest.hustwj.com/articles/%E5%86%99%E7%BB%99%E8%AE%BE%E8%AE%A1%E5%B8%88%E7%9A%84%E8%89%B2%E5%BD%A9%E6%8C%87%E5%8D%97), [WCAG use of color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html), `.asd/rules/design-system.md` §§2, 7, 9–10.
- ASD already has task dispatches and manifest-pinned independent review; a universal review per task would add cost without a demonstrated ASD need. `.asd/workflows/asd-phase-impl.md`, `.asd/rules/review-policy.md`.

## Approaches

- **Targeted integration**: Address the scope-interview gap with a bounded behavioral pilot; add concise contextual typography and color guidance in existing rule homes. Reuse existing review and accessibility authority. Pros: addresses concrete gaps across all three sources with limited process cost. Cons: prose effects need contextual evaluation; pilot results are not statistically conclusive.
- **Broader integration**: Add reusable evaluation infrastructure and expand visual templates or previews alongside the guidance. Pros: more durable demonstrations and automation opportunities. Cons: wider implementation and maintenance cost without established need.
- **Research and selective documentation**: Record findings and references with minimal changes. Pros: lowest cost and little disruption. Cons: leaves identified workflow and authoring gaps largely unaddressed.
- Recommended: Targeted integration — proportionate to the verified gaps and compatible with existing ASD review and accessibility rules.
- Chosen: Targeted integration — the user selected option 1, including a bounded two-scenario behavioral pilot.
