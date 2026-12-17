# ASD Workflow: Test Design

Owner: inline orchestrator for routing and handoff verification; `asd-tester` for evidence and test changes.

## Entry

```json
{"requires": ["active sprint with an accepted plan.md", "effective workflow has plan → test-design → impl", "no review-fix or test-fix pending"], "ops": ["context: agent-protocol.md 'Orchestrator phase entry'; agent bundle per 'Dispatch payload'", "run command: node .asd/runtime.js workflow-route --state <sprint>/state.json (read-only)", "append friction: F-N to <sprint>/friction-log.md per sprint-lifecycle.md 'Friction log'", "timing: bracket each Tester dispatch and its named runs per sprint-lifecycle.md 'Operation timing'"]}
```

## Inputs

```json
["<sprint>/state.json, plan.md, test-plan.md (if present)", "requirements, contracts, ux and audit as applicable (sprint-lifecycle.md 'Input sources')", ".asd/project/commands.yaml and existing test code", "applicable live and rotated decisions-log segments", "t_test-plan.md"]
```

## Steps

1. Resolve the effective graph and halt with FAILED on a routing error. Check `## Entry`; a missing predecessor or inapplicable route emits ABORT. Identify the latest accepted plan and its commit; if needed commit accepted plan bookkeeping before taking the baseline. Write `state.json.phase="test-design"` inline. An explicit rerun or rollback starts a fresh round once; an interrupted round resumes using the ledger in step 2.
2. Use `test-plan.md` per `t_test-plan.md`. Initialize it without placeholder rows or an `Entry log` row. Commit a pending `Test-design round N` with the accepted plan commit and the baseline `git rev-parse HEAD` before Tester dispatch. Keep every earlier round. A valid completed round for this phase entry can exit via step 6 after interruption. A pending round resumes with the same baseline. On rerun after implementation, record actual baseline behavior and retain earlier evidence. Defer fail-first if behavior is already present or a clean pre-change baseline cannot be established.
3. If the accepted plan has no material testable behavior, record a concrete `No-op` reason and verify the handoff in step 6. Otherwise dispatch one base `asd-tester` at a time. Pass the accepted input paths, Task risks and candidate test paths as the planned change surface; limit `write_scope` to those authorized test paths and `test-plan.md`. Log `- YYYY-MM-DD — route test-design round <N>: standard, dispatch HEAD <sha>` and pass timing with the dispatch id as the named run's parent. On interrupted dispatch, use the pending round and its original baseline to recover committed work and authorized leftovers per `sprint-lifecycle.md` "Creator dispatch recovery"; the round state, not the trailer alone, determines completion. Reuse matching evidence and finish missing rows only.
4. Tester maps each material risk to its AC-N or Task, the exact accepted source and expected observation, and the least costly reliable check level. Inspect existing tests and fixtures first. Record `keep` where an existing check covers the behavior, with its path/name and coverage reason. Select fail-first only where a named check can prove a meaningful gap on the production baseline, or record `deferred` with the reason and the exact behavior and check to verify later. Resolve uncertainty about the acceptance oracle via QUESTION. Apply `code-style.md` §17 and the tech-reference rule.
5. For a selected case, author only test/fixture changes. Capture the exact named command, test identity, nonzero exit, assertion or observable failure, and how it demonstrates the missing accepted behavior. A setup, compile or unrelated failure cannot satisfy the case. Commit eligible tests in a test-only commit using normal hooks, `ASD-Task: test-design round N`. Verify the committed test revision reproduces the observed failure on the baseline and record both revisions in `Early test evidence`. If hooks, build constraints or the available runner prevent a valid test commit and proof, clean up only that dispatch's uncommitted draft changes and record `deferred` with the reason and follow-up. If a valid test commit already exists but confirmation was interrupted, resume first and check it; use a scoped Tester follow-up for any test changes needed to leave a valid handoff. Keep all early execution evidence outside `Entry log`, `Area runs` and `Suite run`.
6. Orchestrator verifies the rows against accepted risks, committed test paths, named commands and baseline evidence. Return gaps to Tester. Mark the round `complete` only after every material risk has a supported disposition or the no-op is justified. Commit the handoff (Tester commits its own rows before return), record the round in the decisions log, and emit `NEXT: impl`. Use the usual relay for QUESTION, ADVICE_NEEDED and FAILED, and halt on ABORT.

## Dispatch

```json
[{"agent": "asd-tester", "when": "step 3, material testable behavior", "payload": ["mode=test-design", "task", "inputs.context", "inputs", "write_scope", "language", "timing"], "signals": ["COMPLETED", "QUESTION", "ADVICE_NEEDED", "FAILED", "ABORT"]}, {"agent": "asd-advisor", "when": "relay per agent-protocol.md", "payload": ["turn_budget", "inputs.context", "question", "context paths"], "signals": []}]
```

## Exit

```json
{"writes": ["state.json (phase=test-design)", "<sprint>/test-plan.md (Early test evidence)", "authorized test paths (optional)", "decisions-log.md", "friction-log.md", "timing.jsonl"], "next": [{"if": "verified handoff or documented no-op", "next": "impl"}]}
```

## Return

```
PHASE: test-design | SPRINT: <NNN-slug> | STATUS: <complete|blocked|aborted> | NEXT: impl
```

## References

- `.asd/rules/agent-protocol.md`
- `.asd/rules/sprint-lifecycle.md`
- `.asd/rules/code-style.md` §17
- `.asd/rules/artifact-layout.md`
- `.asd/rules/git-strategy.md`
- `.asd/templates/t_test-plan.md`
