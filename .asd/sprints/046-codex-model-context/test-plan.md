---
responsibility:
  owns: test approach for sprint change scope, removal reasons, no-test decisions, suite run result, code defects found by tests, manual-verification spec
  excludes: task breakdown, requirements, review verdicts, code, change surface
  delegates_to: plan.md (tasks), persistent docs (requirements), reviews/impl/wave-<K>/iter-NN/quality.md (verdict)
---

# Test plan — sprint 046

## Entry log

| Entry | HEAD analysed | Scope |
|---|---|---|
| 1 | c120f784 | full change surface |
| 2 | 67d0ee78 | delta since entry 1 |

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| AC-2 and AC-3: conditional Tester authoring grant | Test authors can miss §7 or command-only runners can receive unnecessary authoring prose. | Resolve §7 and inspect Conditional grants in the impl, impl-test and impl-review orchestrator bundles. Confirm the Runner bundles omit §7 and run context and sync checks. | keep | The grant belongs to the existing dispatch path. The current context checks and exact heading resolution cover the corrected references. |
| AC-2: external review floor test | A wording change invalidates the wrapper check or the check admits a missing floor slot. | Exact slots in both prompts, structured Inputs field and direct check of binding. | keep | The focused mutation and multiline control in [entry 1](test-plan.entry-01.md#added-tests) exercise those boundaries. |
| AC-9: independent HTML diagnostics | Changing the test removes a CLI diagnostic or makes fixture paths overlap. | Existing HTML test area and unfiltered suite. | keep | The edit deletes only a comment. All nine cases keep their original diagnostics and distinct paths. |

## Removed tests

| Test | Reason | In change scope |
|---|---|---|

## Added tests

| Test | Gap proof | Regression proof |
|---|---|---|

## Suite run

- Command: `node tests/run.js` (process-local Git `core.longpaths=true` on Windows)
- Scope: full
- Scope evidence: the review-fix delta covered the provider grant, release manifest and two test files. The grant and ledger feed shared instruction and sync paths. The unfiltered run satisfied the safety valve and covered the pre-strategy set. The unfiltered PR check reran after the manifest version bump, with HEAD verified before and after.
- Result: pass — 343 passed, 0 failed, exit 0 on the 14.14.3 candidate. Wall time 36.724 s, with a separate 33 ms Node launch probe. Complete output and status in `.asd/tmp/046-codex-model-context-pr-full.runner.log`.
- Slowest PR checks: Git branch fast-forward and divergence (1,681 ms), scoped commit (1,231 ms), HTML snapshot and rebind (838 ms), draft snapshot and manifest (828 ms), commit-check (794 ms), config-check (759 ms), suite-git-check (738 ms), persist-review (733 ms), negative HTML checks (720 ms), emit-manifest scope (689 ms).
- Implementation review evidence: pass — 343 passed, 0 failed, exit 0 at `11937e55653130a510e0985479a4a41ea726f839`. Wall time 46.863 s, with a separate 41 ms Node launch probe. Complete output, exit status and timing list in `.asd/tmp/046-codex-model-context-impl-test2-full-retry.runner.log`.
- First attempt: 342/343, exit 1. Windows returned `EPERM` when the unchanged 9.0.0 migration replaced its temporary config in the sprint-013 AC-19 mapping test. The complete log is `.asd/tmp/046-codex-model-context-impl-test2-full.runner.log`. Retried the same command, revision and process settings.
- Lint / build: pass. Sync verified all 68 rendered paths. Context validation reported no over-budget bundles.
- HEAD: 73741a8d5c2c30e9f31f48ecfd4cf02ac52c1b87

Seven interleaved before/after HTML CLI pairs passed. Overlapping nine independent checks cut the median case time from 1,100 ms to 732 ms and the process wall time from 1,201 ms to 835 ms. Median Node launch was 32 ms before and 31 ms after. The matched unfiltered pair used the same implementation revision, process options and selection with the test-only optimization toggled: 37.806 s before and 36.769 s after, 343/343 and exit 0 both times. Separate launch probes were 31 ms and 34 ms. One full pair establishes an observed difference only. Shared Git, snapshot, manifest and review cases retain distinct integration checks and their representative fixtures. The directly created linked fixture also passed both focused cases.
- Line delta: tests +48/−26 (net 22); other +609/−838 (net -229)

## Defects

| ID | Entry | Location | Symptom | Failing test | Status | Fix commit |
|---|---|---|---|---|---|---|
