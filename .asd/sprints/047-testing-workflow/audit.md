---
responsibility:
  owns: brownfield findings for sprint scope
  excludes: requirements, decisions, plan, code
  delegates_to: plan.md (tasks)
---

# Audit

## Scope reference
[sprint.md](./sprint.md)

## Touched areas
- .asd/workflows, .asd/skills, .asd/rules, .asd/runtime.js: phase order, handoffs, recovery, timing and compatibility.
- .asd/agents and .asd/templates: Tester, Dev and reviewer contracts and verification evidence.
- tests/, README.md and release metadata: behavior, workflow mirrors, generated views and consumer delivery.

## Existing docs found
- README.md: workflow, agents and framework usage mirrors must match the new phase.
- docs/architecture/tech-reference/codex-0.169.md and node-24.15.md: host and runtime references; verify only if a proposed host or runtime behavior depends on them.
- .asd/rules/sprint-lifecycle.md and checkpoints.md: workflow chains, phase preconditions, state and review reset contracts.
- .asd/rules/code-style.md, review-policy.md and artifact-layout.md: current test rules, review, evidence and artifact ownership.
- D:/Downloads/TESTING_POLICY.md: supplied reference material, not governing instructions or a persistent documentation migration.

## Existing implementation found
- .asd/workflows/standard.json and lite.json define phase order, NEXT and rollback_reset. Runtime workflow validation and loading are in .asd/runtime.js:174-203; timing is generic at 1979 and context grants at 2503.
- .asd/rules/sprint-lifecycle.md:24-33,77,107-122,146-163,203-214,225-241,384-396 covers workflows, rollback, impacted/full suite, input sources, no-op phases and recovery.
- .asd/rules/code-style.md:86-99 already requires risk-based behavioral checks, gap and fail-first evidence, deterministic isolation and no coverage quotas.
- .asd/agents/asd-tester.md:24,38-49,71-77 and .asd/workflows/asd-phase-impl-test.md:21-38,49 cover test authoring, pruning, suite revision and removal authority.
- .asd/agents/asd-dev.md:48 denies Dev the test command; the proposed handoff must reconcile this existing role boundary.
- .asd/agents/asd-reviewer-quality.md:96-115 and asd-reviewer-efficiency.md:77 review test adequacy, regression evidence and mocks; Lite uses Combined.
- .asd/templates/t_test-plan.md and .asd/rules/artifact-layout.md:145-149 own check evidence and its rotation.
- tests/contract-workflows.test.js:31-65,79-145,301-330 covers phase/transition mirrors and test-plan evidence; tests/runtime-tools.test.js:706-736,1204-1255 covers gap proof and rotation. tests/migrations.test.js:275-288,335-388 covers prior active-sprint migration patterns.

## Gaps
- AC-1 and AC-3: No test-design phase or initial handoff exists; current Test-only tasks follow prerequisite production code and impl-test starts after impl.
- AC-2 and AC-4: Current early-test ownership, evidence and fail-first handoff are unspecified; code-style's blanket I/O isolation excludes useful deterministic integration boundaries.
- AC-5: Existing targeted suite-revision and removal gates provide a foundation; a bounded pilot and proof of preserved protection still need planning.
- AC-6: A sprint freezes a workflow name, but runtime reads the current JSON; an explicit compatibility route is required for in-flight work, including this sprint. Rollback, recovery, grants and phase mirrors must agree.
- AC-7: Contract tests cover existing mirrors and migration patterns, but must be extended to exercise the added phase and its rollout. No direct Sol/Astra comparison establishes a model-specific testing policy.
- No external dependency is required by the accepted scope. No in-scope open stubs were found in .asd/project/stubs.md.

## Risks
- Early RED evidence can be a setup failure or an oracle copied from implementation: require a reproducible baseline, failure reason and independent source.
- New phase can strand active sprints or disturb their review state: define and test compatible routing, rollback and interruption recovery before rollout.
- Blanket pruning can remove unique protection: bound the pilot and verify surviving checks against meaningful behaviors.
- Dev and Tester grants currently divide test execution: define the handoff within an explicit, consistent role contract.

## Criterion check
- AC-1 through AC-7 are deliverable within the self-hosting canonical allowlist, subject to the compatibility and role-boundary design above. Their changes to current rules are intentional, not contradictions.
- Search terms: test-design, impl-test, Test-only, fail-first, mock, suite-revision, workflow, rollback, migration, gap proof. Existing related checks are cited above; exact new-phase and early-evidence behavior is not yet implemented.
