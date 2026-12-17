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

These are orchestrator proposals for content review. Scope approval covered the criteria for evaluating the rules. Rule wording edits already made on this branch are drafts pending the user's direction on those proposals.

Each row names source blocks by heading or subject. **Keep** preserves a contract or project decision. **Shorten** keeps its applicable rule and removes execution advice or repeated explanation. **Remove** applies to the specifically identified obsolete or duplicated material. Where a listed block mixes distinct requirements and advice, the parts have separate dispositions. Trace changed blocks back to the reviewed decisions.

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

## Providers.md advisor recommendations for approval

The advisor compared providers.md at commit 94d852cf, after the Terra and quota changes, with the local prose draft based on cd5c466d. Numbers in this sheet identify proposals for approval. Line references refer to the draft unless marked baseline. This consultation did not change provider rules.

The user approved this document's 50-item list. Item 10 retains the persistent-session requirement in AC-8. Existing mandatory reads in AGENTS.md remain authoritative. Review and approval of other documents are separate.

### Host and operation contracts

| No. | Block | Advisor recommendation |
|---|---|---|
| 1 | Introduction, line 3 | **Remove** the overview. The file title and mappings explain the purpose. State the semantic-operation rule once by its table. |
| 2 | Paths and ownership, 5–15 | **Shorten.** Keep real paths, the managed-block boundary, ownership of only the hook entry and actual hook invocation. Drop the explanation of why the skill trees differ. Ownership is not inferable from a filename. |
| 3 | Orphans, 17–19 | **Shorten.** Keep check and explicit apply target, ownership marker, force for edited orphans and preservation of unmarked files. Link the sync skill. Traversal and empty-directory cleanup belong to implementation. |
| 4 | Operation map, 21–33 | **Shorten.** Keep host mappings, Claude completion notification, fixed Codex role effort, and authorities for choices and Figma. Refer to the Codex stop operation exposed in the session. This session exposes interrupt_agent. Avoid treating one timeout limit as universal. |
| 5 | Choice tool and chat fallback, 35 | **Shorten with correction.** Preserve choices and selection rules, stable consecutive numbering, acceptance of an unambiguous numeric reply, waiting for missing answers and chat fallback on failed or unavailable delivery. The draft omits the explicit numeric reply rule from baseline line 47. |
| 6 | Web access, 37 | **Shorten.** Keep the key and modes, inheritance, grant equivalence and the distinction between validated configuration and unverified subagent enforcement. Refer to Core for untrusted data. Restrict the fetch limitation to configurable role grants, since the current web tool can open URLs. |
| 7 | Scout fallback, 30 | **Shorten.** The operation row only needs the condition for a local read command and the Scout role reference. Its definition owns the allowed operations. |
| 8 | File writes and stdin, 39 | **Shorten.** Retain file-edit operation for artifacts and stdin for process input. External Review owns the steps that prepare its prompt. |
| 9 | Reviewer grants, 41 | **Shorten with correction.** Distinguish host permissions from role policy. Account for both owned memory and the payload-named return file for internal reviewers. The wrapped subprocess has its own read-only boundary, and the wrapper returns text. Review Policy defines exact allowances. |
| 10 | Long tests, 43–45 | **Shorten.** Require the same invocation to survive the initial wait and make complete stdout, stderr and exit code retrievable. The advisor would permit an equivalent retention mechanism where available. AC-8 explicitly calls for a persistent session, so equivalent-mechanism wording needs a separate content decision. |
| 11 | Dispatch header, 47–49 | **Shorten.** Keep Claude maxTurns enforcement, advisory Codex budgets, and lack of an ASD turn cap for the wrapped CLI. Link the payload schema, interrupted dispatch and wave-sizing owners. |
| 12 | Emitted metadata, 51–53 | **Shorten.** Retain that Claude effort is emitted but not observable or enforceable through dispatch. Omit a general list that repeats agent frontmatter. |
| 13 | General liveness, 55–57 | **Shorten.** Refer to lifecycle for cadence, stalls and recovery. Remove the old verification date and blanket reread instruction. |
| 14 | Claude liveness, 59–63 | **Shorten.** Keep transcript path, STALL, exit 2, returns format and persistence validation, Monitor limits and rearming, fallback availability, and deadline greater than interval. A sentence is enough for unavailable progress signals. |
| 15 | Codex liveness, 65–67 | **Shorten.** Keep elapsed-budget monitoring in the absence of a progress signal and a reference to the session's stop operation. Remove the old issue number. |
| 16 | Figma authoring, 69–71 | **Shorten with correction.** Keep permission on the confirmed destination, skill prerequisites and file key plus node IDs. New files start from an approved drafts destination and receive their key after creation. Existing-file authoring receives the confirmed key. The draft conflates these inputs. |
| 17 | Model families, 73–86 | **Keep** the manifest mirror, alias-only frontmatter and render-time mapping. Remove the update explanation, which adds no rule. |
| 18 | External review routes, 88–90 | **Shorten.** Keep Claude → Codex CLI, Codex → Claude CLI by default, and opt-in Codex CLI via review.codex_profile. Distinguish wrapper model from wrapped profile model. External Review owns availability and outcomes. |
| 19 | Model quotas, 92–94 | **Shorten.** Keep the existing Codex failure path and named Claude alternatives, eligibility and preserved role/grants. Protocol owns retry count, logging and the separate subprocess exception. |

### Context grants

| No. | Block | Advisor recommendation |
|---|---|---|
| 20 | Bundle builder, 96–100 | **Shorten.** Keep CLI, role/phase/wildcard, base role for variants, path#heading, ordering and deduplication, and exit 1 without a write on unresolved references. Runtime consumes the JSON. |
| 21 | Orchestrator and standalone, 101–116 | **Keep.** These rows define phase and skill inputs. Move rare cases to a conditional grant only if trigger and required read remain explicit. |
| 22 | Advisor, 117 | **Shorten.** Keep named inputs, trust boundary, gate classification, scope and advice format. Drop the broad Signals table if the role itself retains its ABORT contract. |
| 23 | Scout, 118 | **Keep.** The grant already covers read limits, inputs and outputs concisely. |
| 24 | Researcher, 119 | **Keep.** Named inputs, evidence, project policy, read/write limits and return shape suffice. |
| 25 | Dev, 120 | **Shorten selectively.** Keep write and commit limits, project commands, required checks, return format and memory scope. Add conditional grants for memory fixes, stubs, tech refs, generation paths and self-hosting as applicable. Keep plan, impacted tests and autofix inputs reachable where Dev acts on them. |
| 26 | Tester, 121–124 | **Shorten selectively.** Keep authoring policy for the base Tester and command, scope, long-run and report contracts for execution. Variants share the base grant, so removing material also affects the author. Preserve the three phase-specific rows. |
| 27 | External wrapper, 125–127 | **Shorten.** Keep launch, subprocess limits, manifest, outcomes, result transformation and stalemate. Drop internal rubrics and internal coverage ledger from wrapper inputs. |
| 28 | Quality, 128–129 | **Shorten.** Keep correctness, acceptance evidence, severity, ledger, machine verdict and project standards. Use applicable conditional document/UI inputs. Keep Manual steps, Test plan and Input sources in implementation review. |
| 29 | Efficiency, 130–131 | **Shorten.** Keep complexity, cohesion, duplication, resource cost, relevant performance criteria, ledger and verdict. Remove full design and document templates from the default grant. |
| 30 | Combined, 132–134 | **Shorten.** Keep both rubrics and their phase applicability. Move implementation-only inputs to implementation review and bind UI and document refs to the review scope. |

**Dependency for 21–30.** Root AGENTS.md line 4 still requires every agent to read the full core.md, custom-common-rules.md and language-policy.md. Narrower bundles do not replace those reads. Any change to that requirement is a separate proposal.

### Conditional reads and grants

| No. | Block | Advisor recommendation |
|---|---|---|
| 31 | Entry, resume, rollback and closure, 139–144 | **Shorten with correction.** Separate Workflows at entry, state/timing recovery at resume, Re-run and applicable resets on rerun or rollback, PR phase for merged-unclosed or release retry, Sprint immutability for closure, and Git policy for a dirty tree. Restore rollback and release retry triggers. |
| 32 | Gate and criterion cost, 145 | **Keep** exact triggers. Gate class uses Gate inventory; scope amendment and review cap use criterion cost; amendment also uses Scope amendment and its reset rules. |
| 33 | Dispatch and recovery, 146 | **Shorten.** Attach each read to its event: payload at launch, active-host liveness, recovery according to owner, launch quota and advice relay only when applicable. |
| 34 | Friction, 147 | **Shorten.** Name both triggers, before logging an F-N and before analyzing it in retro. The single-word label does not specify when to load it. |
| 35 | Paths, registry and provenance, 148 | **Shorten with correction.** The enabled map owns common paths. The disabled map overrides flat persistent destinations only. Preserve registry-change and provenance/canonical-status triggers. |
| 36 | Self-hosting, 149 | **Shorten.** Read it before infrastructure writes and before deriving delegated write scope for infrastructure. Its use is conditional on the affected surface. |
| 37 | Findings, UI and technical references, 150–152 | **Shorten.** Keep classification, authoring conditions for inline design fixes, conditional UI grants, and technical-reference policy before both adding and approving a reference. |
| 38 | HTML, 160 | **Keep.** User-facing HTML uses shell policy. Inline authoring or migration also needs provenance, representation and responsibility. |
| 39 | UI roles and baseline, 161 | **Keep.** Recipient roles, UI trigger and concrete inputs.ux input define the grant. |
| 40 | Inline design and tokens, 162–163 | **Shorten.** Preserve Lite promotion, project design rules, token decisions and the exact standalone-mockup authoring section. |
| 41 | Remote design modes, 164–165 | **Shorten.** Keep effective modes and separate phase/recovery conditions. Figma includes reconciliation and inline fixes. Claude Design includes deferred publication at promotion. |
| 42 | Advisor and Researcher, 166–167 | **Shorten.** Advisor gets named paths and its bundle, gate grants for classification only. The orchestrator reads the Researcher section; Researcher gets named inputs and its bundle. Codex read-only limits are role policy. |
| 43 | Conditional grant paths, 154–167 | **Keep** unambiguous repository-relative paths or one explicit base for the table. The prior table's base label does not apply here, and payload readers must resolve the references. |
| 44 | Tool policy, 169–171 | **Shorten.** Keep role, phase grant and owned memory boundaries plus QUESTION naming the contradiction and the reviewer carrier. |

### Variants and routing

| No. | Block | Advisor recommendation |
|---|---|---|
| 45 | Variant generation, 173–175 | **Shorten.** Keep allowed fields, suffixes, shared body and grants, collision check and the base name for standard. Agent frontmatter and README already own/mirror specific assignments. Preserve Terra if that assignment is restated. |
| 46 | Tester runner, 177 | **Shorten with correction.** Keep both triggers: terminal full suite or an impacted rerun without test changes. First failure lines, red-run handoff and HEAD log are recovery inputs. The draft broadens runner eligibility. |
| 47 | Routing CLI and inputs, 179–184 | **Keep.** Preserve file/stdin, types, defaults, required keys, risks array, same-task priorTier, new fix ID and fail-closed invalid input. It is an executable interface. |
| 48 | Routing results and log, 186 | **Keep.** Preserve result fields, raiseEffort → raise_effort, calculated resolved_model, task-state key and risk/via log contract. Runtime does not persist these for the caller. |
| 49 | Risk, evidence and effort, 184 and 188–195 | **Shorten.** Keep risk classes, reserved values, evidence for mechanical routing, separate review-fix risk and state updates on raiseEffort. Claude may increase effort; Codex named role effort remains fixed. Lifecycle owns the declaration and runtime owns tier calculation. Substantive changes can carry change risk in Markdown. |
| 50 | Bare command, reason precedence and review independence, 197 | **Remove** the manual restatement of the algorithm. Require the caller to use execution, tier and reason, and assess review independently. Runtime requires both an empty risk array and no failure after the correction attempt before returning a bare command; the draft's free-text shortcut is ambiguous. |

## Disposition validation

The user approved the provider, protocol and checkpoint reviews individually, then delegated approval of advisor recommendations on all remaining files. The audit inventory above remains the basis for unchanged files and unchanged sections. Three final advisor passes checked the paused drafts against it.

- Rule sources — Core keeps the independent Workflow entry, explicit authority, mandatory reads and non-inherited context. Artifact Layout retains approved-only HTML token deltas. Code Style retains public/exported member documentation, deliberate nondeterminism and exact regression evidence. Design rules retain structured evidence, admission criteria and verification. External Review keeps path-only scope, wrapper return and orchestrator persistence. Git, language, review, lifecycle and UX rules retain permissions, literals, hard conditions, recovery and mandatory checks. Project-owned rules and recorded settings remain in force. See 28dc7690.
- Workflows and standalone skills — Keep phase, write and recovery contracts. In particular keep the Audit mechanical skip, interrupted Scope re-entry, the enabled PRD gate, Figma recovery before publication, one route per included stub, compatibility ordering and settings defaults. The default internal reviewer context keeps the shared scope map and External Review enablement; external-only preflight reads are conditional. See 0110cf37 and c10bca68. The phase shims, workflow JSON, hooks and historical migration logic already express required interfaces and remain in force.
- Role definitions and templates — Retain permissions, proof, scope, rubric identifiers and exact results. The actual wrapped prompt receives the caller's floor; the wrapper returns findings for persistence to filter and record. Keep the scope-manifest slot, machine formats, authoring metadata and asset structure. Remove repeating prose from the changed templates; keep the other 32. See d0319609 and 505fa56b. Integrated tests enforce the literal rubric-composition, trailer and retro choice contracts.
- Implementation review — Restore the comment rule for Tester when authoring or editing tests. The command-only Runner retains its existing context. Check the two prompt slots and the wrapper's parsed input independently of prose layout. See 67747fff and ac85b47c.
