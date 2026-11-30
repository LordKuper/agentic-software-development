---
responsibility:
  owns: per-sprint log of workflow friction — a rule, phase, gate, agent, skill, template or provider tool that malfunctioned or could not be followed
  excludes: code defects (test-plan.md D-N), artifact-quality findings and verdicts (reviews/), human operational actions (manual-steps.md MS-N), decisions taken (decisions-log.md)
  delegates_to: test-plan.md (defects), reviews/ (verdicts), manual-steps.md (manual actions), decisions-log.md (decisions), retrospective.html (analysis and recommendations)
---

# Friction log — sprint 043-shared-html-assets

## Summary

| ID | Phase | Problem | Refs |
|---|---|---|---|
| F-1 | impl-review | External reviewer unavailable due to account hold | reviews/impl/wave-1/iter-01/external.md |

## F-1 — External review unavailable

- **Phase**: impl-review
- **Surface**: provider tool — Claude CLI
- **What happened**: A locally ready external route reported command interruption then explicit account hold on retry.
- **Impact**: External review was skipped; the full 25-file scope is recorded as unreviewed for carryover.
- **Refs**: reviews/impl/wave-1/iter-01/external.md
