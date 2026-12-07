---
responsibility:
  owns: sprint scope, goal, top-level acceptance criteria
  excludes: task breakdown, design decisions, code, audit findings
  delegates_to: plan.md, audit.md
---

# Sprint 044-ui-guidance-tokens

## Goal
Analyze the LLM UI Smells article and incorporate guidance relevant to ASD. Fix reported composite typography token failures in HTML artifacts.

## Acceptance
- AC-1: Research-backed UX principles address purposeful visual treatments, accurate useful status, and direct user-oriented copy; rules retain contextual judgment and existing design-system authority.
- AC-2: Applicable existing reviewer guidance evaluates those principles against concrete user impact without treating aesthetic preference alone as a defect.
- AC-3: Supported component references to composite typography styles, including styles inside organizational groups and supplied optional typography properties, produce usable per-property aliases in project and sprint HTML assets and token previews (issue #156).
- AC-4: Project and sprint prepare, bind and check flows validate composite references; missing or wrong-kind targets fail clearly without publishing partial assets. Existing scalar references, missing-reference, cycle and collision validation remain covered.
- AC-5: Relevant documentation, generated views and regression tests remain consistent with the accepted behavior and compatibility policy.
- AC-6: Measure remaining full-suite costs under comparable conditions, revise justified bottlenecks while preserving executable update coverage, and record before/after results or evidence that no safe improvement is justified (043-shared-html-assets#P-1).

## Out of scope
- General-purpose resolution of arbitrary composite token types and interpolation inside longer scalar values, absent further evidence.
