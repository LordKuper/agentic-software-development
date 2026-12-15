---
responsibility:
  owns: current instruction inventory, disposition by subject, evidence and implementation risks
  excludes: acceptance criteria, implementation and provider-specific generated copies
  delegates_to: sprint.md (scope), plan.md (tasks and verification)
---

# Audit

## Scope reference

[Sprint scope](sprint.md) · [Research](research.md)

## Touched areas

- Current normative text in `.asd/rules/`, agent definitions, workflows, skills, authoring schemas and prompt templates, project policy, and implementation text emitted to agents.
- Model and quota routing in `.asd/sync.js`, manifest and generated registrations, plus corresponding contracts in README and tests.
- Persistent test execution and the full-suite runner, its fixtures and duration reporting.

## Existing docs found

- `README.md` mirrors model assignments, agent counts and routing and documents quota retry. Update affected mirrors with canonical changes.
- `docs/architecture/tech-reference/codex-0.169.md` grounds Codex CLI switches and subagent limitations. `claude-code-2.1.md` grounds Claude CLI and hosted agent tools. `codex-app-questions.md` distinguishes desktop prompts from the CLI.
- `docs/architecture/tech-reference/git-2.56.md`, `node-24.15.md` and `agnix-0.61.md` describe runner prerequisites and generated-view checks. `gh-2.90.md` covers repository-qualified operations. `figma-mcp-remote.md` and `routerai-v1.md` describe the provider-specific integrations referenced in the rules. These remain their respective technical references.

## Existing implementation found

- `.asd/sync.js` `agentVariants`, `codexQuotaFallback` and agent target enumeration create the base, task-tier and quota TOML files. Its explicit orphan apply path deletes owned, unedited retired views and rejects unowned or edited content. Consumer update and sync already use the ownership model.
- `.asd/runtime.js` `contextRefs`, `contextBundle` and `context-check` read the existing role/phase grant table, normalize variants and check selectors and sizes. The baseline ceiling check reports no overages. Raw bundle baselines in bytes: Dev impl 73,969, Tester impl-test 65,609, Combined impl-review 74,003, Combined design-review 56,097, Quality impl-review 72,427, Efficiency impl-review 70,696, Advisor impl-review 15,875, Researcher scope 3,370.
- Rendered definition baselines in LF-normalized UTF-8 bytes (Claude / Codex): Advisor 3,097 / 3,070; Dev 6,904 / 6,882; escalated Dev 6,935 / 6,916; mechanical Dev 6,938 / 6,916; External Review 7,389 / 7,770; Researcher 2,353 / 2,330; Combined 6,322 / 6,292; Efficiency 8,797 / 8,782; Quality 14,325 / 14,295; Scout 2,531 / 2,523; Tester 15,883 / 15,863; Runner 15,911 / 15,889. The provider file is 54,579 bytes total, 27,046 excluding the JSON grant payload.
- `tests/contract-templates.test.js` checks canon section references and README roster counts. `tests/contract-rules.test.js` checks required rule headings and route keys. `tests/runtime-timing.test.js` checks context assembly and role coverage. `tests/runtime-review.test.js` checks rubric identifiers and verdict enforcement. `tests/sync-cli.test.js` and `tests/sync-render.test.js` cover generated rosters, quota alternatives, explicit orphan deletion and wrapped CLI settings.
- `tests/run.js` discovers every area, executes the selected tests and already reports the ten slowest tests. The configured full suite is `node tests/run.js`. A persistent fastsh session returned `probe-start` on first observation, then `probe-end` and exit 7 after reattachment. The operation mapping needs the retained-output and exit-status contract.
- Preliminary same-host baseline: 342/342 passed, exit 0, 42,882 ms measured inside Node, excluding session launch. The top entries were Git ref advance/divergence (2,071 ms), HTML validation (1,376 ms), and scoped commit (1,295 ms). Confirm comparable timing before changing coverage or fixtures.
- Codex CLI 0.172.0 accepted an ephemeral read-only request configured for `gpt-6.1-terra` / `high`. External CLI quota reporting and retry-after caching live in `external-review.md` and `runtime.js`; these are independent of agent model-switching.

## Gaps

- The Terra alias and mechanical assignment are absent. Codex currently generates quota variants across its roster.
- Bundles grant some broadly scoped orchestrator rules wholesale to roles that need specific constraints or schemas. In particular, agent grants name full Core sections and some phase Rules blocks, while the definitions repeat workflow requirements. Wrapped review uses separate prompt templates that require the same review.
- No shared provider instruction requires persistent execution for a command that can outlast the initial wait. Historic full-suite timings include setup overhead. The test runner already exposes per-case costs, so the benchmark can reuse existing instrumentation.

## Risks

- Heading names, quoted role names, rubric ids, grants, latches, timing ids, and output tokens can be runtime interfaces. Preserve them or update their consumers in the same planned task and verify resolution.
- Shared text serves both hosts and can reach low-tier variants. Keep permissions, mandatory actions and their timing intact for every actual reader. Link an owning rule only when the reader can reach the needed section.
- Existing quota variants may still be registered by a warm Codex session after filesystem reconciliation. Verify a fresh registration view as well as clean on-disk generation. Preserve the external subprocess failure contract and Claude Code model retry.
- Benchmarks need the same checkout condition, runner command and comparable host state. Use measured bottlenecks to justify edits. Re-run the full suite and comparable controls after any change.
- `.asd/project/custom-*-rules.md` contains owner-authored policy. Review it and record proposed changes if warranted; use its existing authority for edits.

## Rule disposition inventory

Each row names source blocks by heading or subject. **Keep** preserves a contract or project decision. **Shorten** keeps its applicable rule and removes execution advice or repeated explanation. **Remove** applies to the specifically identified obsolete or duplicated material. Where a listed block mixes distinct requirements and advice, the parts have separate dispositions. Plan and implementation should trace changed blocks to this inventory and resolve any finer mixed cases against the same criteria.

### Rules

| File | Keep | Shorten or remove |
|---|---|---|
| `agent-protocol.md` | Signals and Return schemas; dispatch keys, rule access, budget fields, phase entry checks; Relay authority and limits; Claude quota and external failure routing | Shorten dispatch plumbing and relay narration to conditions and outputs. Remove Codex model-switching from Model quota retry. |
| `artifact-layout.md` | Decomposition/optional-doc selectors; path tables; memory, scratch and registry ownership; provenance, representation, HTML validation and placeholders; verdict namespace; tech reference, manual steps, test plan, friction, research, retrospective and backlog structures; responsibility, naming, state, archival and log rules | Shorten HTML setup examples, cross-repeated logging and path explanations, and documentation economy examples. Remove repeated ownership prose when the responsible section defines it. |
| `checkpoints.md` | Gate classes, approval evidence, cost metrics, accept semantics, precondition chain and rerun authority | Shorten explanation of adaptive vs strict and cross-reference Core for decision wording. |
| `code-style.md` | Concrete language, contract, external API, security, error, deterministic state, logging, test, concurrency and formatter requirements | Shorten general engineering, root-cause, naming/module and dependency advice to project constraints. Remove generic examples with no added rule. Record the evidence requirement for suite cost here if needed. |
| `core.md` | Entry routing, invariants, user authority, escalation boundary, decision format, identifiers and trust rules | Shorten glossary, QODDA, simplicity and context hygiene to ASD-specific mechanics. Remove repeated gate mechanics from Core where checkpoints owns them. |
| `design-principles.md` | Required evidence, compatibility, fail-closed behavior and research source/payload contract | Shorten KISS, coupling, architecture evolution, ownership, observability and smell discussion to applicable criteria. Remove examples that restate the criterion. |
| `design-system.md` | Token layers/names/usage, component states, notification and theme policy, validation, token approval, tool grant and remote publication/recovery contracts | Shorten token addition and editing procedures to prerequisites, decisions, checks and outputs; drop generic mockup authoring steps. |
| `external-review.md` | Enablement, provider invocation boundaries, route detection and negative cache, outcome, manifests, iteration, mapping, stalemate and aggregation | Shorten prose around the actual route, inputs and failure handling. Remove duplication already explained by reachable provider/dispatch owners. |
| `git-strategy.md` | Branch fast-forward, forbidden operations, commit/timing formats, TODO debt, review boundary, PR and merge ownership, dirty-tree disposition and release contracts | Shorten general PR self-review advice and repeated workflow instructions. Preserve exact commands wherever they express a safety or portability condition. |
| `language-policy.md` | Matrix, translation and quoting requirements, user-visible decision wording, invariant machine tokens | Shorten repeated explanation of gate decisions and artifact acceptance by linking their owners. |
| `providers.md` | Canon-to-host paths and ownership/orphan classes; host operation and liveness differences; Figma grants; family mapping; external route; Claude retry; grant schema; required branch reads, conditional grants and tool access; routing contract and risks | Shorten the canonical path explanations, host tool and liveness prose, branch-reference itineraries, conditional grant descriptions and routing narration. Remove Codex quota switching and repeated policy held by lifecycle/agent protocol/external review. Narrow actual grant rows independently; preserve their parseable form. Add the long-suite output/exit requirement to the host operation mapping. |
| `review-policy.md` | Severity and floor, context isolation, scope/change surface, mandatory rubric criteria, autofix/escalation and memory, valid test-only fixes, coverage/persistence, verdict schema, interruption and responsibilities/DoD | Shorten explanations, examples of smells and duplicates, routing narration and generic review technique. Preserve each distinct cutoff, predicate and required field. |
| `sprint-lifecycle.md` | Phase and state contracts, review counters/latches, impacted suite evidence, write/cleanup boundaries, frozen docs, promotion, friction/timing/retro, PR closure, plan grammar, scope amendment and all recovery/liveness invariants | Shorten examples and duplicated workflow recipes, the phase table narratives and plan author checklist. Keep required phase mirrors and the ordering, selectors and writes that establish behavior. |
| `ux-principles.md` | Applicable accessibility, hierarchy, readability, theme consistency and information exposure criteria | Shorten general design advice to observable expectations. Drop generic examples that do not add a criterion. |

### Agents and workflows

Keep the role metadata, allowed tools, inputs, outputs, escalation/signal schemas and applicable mandatory constraints in all agent files. In all workflow files, keep Entry, Inputs, Steps that express state sequencing or authority, Dispatch, Exit and Return contracts. Shorten advisory steps and remove restatements only when the owner remains reachable to the agent.

| File | Specific disposition |
|---|---|
| `asd-advisor.md` | Keep advisory scope, question/options inputs, bounded answer and gate authority; shorten suggested analysis method. |
| `asd-dev.md` | Keep implementation and fix modes, assigned write scope, checks and commit evidence; shorten Rules and Tech reference duplication of implementation procedure. Change the Codex mechanical family. |
| `asd-external-review.md` | Keep both CLI contracts, manifest and return, read-only constraints and failure/partial signals; shorten Rules, invocation explanation and repeated severity mapping. |
| `asd-researcher.md` | Keep research/local mode and source-backed output, distinct missing-input and blocked modes; shorten repeated instruction about ownership and steps if removal leaves the contract explicit. |
| `asd-reviewer-combined.md` | Keep combined rubric scope, inputs, memory guard, checks and verdict/coverage ledger; shorten Rules overlap with its specialist rubrics and review-policy. |
| `asd-reviewer-efficiency.md` | Keep all rubric headings and required severity/eligibility/compliance predicates; shorten examples and discretionary review method under the rubric headings. |
| `asd-reviewer-quality.md` | Keep AC and test evidence, rubric heading identifiers, UI predicate, coverage and verdict; shorten explanations and repeated review protocol. |
| `asd-scout.md` | Keep read-only scope, cited result and unreadable-path behavior; shorten redundant method guidance while retaining command restrictions. |
| `asd-tester.md` | Keep runner, test-only, triage, manual and evidence routes and the suite run/commit contract; shorten repeated method or workflow procedure under Rules, Suite revision, Evidence routing and Tech reference. |
| `asd-phase-scope.md` | Keep sprint creation/closure, workflow and approach gates, intake dispositions, settings freeze and scope approval; shorten repeated staged research and triage wording. |
| `asd-phase-audit.md` | Keep bounded scan outputs, check/contradiction gates, registry scope, evidence and exit; shorten examples that prescribe how to inspect repositories. |
| `asd-phase-design.md` | Keep prerequisite, enabled artifacts, authoring handoff, required gates and publication states; shorten generic drafting procedure. |
| `asd-phase-design-review.md` | Keep collapse, roster, snapshots, manifests, verification and recovery; shorten restatements of shared review policy. |
| `asd-phase-design-promote.md` | Keep independent artifact promotion, authorization, no-op and writes; shorten generic edit procedure. |
| `asd-phase-plan.md` | Keep approved task shape, write boundaries, settings/risks, test-only routing and approval; shorten mirrored author checklist. |
| `asd-phase-impl.md` | Keep routed tiers/permissions, wave boundaries, commits, verification, failure reconstruction and fix ordering; shorten grant-facing Rules that repeat role contracts. |
| `asd-phase-impl-test.md` | Keep entry and impacted/full scope, pruning limits, defects, manual gates and evidence; shorten repeated tester workflow instructions. |
| `asd-phase-impl-review.md` | Keep committed scope, latches, full-suite gate, coverage and fix sequencing; shorten repeated manifest/reviewer setup prose. |
| `asd-phase-cleanup.md` | Keep ownership, removal scope, verification, checkpoint and restore conditions; shorten narrative checklists. |
| `asd-phase-retro.md` | Keep report structure, row ids, timing source and issue identity/authority; shorten repeated content rendering and GitHub procedure. |
| `asd-phase-pr.md` | Keep open vs merge preconditions, DoD, publish/release and state boundaries; shorten duplicated Git and release instructions. |
| `lite.json`, `standard.json` | Keep executable phase order, review rosters and rollback definitions; no method prose present. |

### Skills and project policy

| File | Specific disposition |
|---|---|
| `asd-concept/SKILL.md` | Keep discovery, modes, gates and outputs; shorten per-variant brainstorming and generic convergence steps. |
| `asd-design-system/SKILL.md` | Keep discovery, token/applicability gates, accessibility and artifact contracts; shorten discretionary convergence/authoring method. |
| `asd-init/SKILL.md` | Keep fresh/re-init/sprint/update settings approval, path ownership, shell command defaults and schema; shorten walkthrough wording and redundant paths. |
| `asd-sprint/SKILL.md` | Keep active detection, branch/ref safety, release recovery, user decisions, timing and phase advancement; shorten duplicated lifecycle examples. |
| `asd-stack/SKILL.md` | Keep variants, tech-reference verification and gates, outputs/handoff; shorten generic candidate and edit procedure. |
| `asd-sync/SKILL.md` | Keep classification, force/ownership approval, ledger and result contract; shorten repeated status explanations. |
| `asd-update/SKILL.md` | Keep self-hosting guard, preview, conflicts, migration order, protected paths and release checks; shorten operator narration and repeated workflow mechanics. |
| `asd-phase-{audit,cleanup,design,design-promote,design-review,impl,impl-review,impl-test,plan,pr,retro,scope}/SKILL.md` | Keep each discovery description and direct workflow pointer; these shims already carry only dispatch information. |
| `asd-design-system/html-assets.js`, `asd-update/update.js` | Keep executable validation, switch and diagnostic contracts; review emitted corrective text only, and shorten a repeated explanation only when the action remains clear. |
| `custom-common-rules.md` | Keep source ownership, file-edit method and Git Bash path requirement. Review duplicative framework vocabulary as owner-controlled. |
| `custom-coding-rules.md` | Keep zero deps, command/grant changes, localization, context cap and child Git preflight. Existing duplicate sync rule is an owner-controlled shortening candidate. |
| `custom-design-rules.md` | Keep project-specific design applicability and ownership guidance. Reuse shared design rules for general guidance. |
| `config.yaml`, `commands.yaml`, `context-ceilings.json` | Keep operational settings, zero-dependency commands and budget contracts. Comments describing supported values stay where they provide setting semantics. |
| `decisions-log.md`, `retro-backlog.md`, `stubs.md` | Keep recorded authority, history, dispositions and current debt. Review standing schema instructions only; retain applicability and link to the owner rather than editing historical entries. |

### Templates and embedded instructions

All template paths below are under `.asd/templates/`. Keep data fields, literal tokens, order, heading or anchor IDs, machine comments/markers and required omissions. Shortening applies to instructional prose and examples.

| Files | Specific disposition |
|---|---|
| `external-review/t_prompt-external-design.md`, `external-review/t_prompt-external-impl.md` | Keep manifest and input boundaries, floor/nitpick conditions, distinct rubric criteria, and exact verdict format. Shorten methodology and prose across each rubric; remove duplicated advice. Inline what the sandboxed process must see. |
| `external-review/t_review-report.md`, `external-review/t_review-scope.json` | Keep evidence/report structure, severity values, parser and manifest fields. Shorten placeholder comments that just restate the shape. |
| `t_AGENTS.md`, `t_CLAUDE.md` | Keep required reads, entry points and author/generated ownership. Shorten repeated project/rules navigation. |
| `t_accessibility.html`, `t_adr.html`, `t_concept.html` | Keep accessibility, decision, provenance and concept schemas. Shorten comments describing generic authoring work. |
| `t_prd.html`, `t_ux-spec.html`, `t_design-system.html`, `t_stack.html` | Keep draft/persistent differences, required fields and tokens, stories/check structures and applicable constraints. Shorten authoring examples and prose where a field label or canonical rule is sufficient. |
| `t_audit.md`, `t_research.md`, `t_sprint.md`, `t_plan.md` | Keep required headings and input/deliverable/decision shapes, including task ids and risk/verification grammar. Shorten examples and route directly to owning lifecycle for procedural detail. |
| `t_review.md`, `t_test-plan.md`, `t_manual-steps.md` | Keep findings and verdict syntax, suite/defect/area/entry evidence, and manual verification fields. Shorten comments that repeat the runtime policy. |
| `t_friction-log.md`, `t_retrospective.html`, `t_retro-backlog.md`, `t_reliability-checklist.md`, `t_decisions-log.md`, `t_stubs.md` | Keep ids, table formats, timing/empty rules and persistence ownership. Shorten format examples and incidental workflow instructions. |
| `t_subsystem.md`, `t_subsystems.md`, `t_c4-model.c4`, `t_c4-views.c4` | Keep registry and diagram syntax, identifiers and required outputs. Shorten duplicate instructions where the schema expresses them. |
| `t_tech-reference.md`, `t_pr-description.md` | Keep source and verification fields and conditional sections. Shorten author advice where the field itself states the requirement. |
| `t_custom-common-rules.md`, `t_custom-coding-rules.md`, `t_custom-design-rules.md` | Keep owner insertion sites and separation of concerns. Shorten introductory prose only if it duplicates the responsibility declaration. |
| `t_commands.yaml`, `t_config.yaml`, `t_design-md-delta.yaml`, `t_state.json` | Keep values, types, applicable defaults, schemas and migration compatibility. Shorten descriptive comments where the exact contract survives. |
| `t_html-shell.html`, `t_html-styles.css`, `t_html-tokens.css` | Keep asset/TOC/placeholder comments needed by authoring and validators, and the style and token definitions. Shorten non-binding authoring comments only. |
| `hooks/session-start.js`, `runtime.js`, `sync.js` | Keep messages that tell users or agents the current phase, next operation, failure and recovery, especially the hook's stable skill invocation. Shorten repetitive instructions where safe. Remove retired Codex quota registration code; keep executable matcher and schema contracts. |
| `migrations/{4.0.0,5.0.0,6.0.0,9.0.0,14.0.0,14.2.0,14.5.0,14.12.0}.js` | Keep versioned migration behavior and actionable warnings; executable history supplies compatibility rather than advice about agent reasoning. |
| `release-manifest.json`, `sync-state.json` | Keep machine data and schema/ownership interpretation. Update family and hashes with canonical changes. |

Historical sprint files and temporary outputs provide evidence, while their templates and current governing rules appear above. Generated provider views are checked for consistency with these sources.
