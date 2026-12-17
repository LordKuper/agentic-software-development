# Research

## Requirements

- Raw scope: Analyze the supplied testing policy and ASD rules, and adapt ASD testing and workflow to its principles and capable current and future models.
- Problem: Test design may happen too late, tests can reflect implementation rather than requirements, suites may accumulate low-value checks, and excessive mocks can obscure real interactions.
- Actors: ASD orchestrators, test authors, implementation agents, reviewers, and project owners.
- Functional requirements: Evaluate pre-implementation test design and selective TDD, suite revision and removal, use of real dependencies and mocks, independent test oracles and model-neutral verification.
- Constraints: Preserve proportionate verification, existing contractual protection and workflow compatibility; the supplied file is reference material, not governing instructions. Support both standard and lite workflows.
- Success criteria: A practical, evidence-based approach with explicit trade-offs that improves behavior verification without unnecessary process or model-specific assumptions.

## Findings

- ASD already requires risk-based behavioral testing, fail-first or equivalent evidence for reproducible defects, and justified suite pruning; test design and Test-only tasks currently follow implementation. Sources: .asd/rules/code-style.md; .asd/agents/asd-tester.md; .asd/workflows/asd-phase-impl-test.md; .asd/rules/sprint-lifecycle.md.
- Contract-first test generation improved defect detection in one production-bug experiment; this supports explicit preconditions and expected results, not mandatory test-first ordering. Source: https://research.google/pubs/grounding-ai-agents-in-contracts-an-empirical-evaluation-of-spec-driven-test-generation/
- Test oracles can both reject correct implementations and miss incomplete fixes. Trace expectations to independent requirements or contracts and review changes to assertions and baselines. Source: https://openai.com/index/separating-signal-from-noise-coding-evaluations/
- Prefer real implementations where practical, controlled fakes when necessary and mocks for specific interaction or failure scenarios. Source: https://testing.googleblog.com/2024/02/increase-test-fidelity-by-avoiding-mocks.html
- Evidence does not establish an ASD-specific benefit size or a direct Sol/Astra comparison. Apply model-neutral evidence and verification standards; do not infer quality from model identity.

## Approaches

- **A — Separate pre-implementation phase**: Tester establishes checks and selected failing tests after plan. Pros: explicit ownership, checkpoint and resume. Cons: changes both workflow graphs, state recovery and compatibility; overhead for low-risk work.
- **B — Integrate early design into plan and selective test-first work into impl**: map material risks to independent oracles and checks during plan; run a Tester task first where a meaningful failing test is practical; retain impl-test and review. Pros: proportional, preserves phase chains. Cons: requires explicit task ordering, red-state handling and evidence handoff.
- **C — Strengthen existing post-implementation testing**: plan expected behavior early, improve impl-test and review without test-first dispatch. Pros: least workflow churn. Cons: feedback arrives later and implementation can influence test design.
- Recommended: B — combines early independent expectations and selective TDD with existing phases and proportional effort.
- Chosen: A — user selected a separate pre-implementation phase and requested a detailed description of changes to existing phases.

## Proposed phase handoffs

- Both workflows insert test-design between plan and initial impl. Existing defect and review-fix loops return directly to impl.
- Scope defines observable acceptance and any bounded suite revision. Audit identifies existing coverage and relevant fixtures. Standard design and review resolve necessary behavior, boundaries and invariants; Lite uses sprint acceptance and existing contracts.
- Plan maps Tasks to acceptance and risks, identifies test prerequisites, and hands the accepted plan to test-design. Test-only work that depends on the new implementation remains possible.
- Test-design assigns material risks to independent expected results and check levels; reuses existing checks or authors selective tests. For runnable fail-first cases it records baseline revision, test revision, command, failed assertion, exit and reason. Setup and unrelated failures are not RED evidence. Inapplicable or unrunnable cases record a rationale and later verification; no new test is required where coverage suffices.
- Impl receives accepted expectations and focused tests; developers use them for feedback while Tester owns test changes. Unjustified weakening cannot substitute for a fix.
- Impl-test preserves the early evidence, verifies selected RED cases on the implemented revision, fills discovered gaps, triages failures and performs impacted checks. RED is distinct from a passing suite record.
- Impl-review checks acceptance-to-oracle-to-assertion traces, changed baselines, removed coverage and doubles, while retaining the terminal full-suite gate. Cleanup, retro and PR use final-revision evidence; retro can assess whether early checks helped.
- Rollback to the new phase resets relevant review state; normal fix loops retain their existing handling. Explicitly handle in-flight sprints: workflow state currently stores a name while runtime reads the current JSON, so changing the graph alone does not freeze their route. Resume, interrupted work, timing, provider grants and self-hosting rollout need coherent rules.
- Suite revision preserves each distinct material risk or records its authorized removal, and considers redundancy, brittleness and actual cost. Prefer controlled real interactions where they cover the risk; use fakes or mocks where appropriate. Narrow the blanket I/O prohibition to permit deterministic integration checks.

## Plan-phase technical findings

- New sprint state can freeze a workflow revision; absence selects the legacy graph, including this sprint and already-seeded scope-update cases. One effective-graph resolver must govern resume, NEXT, predecessors and rollback; reject unknown revisions. Existing runtime loads named definitions dynamically (.asd/runtime.js:174-203), so merely changing JSON would change active routes.
- Keep pre-implementation evidence in a durable section of test-plan.md; impl-test entry 1 preserves it, and baseline RED cannot become the final green suite record. A test-only commit may carry a runnable intentional RED if normal hooks allow it; otherwise record the oracle and defer execution. Capture failing assertion, baseline and test revision, command and reason.
- Permit Dev only a named focused check from the accepted handoff when safely selectable; Tester owns test edits and impacted/full-suite gates. Current Dev grants forbid test execution (.asd/agents/asd-dev.md:48).
- A bounded pilot can consolidate the cleanup graph check in tests/contract-workflows.test.js:31-77 into the existing per-workflow contract while preserving predecessor and sole-successor assertions. Verify both with distinct targeted mutations, and record counts and cost as diagnostics.
