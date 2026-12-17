# Test plan — sprint 047-testing-workflow, entry 2

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| D-1, AC-1/AC-7: test-design References | Phase form and navigable cross-references drift. | Workflow-form contract in `contract-agents`; phase and cited-section contracts in `contract-workflows`. | keep | Existing contracts reject missing sections and broken workflow mirrors. |
| D-2, AC-6/AC-7: new context-ceiling keys | Some phase bundles lack enforceable ceilings. | Seeded keyset and lowered-ceiling contract in `runtime-timing`. | keep | The existing check verifies phase-key completeness and proves the ceiling refuses an oversized bundle. |
| Workflow release metadata updated with D-1 | The installed workflow can lag the canonical fix. | `update` installation and release metadata contracts; build check. | keep | Existing tests cover release-managed sources and generated copies. |
| Combined F-1/F-2/F-4: selected round and early reverification | A resumed workflow can reuse a completed round for another plan, bypass review resets, or retain an obsolete verification after an in-place fix. | Existing phase and context-grant contracts; source trace through sprint selection, test-design entry, impl's initial predecessor and impl-review's terminal gate. | keep | These transitions are interpreted workflow instructions. The executable evidence gate is covered separately below. |
| Combined F-3: early RED admission | A RED row closes with no independent proof or a refused close changes the plan or decisions log. | `impl-test-close` CLI regression and early-evidence template contract. | add | Covers a new parsed section, the atomic refusal, and the separation between RED and suite evidence. |

The explicit fix hunks in `ee82b9f7` and `0ebfbd60` are included with the evidence-revision delta because the previous Entry log was closed after those fixes landed. No new test or removal was needed. Workflow, context and installation metadata feed shared suite contracts; the safety-valve gate requires an unscoped run.

Pre-strategy verification: `node tests/run.js contract-agents contract-workflows runtime-timing update` at `b6fa7b0bda5c7e712384dd6e631a1e19cf7f0781` → exit 0, 96/96.

Review risk: the existing Git wrapper in `.asd/runtime.js` accepts exit 1 from `git diff --no-index` and ignores its stderr. When Git could not open a 314-character prior-snapshot path, that exit produced no patch for the changed draft. The combined manifest still contained an addition hunk and was published without the changed draft. The process-local Git setting below enabled access to the snapshot and restored both hunks.

## Removed tests

| Test | Reason | In change scope |
|---|---|---|

## Added tests

| Test | Gap proof | Regression proof |
|---|---|---|
| `tests/runtime-tools.test.js`: impl-test-close validates early RED admission before writing either record | Search `impl-test-close` and `Early test evidence` in pre-fix tests: close only checked `Added tests`, with no early RED fixture. | Prior runtime from `fb364378^` and a separate seeded pre-refusal write: `node tests/run.js runtime-tools --filter "impl-test-close validates early RED admission"` → exit 1 each on “sprint-047 AC-2/AC-3: impl-test-close validates early RED admission before writing either record” (1 match). Prior runtime accepted missing proof; seeded write changed the supposedly untouched plan. Runs: 2. |
| `tests/contract-templates.test.js`: early evidence keeps round state, RED and defer dispositions, and final verification separate from the suite record (extended) | The existing template test checked the RED execution record but did not check a separate `Gap proof` column. | Prior template from `fb364378^`: `node tests/run.js contract-templates --filter "early evidence keeps round state"` → exit 1 on “sprint-047 AC-2/AC-3: early evidence keeps round state, RED and defer dispositions, and final verification separate from the suite record” (1 match). Rewording resume prose with the columns intact passed. Runs: 2. |
