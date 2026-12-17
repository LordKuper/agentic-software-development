---
responsibility:
  owns: sprint scope, goal, top-level acceptance criteria
  excludes: task breakdown, design decisions, code, audit findings
  delegates_to: plan.md (tasks), audit.md (audit)
---

# Sprint 047-testing-workflow

## Goal

Adapt ASD's workflow and verification rules to the supplied testing policy and model-neutral evidence, adding a dedicated phase before implementation while preserving proportional testing and meaningful existing protection.

## Acceptance

- AC-1: Standard and Lite include a dedicated test-design phase before implementation with defined inputs, ownership, outputs, no-op cases and transitions; existing phases have explicit compatible handoffs.
- AC-2: Before coding, material risks are mapped to independently sourced expected behavior and proportionate checks; selective fail-first evidence identifies the baseline, test and actual reason for failure, and supports cases where a meaningful early test is impractical.
- AC-3: Implementation, impl-test and review reuse early evidence, verify final behavior and prevent unjustified weakening of tests, while retaining impacted and full-suite gates.
- AC-4: Testing guidance favors observable behavior, realistic controlled interactions and justified doubles, allows deterministic integration I/O, and handles assertions, snapshots and oracle changes against accepted contracts.
- AC-5: Suite revision identifies redundant, brittle or costly tests and preserves distinct material coverage, with an authorized bounded pilot and evidence for removals or replacements.
- AC-6: Phase routing, recovery, rollback, timing, grants and already-active sprint compatibility are coherent, including the self-hosted sprint implementing the change; no retroactive RED evidence is fabricated.
- AC-7: Behavior is model-neutral and supports current and future models without unsupported model-specific claims. Relevant canonical sources, generated views, documentation, release metadata and meaningful contract and integration checks remain consistent.

## Out of scope

- Universal mandatory TDD, coverage percentage targets, or blanket removal of mocks.
- Unbounded repository-wide test deletion or model benchmark claims without evidence.
