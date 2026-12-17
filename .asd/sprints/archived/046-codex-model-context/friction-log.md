---
responsibility:
  owns: workflow friction observed during sprint 046
  excludes: code defects, review findings, manual steps and decisions
  delegates_to: test-plan.md, reviews/, decisions-log.md and retrospective.html
---

# Friction log — sprint 046-codex-model-context

## Summary

| ID | Phase | Problem | Refs |
|---|---|---|---|
| F-1 | impl | Content consultation started after draft implementation | decisions-log.md, implementation pause and later delegation |
| F-2 | impl-review | Initial review manifest omitted the framework-mode flag | reviews/impl/wave-1/iter-01/combined.manifest.json |
| F-3 | impl-test | Windows interrupted an otherwise unchanged suite invocation | test-plan.md, Suite run |

## F-1 — Content consultation started after draft implementation

- **Phase**: impl
- **Surface**: gate — handoff from approved scope to instruction editing
- **What happened**: General scope acceptance led directly to several draft editing tasks. The user asked for advisor dispositions before editing and challenged the order.
- **Impact**: Three dispatches stopped. The advisor dispositions were prepared and the implementation resumed in a different order.
- **Refs**: decisions-log.md, implementation pause and later delegation

## F-2 — Initial review manifest omitted the framework-mode flag

- **Phase**: impl-review
- **Surface**: phase — implementation review manifest emission
- **What happened**: The repository was in self-hosting mode but the initial command omitted `--self-hosting`. The reviewer caught the manifest's inconsistent applicability.
- **Impact**: A replacement manifest was needed for the same base, head and file set.
- **Refs**: reviews/impl/wave-1/iter-01/combined.manifest.json

## F-3 — Windows interrupted an otherwise unchanged suite invocation

- **Phase**: impl-test
- **Surface**: provider tool — Windows filesystem during the 9.0.0 migration fixture
- **What happened**: The operating system rejected replacing the fixture's config from a temporary file. The same command, revision and process settings passed on retry. The record establishes the filesystem error and does not identify a locking process.
- **Impact**: One additional unfiltered run. The persistent session retained separate evidence for both outcomes.
- **Refs**: test-plan.md, Suite run
