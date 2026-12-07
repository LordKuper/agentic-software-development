---
responsibility:
  owns: test approach for sprint change scope, removal reasons, no-test decisions, suite run result, code defects found by tests, manual-verification spec
  excludes: task breakdown, requirements, review verdicts, code, change surface
  delegates_to: plan.md, persistent docs, reviews
---

# Test plan — sprint 044-ui-guidance-tokens

## Entry log

| Entry | HEAD analysed | Scope |
|---|---|---|
| 1 | | full change surface |

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| Composite typography aliases in project and sprint HTML assets (AC-3) | A grouped style can produce an undefined parent variable or omit supplied fields | component/contract | add | Exercise project and sprint `prepare`, `bind` and `check` using the existing CLI fixture and a linked stylesheet consuming the per-property aliases. Declare the alias before its source, exercise all supported fields and retain an ordinary scalar alias. Existing asset tests use only scalar aliases. |
| Invalid composite targets and publication (AC-4) | A missing or wrong-kind target can be accepted or can alter usable assets. Synthesized names can introduce a cycle or collision. | component/contract | add | From prepared project assets and a prepared sprint snapshot, reject absent, group and scalar targets. Check named diagnostics and unchanged project and sprint asset bytes, including the snapshot digest. Exercise a cycle and a flattened-name collision through a generated alias. Existing tests cover ordinary missing references, cycles, collisions and snapshot-write failures. |
| Composite typography in the token table and legacy inline CSS (AC-3, AC-5) | Synthetic fields can displace the authored reference row, change the reported count, or regress legacy output | component/contract | add | Extend the existing shared/legacy `design-tokens` case for expanded inline declarations and the unchanged authored row/count contract. Its shared marker, scalar alias, LF/CRLF and idempotence assertions stay in force. |
| Existing scalar references and asset lifecycle (AC-4, AC-5) | Shared projection can disrupt a scalar alias, link binding or archive independence | component/contract | keep | Existing `runtime-html-assets` coverage checks project/sprint preparation, promotion, archive checks, recovery and general CSS validation. Existing `runtime-tools` coverage owns scalar preview output. |
| UX principles and reviewer guidance (AC-1, AC-2, AC-5) | Rules could misstate user impact or prevent design-system judgment | static/arch | none | Review the guidance and confirm Combined composes Quality. The edited prose leaves parsed rubric headings and keys intact. Keep existing agent and rule contracts and generated view sync checks. |
| Suite costs and update coverage (AC-6) | Measured timing gains can depend on load or come from dropping real behavior checks | component/contract | keep | Keep the liveness CLI exit/output assertions and the executable update and migration tests. Task 3 measured two full runs per revision with unchanged counts. Record timings as evidence without a wall-clock assertion. |

## Removed tests

| Test | Reason | In change scope |
|---|---|---|

## Added tests

| Test | Gap proof | Regression proof |
|---|---|---|

## Suite run

- Pre-strategy command: `node tests/run.js runtime-html-assets runtime-tools runtime-timing runtime-routing runtime-review contract-agents contract-rules contract-templates contract-workflows sync-cli sync-render update migrations`
- Pre-strategy result: 327/327 passed, exit 0 at `8d0291ee51b4f41ca2b772bf4614a17fcc4a1a7b`. Capture `.asd/tmp/044-ui-guidance-tokens-impl-test-strategy-impl-test-entry1-pre-strategy.runner.log`.

## Defects

| ID | Entry | Location | Symptom | Failing test | Status | Fix commit |
|---|---|---|---|---|---|---|
