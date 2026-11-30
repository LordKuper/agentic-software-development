---
responsibility:
  owns: sprint scope, goal, top-level acceptance criteria
  excludes: task breakdown, design decisions, code, audit findings
  delegates_to: plan.md (tasks), design/ docs (decisions), audit.md (audit)
---

# Sprint 043-shared-html-assets

## Goal
Allow HTML artifacts to share external resources, including common design tokens; identify other useful shared resources to reduce each artifact's size.

## Acceptance
- AC-1: New or updated sprint-wide HTML artifacts use a sprint-local snapshot of common styles and design tokens in the sprint mockups folder; the snapshot and its links remain valid after archival.
- AC-2: Persistent project HTML artifacts use exactly one shared project-wide set of common styles and design tokens; promotion binds artifacts to the live project set and preserves their rendering.
- AC-3: Shared resources cover document theme, typography, layout, components, responsive and print rules; DESIGN.md remains authoritative for product tokens, and projects without it retain a usable baseline.
- AC-4: Deterministic checks detect missing, duplicate, incorrect or unavailable shared stylesheets, forbidden inline styles and undeclared or unauthorized design tokens; diagnostics identify violations and affected files. Validate linked consumers on shared-resource changes and test both valid and deliberately invalid inputs.
- AC-5: Existing inline artifacts remain usable and migrate progressively when changed; documented migration and generated provider views remain consistent with framework compatibility policy.
- AC-6: Define and verify compatibility for local mockups, provider-owned canvas sources and externally hosted design artifacts without claiming static checks prove rendered appearance.
- AC-7: Validate that a newly seeded sprint state can accept verdict persistence before advancing, with regression coverage for the compact-state failure (041-routerai-external-review#A-3).
- AC-8: Revise the test suite to reduce full-suite cost while preserving executable update coverage, and record measured before/after results (041-routerai-external-review#P-1).
