---
responsibility:
  owns: approved decisions for this sprint
  excludes: cross-sprint decisions, state, review notes
  delegates_to: persistent docs, state.json, reviews
---

# Decisions Log

## 2026-12-07 — Workflow choice

- **Decision**: Use Lite, selected by the user.
- **Rationale**: The user chose the workflow for this sprint.
- **Affected docs**: state.json

## 2026-12-07 — Approach choice

- **Decision**: Use targeted typography composite support and focused UX guidance.
- **Rationale**: The user selected approach A after source-backed research.
- **Affected docs**: research.md, sprint.md

## 2026-12-07 — Intake choices pending scope acceptance

- **Decision**: User chose to include 043-shared-html-assets#P-1 and reject issue #155.
- **Rationale**: Explicit user disposition; issue #156 matches the requested token fix.
- **Affected docs**: sprint.md; eventual retro backlog and issue dispositions at scope acceptance.
- **HEAD verification**: The 043 retrospective reports 136 s versus 59 s median; its release suite separately passed 339/339 in 37.007 s. The potential 77 s saving is unverified and requires comparable measurement, not a promised target. The test suite remains under tests/.

## 2026-12-07 — Scope accepted

- **Decision**: The user accepted the whole scope, including 043-shared-html-assets#P-1 as AC-6, and rejected issue #155; issue #156 is included as AC-3.
- **Rationale**: Explicit scope and intake decisions.
- **Affected docs**: sprint.md, .asd/project/retro-backlog.md, GitHub issues #155 and #156.
- 2026-12-07 — Issue dispositions: #156 include AC-3; #155 reject and close as not planned; asd-retro and wontfix labels applied. No open PRs or due stubs.
- 2026-12-07 — Audit accepted adaptively: code, applicable docs, tests, criterion deliverability and stubs reviewed; no unresolved contradiction.
- 2026-12-07 — Audit scout aborted because its host exposed no file-reading tool; orchestrator completed the scan directly.
