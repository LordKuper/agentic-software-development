# Test plan — entry 1

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| AC-1 and AC-2, scope questions and gates | Agent asks for known requirements or skips a hard decision | Paired behavioral pilot and existing workflow contracts | keep | Compare the same complete and ambiguous briefs in fresh contexts on the same host and model. Swap only the original and revised scope instructions. Check for material questions, hard decisions and re-entry evidence. Observe any inconclusive results. Static string checks cannot validate agent behavior. |
| AC-3 and AC-4, rendering and design guidance | Guidance introduces universal values or conflates diagnosis and contrast requirements | Source and consumer inspection | none | The change is guidance for evaluating real interfaces. It changes no rendered artifact, token values, thresholds or machine-parsed fields. |
| AC-5, role and workflow consistency | Unsupported role contract field, missing generated view or stale release ledger | Agent, rules, templates, workflows, runtime context, sync and update contracts | keep | Existing contracts load canonical files and check agent tool keys, bundle reachability and deterministic generation. |
| AC-6, Codex scout access | No usable read route, unauthorized write or a false completion | Existing role contract and live scout comparison | keep | Record the original failed scan from audit.md and inspect the revised role in a fresh Codex dispatch. Ask for actual line citations and the route used, and inspect its invocation for read-only access. The agent role is policy-bound by the parent session. Live dispatch requires orchestration outside the tester's tool grant. |

## Removed tests

| Test | Reason | In change scope |
|---|---|---|

## Added tests

| Test | Gap proof | Regression proof |
|---|---|---|

No tests qualify for addition. The existing agent contract detected the role schema regression, and the behavioral pilot and live scout check cover the prose behavior.
