---
responsibility:
  owns: per-sprint workflow malfunctions
  excludes: code defects, review findings, manual steps and decisions
  delegates_to: test-plan.md, reviews/, decisions-log.md, retrospective.html
---

# Friction log — sprint 045-research-agent-workflows

## Summary

| ID | Phase | Problem | Refs |
|---|---|---|---|
| F-1 | scope | Accepted choice widget was not visible to the user | — |
| F-2 | audit | Scout had no permitted file-reading route | issue #158 |
| F-3 | impl | Cached agnix wrapper lacked its executable | — |
| F-4 | impl-review | Full suite exceeded the single-command timeout | — |

## F-1 — Choice widget not visible

- **Phase**: scope
- **Surface**: provider tool — request_user_input_async
- **What happened**: The host acknowledged the question, but the user reported it was not visible.
- **Impact**: One additional chat round trip was needed for the approach choice.
- **Refs**: —

## F-2 — Scout lacked a permitted reader

- **Phase**: audit
- **Surface**: agent — asd-scout
- **What happened**: A live Codex scout could not read assigned files while its role denied command execution.
- **Impact**: The scan required inline recovery and a role fix followed by another live verification.
- **Refs**: issue #158

## F-3 — Missing agnix binary

- **Phase**: impl
- **Surface**: provider tool — npx agnix@0.61.0
- **What happened**: The cached wrapper reported its executable missing. The official v0.61.0 binary was restored after verifying its SHA-256.
- **Impact**: The required check needed diagnosis and a rerun.
- **Refs**: —

## F-4 — Full suite exceeded command timeout

- **Phase**: impl-review
- **Surface**: provider tool — fastsh single-command runner
- **What happened**: The terminal suite outlasted the command timeout; the first attempt lacked a final exit code. A background rerun completed green.
- **Impact**: One extra full-suite attempt and runner setup were needed.
- **Refs**: —
