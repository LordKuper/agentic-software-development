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
- Scope evidence: the review-fix delta is the provider grant, release manifest and two test files. The grant and ledger feed shared instruction and sync paths. The safety valve uses the unfiltered suite, which also covers the pre-strategy set. No test code changed after the run. The same process-local Git settings verified HEAD and checkout before and after the run.
- Result: pass — 343 passed, 0 failed, exit 0. Wall time 46.863 s, with a separate 41 ms Node launch probe. Complete output and status in `.asd/tmp/046-codex-model-context-impl-test2-full-retry.runner.log`.
- First attempt: 342/343, exit 1. Windows returned `EPERM` when the unchanged 9.0.0 migration replaced its temporary config in the sprint-013 AC-19 mapping test. The complete log is `.asd/tmp/046-codex-model-context-impl-test2-full.runner.log`. Retried the same command, revision and process settings.
- Lint / build: pass. Sync verified all 68 rendered paths. Context validation reported no over-budget bundles.
- Slowest tests: sprint-023 AC-2: the commands git-strategy.md "Branch" gives bring a base branch up to origin - the ref alone when it is not checked out, the worktree when it is - and refuse a diverged one (1,870 ms) · sprint-019 AC-8: the one-command commit form git-strategy.md "Commit before review" gives a dispatched agent, run as written with its message file (sprint-036 AC-12), commits exactly its own paths - a never-tracked file and both sides of a rename included - never checks or sweeps a sibling's staged file, and after a failed check its reset leaves none of its paths staged (1,719 ms) · sprint-017 AC-8 (D9e), sprint-038 AC-20: draft-snapshot and emit-manifest patch changed drafts and additions against the prior snapshot (1,186 ms) · sprint-017 AC-4/AC-8 (D6/D9a-c): emit-manifest --full-files/--full-base joins the listed files to the manifest and diffs them over the wider range, and --reviewer external writes the scope manifest t_review-scope.json declares plus its diff for the same list, with no rubric manifest (1,066 ms) · sprint-020 AC-9: persist-review validates a returned review and writes it with its findings JSON in one command - token, roster and ledger checked first, the preamble dropped, the late form beside, an existing review never overwritten, and any failure exits 2 writing nothing (1,024 ms) · sprint-043 AC-1/AC-2/AC-3: html-assets keeps a sprint snapshot independent and rebinds promoted pages to one live pair (1,015 ms) · sprint-033 AC-12/AC-21: commit-check passes a header of at most 50 characters counted as characters, fails a longer one and a memory-check hit among the named staged paths only, ignores a sibling's staged memory hit, and refuses a missing subject (972 ms) · Sprint 038 AC-1/AC-2, sprint-040 AC-1: config-check requires valid values, including none, and names missing, duplicate and invalid keys (969 ms) · sprint-043 AC-4/AC-6: html-assets rejects invalid local links, authored styles and token definitions (855 ms) · sprint-023 AC-4: memory-check rejects a staged agent-memory write that records a sprint id, Task, wave, iteration or review verdict, passes placeholders and bare verdict words, and reads only the added lines of staged files under .claude/agent-memory - exit 1 with the hits, 0 clean, 2 on bad input (835 ms).
- HEAD: 11937e55653130a510e0985479a4a41ea726f839

Seven interleaved before/after HTML CLI pairs passed. Overlapping nine independent checks cut the median case time from 1,100 ms to 732 ms and the process wall time from 1,201 ms to 835 ms. Median Node launch was 32 ms before and 31 ms after. The matched unfiltered pair used the same implementation revision, process options and selection with the test-only optimization toggled: 37.806 s before and 36.769 s after, 343/343 and exit 0 both times. Separate launch probes were 31 ms and 34 ms. One full pair establishes an observed difference only. Shared Git, snapshot, manifest and review cases retain distinct integration checks and their representative fixtures. The directly created linked fixture also passed both focused cases.
- Line delta: tests +48/−26 (net 22); other +609/−838 (net -229)

## Defects

| ID | Entry | Location | Symptom | Failing test | Status | Fix commit |
|---|---|---|---|---|---|---|
