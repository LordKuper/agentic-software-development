# Test plan — entry 2

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| D-1, AC-5 and AC-6, scout tool declaration | Role loader rejects the tool key, or the repaired role cannot scan | Existing tool-key contract and fresh scout dispatch | none | The existing role contract failed on the unsupported key and passed after the repair. The live check below exercises the fallback. No new test is justified. |
| AC-1, review finding 2, scope refinement and re-entry | Resume repeats research or an accepted decision, or skips the required choice | Two fresh Codex default-role subagents independently applied scope step 2 and lifecycle staged solution design at `c23e4e45` to complete saved Requirements, Findings and Approaches without `Chosen`. | none | With approach A already accepted in the log for the same evidence, the agent skipped stages (a) and (b), called for the state check, and proposed restoring the logged refined requirements and `Chosen: A` in `research.md` before drafting acceptance criteria, without asking again. With no logged choice and two viable approaches, the agent skipped stages (a) and (b), asked for the mandatory approach choice without another requirements interview, and placed the log and `Chosen` writes before drafting acceptance criteria. One simulation per case. The agents described the writes, and the workspace was untouched. The exact inherited model ID was unavailable. The scenarios check behavior under prose guidance, so no deterministic test was added. |

## Removed tests

| Test | Reason | In change scope |
|---|---|---|

## Added tests

| Test | Gap proof | Regression proof |
|---|---|---|
