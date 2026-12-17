---
responsibility:
  owns: workflow friction observed during sprint 047
  excludes: code defects, review findings, manual steps and decisions
  delegates_to: test-plan.md (test evidence), retrospective.html (analysis)
---

# Friction log — sprint 047-testing-workflow

## Summary

| ID | Phase | Problem | Refs |
|---|---|---|---|
| F-1 | impl-test | Windows denied replacement of a disposable migration fixture in the original workspace | test-plan.md |
| F-2 | impl-test | Deep verification worktree exceeded Git's default Windows path limit | test-plan.md |

## F-1 — Windows denied replacement of a disposable migration fixture

- **Phase**: impl-test
- **Surface**: provider tool — Windows filesystem replacement in the original workspace
- **What happened**: Native replacement intermittently returned access denied in the workspace; the issuing process or filter remains unknown.
- **Impact**: Failed full and filtered runs required investigation and a clean alternate checkout for full verification.
- **Refs**: test-plan.md

## F-2 — Deep verification worktree exceeded Git's path limit

- **Phase**: impl-test
- **Surface**: provider tool — Git for Windows in the verification checkout
- **What happened**: A long fixture path caused Git to omit a snapshot diff until process-local long path support was enabled.
- **Impact**: One full run failed and the environment required process-local configuration.
- **Refs**: test-plan.md; issue #161
