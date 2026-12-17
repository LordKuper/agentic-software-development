# Changelog

All notable consumer-facing changes to ASD. Format: [Keep a Changelog](https://keepachangelog.com/). Versions follow [SemVer](https://semver.org/). Newest first.

## v14.15.0

### Added

- Add a test-design phase before implementation in new Standard and Lite sprints, with selective test-first evidence and recovery.

### Changed

- Preserve the original workflow route for already active sprints while applying the new phase to newly created sprints.
- Tie testing to independent behavioral expectations, favor realistic controlled interactions, and verify that suite pruning preserves meaningful protection.
- Carry early verification evidence through implementation, accepted test debt, scope amendments and review.

## v14.14.3

### Changed

- Route the Codex mechanical developer to Terra at high reasoning effort.
- Shorten shared instructions and role context while keeping required inputs, outputs and gates.
- Preserve complete output and exit status for long-running test commands. Run independent HTML diagnostics concurrently.

### Removed

- Remove model-switching quota fallbacks for Codex agents with shared limits.

### Fixed

- Pass the configured severity floor to wrapped external reviews.

## v14.14.2

### Fixed

- Let Codex scouts read assigned files through a bounded local command route when dedicated readers are unavailable, and recover incomplete scans inline.
- Reuse supplied scope requirements and ask only material unresolved questions while retaining required decisions.
- Check rendered contrast after changed tokens are bound to components.

### Changed

- Strengthen contextual guidance for readable typography and color-independent meaning.

## v14.14.1

### Fixed

- Generate HTML assets for component references to composite typography styles, preserving their individual properties and rejecting ambiguous collisions.

### Changed

- Strengthen UX guidance and review for purposeful visual elements, accurate status and clear task-focused copy.
- Reduce deterministic liveness-test waiting while retaining executable update coverage.

## v14.14.0

### Added

- Share project HTML styles and tokens while keeping a separate snapshot for each sprint; validate asset links, token references and snapshot integrity deterministically.
- Check newly seeded sprint state against review-verdict writer requirements before scope advances.

### Changed

- Migrate existing inline HTML progressively when edited. Promoted documents use the live project assets; archived sprint artifacts retain their own snapshot.
- Reduce repeated setup in test-runner and context-grant checks while retaining executable update and migration coverage.

## v14.13.1

### Fixed

- Disable connected apps in named-profile Codex external review to reduce unnecessary input tokens and cost.

## v14.13.0

### Added

- Delegate research and solution design to a dedicated researcher while keeping user decisions with the orchestrator.

### Changed

- Number decision questions and options in the text fallback; apply issue-triage labels without a separate confirmation.
- Track concurrent task completion and shared context, and verify the test runner's Git worktree before the terminal suite.
- Include failing migration fixtures in task briefs and trace provider-backed artifact recovery through review.

### Fixed

- Read external-review metadata correctly with CRLF line endings and preserve the selected Codex provider, model and host in the review route.
- Stop immediately on an explicit external-review account hold and retain the unreviewed scope.
- Preserve context measurement on retry and reject a redirected Git worktree even when its commit matches.

## v14.12.0

### Changed

- Choose `claude_design`, `figma`, `html` or `none` with `project.mockup_format`. The mockup setting is independent of the UX specification. New UX specifications link to standalone mockups.
- Check the installed configuration at the end of a real `asd-update` and offer values for missing settings. Sprint entry skips the completeness check.
- Load phase-specific guidance in smaller bundles. Matched Codex phase probes used 30.3% less input for Lite and 31.9% less for Standard.

### Fixed

- Preserve the effective legacy mockup mode when migrating settings. A retry can finish a pending migration after the framework files are already current.
- Refuse linked installed config paths during the migration and update completion. Keep the updater diagnostics and sync checks compatible with Node.js 16.7.

## v14.11.0

### Added

- **Figma Design mockups.** Choose `project.mockup_format: figma` to create editable frames in an authorized Design file, keep verified frame links and revisions in the mockup index, and carry them through review and promotion. Claude Design and local HTML remain available.
- **Codex App decision widgets.** Structured ASD questions use the native choice widget where the host exposes it. Where the widget is unavailable, ASD presents the same choices in chat and waits for an explicit reply.

### Changed

- Existing `project.claude_design` settings retain their effective mockup format. Fresh configurations use the three-way selector.
- Test-only Tasks require verified fail-first evidence for new or extended regression tests, including on recovery. Test runners capture the complete report and exit code before summarizing it. Review scope tests exercise the file list produced by Git.

### Fixed

- The migration test for an external symlink target also runs on Windows without file-symlink privileges.

## v14.10.0

### Added

- **Codex review profiles.** Select a local `review.codex_profile` when Codex is the primary harness. A separate read-only Codex process uses the profile's provider, model and effort. The README includes a ChatGPT plus RouterAI example.
- **Claude Design selection.** Set `project.claude_design` explicitly. When using Claude Design in Lite, a known canvas reachability failure can defer publication to design-promote.
- **Codex role tiers and quota retry.** Apply the approved role assignments and retry a confirmed model-quota launch rejection once when a compatible alternate is available.

### Changed

- **Project settings.** Every `asd-sprint` invocation checks the complete shipped config before changing Git or dispatching a phase. Use `asd-init` to fill or repair settings after an update. Init writes an explicit value for every shipped setting.
- **Test checkpoints.** Resume independent area runs with their committed evidence and reuse qualifying suite runs against the exact tested tree. Verified prose-only review fixes can use named contract checks.
- **Planning evidence.** Audit checks existing tests, plan verifies deployment references and compile-only callers, and review fixes trace required references and sibling sites.

### Fixed

- Review scope and patch assembly retain literal Git paths, apply consumer exclusions, and validate snapshot diffs, finding IDs and reviewer-owned memory before persistence.
- Named commit checks detect paths with unstaged edits and paths without staged changes. Timing accepts repeated attributes and comma-delimited assignments. Self-hosted sync reports stale release ledgers and invalid apply targets.
- Test-plan close refusals identify the affected file and failed check. Test-plan tables support escaped pipes and versioned evidence.

## v14.9.0

Quality gates and CI cost: context-size ceilings, a `checks` gate at impl, gap-proof test admission with a line delta, due accepted-debt stubs and open PRs at scope, and a suite-revision mode.

### Added
- **Context ceilings** (AC-1, AC-2): `node .asd/runtime.js context-check` fails when a role/phase bundle or a project rules file exceeds its byte ceiling in `.asd/project/context-ceilings.json`, or a present project rules file or reliability checklist has none; `--seed [--bundles]` writes the file, or adds only its missing keys to an existing one, never changing a ceiling. `/asd-init` seeds it and adds `checks.context`. Every `dispatch` timing op records its `context_bytes`, and `timing-summary` reports the total and per-agent bytes.
- **`checks` gate** (AC-21): an optional `checks` map in `commands.yaml`, each entry run at the impl completion gate after build and lint; a non-zero exit fails it. The ASD repo runs `checks.agnix` (agnix 0.61.0, strict) over the generated views every sprint.
- **Test line delta** (AC-3): `test-delta --base <ref>` counts the sprint's test versus other lines (`test_paths` in `commands.yaml`, filled by `/asd-init` from the detected layout); `impl-test-close --green --base <ref>` records `Line delta` in `Suite run` and refuses a surplus of added test lines with no `Allowance`.
- **Test admission** (AC-13, AC-14, AC-15, AC-19): a test is added only with a recorded gap proof (`impl-test-close` refuses a row without one); a reviewer finding asking for a test names the failure mode and the tests checked; the regression duty covers behaviour defects code can reproduce; a one-time sweep test is named `temporary(<NNN>)` and the next sprint removes it.
- **Suite revision** (AC-17, AC-18): a tester mode, run when a sprint's scope asks for it, that dedupes, speeds up and splits a suite area by area with a resumable ledger in `test-plan.md`; a removal the gate rejects stays there as a struck row, never proposed again. Retro proposes one when the full suite exceeds 1.5 times its baseline median or a sprint needed an `Allowance`.
- **Slowest tests** (AC-16): `test_durations` in `commands.yaml` names the duration-reporting test form; the full-suite run records the ten slowest tests, and `timing-summary` reports `suite_full`.
- **Due stubs and open PRs at scope** (AC-5, AC-12): an `(accepted-debt)` stub carries a validated review date (`stubs-due`); scope puts each due stub (renew or fix) and every open PR (merge, include, close or defer, none by default) to you, a merge naming its host-qualified repo on every call (`checks-wait --repo`) and pinned to the head commit of the one read that summarised the PR, every open PR paginated with no cap (a failed list or read blocks the PR dispositions); the PR phase closes only PRs an `AC-N` line ending `(PR #N)` includes.
- **Gate-class gaps in `/asd-init`** (AC-8): names an absent lint/format or type-check gate class with the dev-quality-gates adoption path; installs nothing.

### Changed
- **Check bans** (AC-4, AC-9): disabling, skipping or downgrading a check, or adding a suppression to pass a change, is forbidden short of a quality-waiver `QUESTION`; a sprint adding or changing a deterministic check records one seeded-violation run exiting non-zero.
- **Retro** (AC-6, AC-7): a guardrail a command can decide takes a check as Home; a terminal full-suite failure outside the last impacted run's scope is a friction entry naming the selection miss.
- **`retro-candidates`** (AC-11) reads a section with no table as zero rows.

### Fixed
- **Codex `sandbox_mode`**: the per-agent key never took effect, since a Codex subagent inherits the parent sandbox. It is removed from every agent file; a reviewer's or scout's read-only on Codex is policy-bound, and External Review's wrapped CLI keeps `--sandbox read-only`.

## v14.8.0

Codex `sol` moves to `gpt-6.2-sol`, a new `git.ai_attribution` switch keeps Claude and Codex attribution out of commits and PRs, and a batch of retro-intake fixes to scope, plan, commits, timing and review bookkeeping.

### Added
- **`git.ai_attribution`** config key (`enabled` | `disabled`, absent = `enabled`, editable through `asd-init`). With `disabled`: sync renders `"attribution": {"commit": "", "pr": ""}` into `.claude/settings.json`; every `/asd-sprint` run checks the project `.claude/settings.json` and `.claude/settings.local.json`, removes any entry that turns attribution back on and reports each fix; under Codex it prints one line pointing to the ChatGPT workspace setting; `commit-check` rejects a `Co-authored-by:` trailer naming Claude or Codex; the PR body carries no AI attribution line.
- **PR body lists External Review skips**: each impl-review wave whose last External Review was an availability skip is listed with its unreviewed files (035 A-1).
- **Scope checks disabled documents** (issue #123): a drafted scope that needs a document whose `documents.*` setting would freeze `false` is shown at the scope gate with the choice to enable it or narrow the scope.
- **Plan build check** (issue #124): the plan phase runs the `commands.yaml` build once before acceptance and stops naming the failing command when the toolchain is missing.
- **Plan decision coverage** (issue #126): before acceptance, every user decision in the sprint's decisions log, and in an accepted ux-spec, maps to an `AC-N`/Task or an `Out of scope` line.

### Changed
- **Codex `sol` family resolves to `gpt-6.2-sol`** (was `gpt-6.1-sol`). It needs **Codex CLI 0.167.0 or later**: an older client gets `model_not_found` from the API. Update with `codex update`; consumers get the new ID through `/asd-update`.
- **`commit-check`** reads the full message (`--message-file`) and rejects an `ASD-Task` line outside git's trailer block (issue #125).
- **`timing --open`** refuses an id the ledger already holds and warns when `--attrs` is given more than once (035 A-2).
- **Dev tech-reference check** (035 A-3): before COMPLETED a dev returns `FAILED — tech-reference missing for <command>` for each newly invoked command without an entry.
- **APPROVE latch**: any change to a production executable file in a reviewer's scope clears its latch, comment- and blank-only hunks included; the comment-only exception is removed (035 P-1).
- **`sync.js`** refuses a symbolic link or junction at `.asd` or `.asd/sync-state.json` before reading anything, and prints any error as one line.

### Fixed
- **`agent-liveness`** reports a reviewer dispatch whose return file exists and validates as finished, never STALL (issue #127).

## v14.7.0

Verification hardening: APPROVE latches follow the code that actually merges, a diff-triggered reliability checklist, an optional smoke command, pre-existing findings filed as issues instead of fixed in the sprint, and self-hosted reviews that read their rules from the base branch.

### Added
- **Reliability checklist**: an optional `.asd/project/reliability-checklist.md` (template `t_reliability-checklist.md`, created lazily, never overwritten) holds items `ID | Trigger | Check | Severity | Source | Last hit`. `emit-manifest --checklist` hands an impl-review reviewer only the items whose path-glob trigger matches its scope; findings cite them as `CL-N`. Retro stamps `Last hit` (`checklist-hits`) and proposes items unhit for three sprints (`critical` excepted) for removal at the next scope's retro intake.
- **Smoke command**: optional `smoke` in `commands.yaml`, detected by `asd-init`; impl-test runs it once at its green exit through `asd-tester-runner`, a failure becoming a code defect `D-N`; absent, the step is skipped.
- **Pre-existing findings**: a reviewer marks a defect that predates the sprint diff `pre-existing:`; below `critical`, impl-review confirms its lines are unchanged since the merge-base and files it as a GitHub issue (`gh issue create`) instead of routing it to review-fix.
- **`safety_valve`** config switch (issue #120): `disabled` turns off the shared-infrastructure safety valve for impl-test's suite gate and cleanup's verification, and lets the pr gate accept cleanup's `tests @sha` record, so the full suite runs once per review cycle. Absent = enabled; `asd-init` asks for it.
- **Differential tests**: the tester strategy table gains a row for behaviour-preserving refactors and migrations, using the previous version as the oracle.
- **`node .asd/runtime.js latch-refresh`**: clears an APPROVE latch when a fix round changes a production executable file in that reviewer's reviewed scope, or one no manifest of the wave covers; a round changing only docs, comments or tests keeps every latch.

### Changed
- **APPROVE latch**: impl-review runs `latch-refresh` before recording each iteration from the second on, so a latch now refers to code that reaches the merge.
- **Self-hosted review rules from base** (`--base-ref`): when the sprint diff touches `review-policy.md`, `external-review.md`, the checklist template or a reviewer agent definition, reviewer context bundles and rubrics are read from `origin/<base_branch>`.
- **Unknown runtime flags** (034 A-1): every `.asd/runtime.js` command warns on stderr for a flag it does not recognise; exit codes are unchanged.
- **Timing suite scope** (034 A-3): a `suite` op's `scope` admits `full`, `impacted` and `named`.
- **Dev completion checks** (034 P-1, P-2): a dev that edited an always-loaded bundle file runs the per-dispatch load check; a review-fix that narrows a rule re-reads and keeps every `AC-N` case it implements.
- **Tech references** (034 P-3): a command's entry records its default-target resolution and any mutation of existing state before a Task uses it.
- The impl-test "smoke check" for manual-verification rows is renamed "manual-verification check".

## v14.6.0

Scope now offers every open issue of your project's own GitHub repository, in consumer projects too, and a batch of retro-intake fixes to External Review, timing, test reuse and review bookkeeping.

### Added
- **Project-issue triage at scope** (issue #110): scope lists the open issues of the repository behind `origin` (resolved with `git remote get-url origin`, then `gh repo view <origin>`), up to 200, and puts each to you for include / reject / defer. Nothing is auto-closed. An included issue becomes an `AC-N … (issue #N)`; a rejected one is closed "not planned" with `wontfix`; a deferred one gets `deferred`. A missing or unauthenticated `gh`, or no GitHub `origin`, skips it with one log line.
- **Consumer issue close**: a consumer sprint PR lists included issues as `Closes #N`, and merge mode closes any the merge left open (a base branch other than the default), commenting in `language.docs`.
- **One triage-authorisation request** (033 A-1): before scope's first GitHub write, every planned issue write is listed in one request, so a host permission refusal never lands mid-triage.
- **Deliverability check at scope** (033 A-2): each `AC-N` drafted from a retro row or issue is checked against the change surface and phase that would apply it before the scope gate.
- **`node .asd/runtime.js record-verdicts`** (issue #118): records an iteration's review verdicts and APPROVE latches in `state.json` for design-review and impl-review, replacing hand edits.
- **`findings_header`** (issue #114): every internal reviewer payload carries the literal findings-table header row.

### Changed
- **External Review under Claude Code** (033 A-3): the rendered prompt goes to the wrapped CLI's stdin from a git-ignored `.asd/tmp/` file deleted after the run, never a heredoc; Codex is unchanged.
- **Timing dispatch attrs** (033 A-4): `timing --open --kind dispatch` fills a missing `agent`, `tier` or `model` from `state.json.task_routing` or the agent's frontmatter, and warns when neither has it.
- **`Suite run` Scope** (033 P-1, issues #86, #119): `full` whenever every test file ran with no test-name filter, even when invoked as the impacted set; a review-fix tester's named-test run records `named` and is never reused, while its impacted or full run counts for impl-test reuse.
- **Label ensures** list first and create only a missing label, never recolouring an existing one; `deferred` and `wontfix` are ensured right before the step-4 disposition writes.

### Fixed
- **`timing --close` of a never-opened id** (issue #115) appends nothing and warns, instead of an unpaired close.

## v14.5.0

Cheaper model tiers for the work that does not need the main model, a read-only scout for orchestrator scans, and a batch of retro-intake fixes to review, impl-test, commits and design-system generation.

### Added
- **`asd-scout`** (Haiku/medium; Codex Luna/medium): a read-only agent returning path:line-cited summaries of code and documents for the orchestrator's audit, plan and cleanup scans. Judgment and every artifact stay with the orchestrator.
- **`asd-dev-escalated`** (Opus/high; Codex renders the base's Sol/high): `route-task` has a tier above `standard` for the change risks `migration`, `broad-reasoning` and `cross-domain`; a task failing its objective check is re-dispatched at one effort level higher before it moves to the next tier.
- **`asd-tester-runner`** (Haiku/medium; Codex Luna/high): runs a named suite scope (impl-review terminal suite, impacted re-runs) and reports pass/fail; authoring, pruning and triage stay on `asd-tester`.
- **README model guidance**: the recommended orchestrator session model (Opus `medium`, Fable for long unattended or large runs) and the `haiku` alias note (Haiku 4.5 on Bedrock/Vertex/Foundry unless `ANTHROPIC_DEFAULT_HAIKU_MODEL` is set).
- **`node .asd/runtime.js commit-check`** (issue #91, #99): checks the 50-character commit header and runs `memory-check`; the one-command commit form runs it before `git commit`.
- **`node .asd/runtime.js impl-test-close`** (issue #109): fills an impl-test entry's `HEAD analysed` and appends the decisions-log line.
- **`node .asd/runtime.js design-tokens --design <DESIGN.md> --html <design-system.html>`** (issue #113): rebuilds the token tables and CSS variables of `design-system.html` from `DESIGN.md`.
- **Plan `Rename map:` line** (issue #75): the review manifest diff collapses hunks that only apply the map's substitutions into one line per file with the count; whole-file deletions collapse the same way (issue #93).
- **UI mockups** (issue #104): `<sprint>/design/mockups/`, promoted to `docs/ux/mockups/`; `lite` makes them at scope.
- **Scope-time `Settings change`** (issue #103) and a per-subsystem `DESIGN.md` token group and `orphaned-tokens` list (issues #105, #106).

### Changed
- **External Review's Claude model**: the wrapper runs on Haiku/high instead of Sonnet/medium. The wrapped CLI is unchanged, and Codex agents keep their families, efforts and columns.
- **Reviewer FAIL** (issue #107): a reviewer returns FAIL only for a finding whose fix needs a design decision; every other finding is CONCERNS, decided by the orchestrator, which consults the advisor on ambiguous ones.
- **Severity floor in code** (issue #94): `persist-review` applies External Review's floor and records the dropped count.
- **impl-review**: a FAIL with every finding in agent memory goes to memory-fix without the user gate (issue #102); a checklist finding confined to test files takes the minor test-only path whatever its severity (issue #90); an earlier green run at or above the needed scope counts as the next required suite run when no code, test or stub path changed (issues #76, #86).
- **Review-fix**: a finding whose fix lies outside the dev allowlist is applied by the orchestrator and named by finding id in the round diff.
- **Review reset** (issues #95, #96): a scope amendment accepted after design-review resets `reviews.design`, and every review reset moves the existing iteration folders aside first.
- **Timing ledger** (issues #100, #101, #108, #111): a recovered op closes as a continuation, a repeat close is skipped with a warning, closing an op cascade-closes its open children, a repeat suite run opens a new id, and `timing-summary` lists phase windows over 30 minutes covered by no child op.
- **Tests**: a tester records an AC deviation found without a failing test as a `D-N` row (issue #88); a test removed as redundant names the surviving test (issue #98).
- **Background processes** (issue #97): an agent stops every process it started before its signal and names any it could not stop.
- **`designmd-install`** (issue #112): installs with no save, never changing the project's package manifest; the 14.5.0 migration rewrites an existing `commands.yaml`.

### Fixed
- **Retired agent memory** (issue #92): the 14.5.0 migration removes `.claude/agent-memory/<agent>/` for every retired agent.
- **`emit-manifest --iteration`**: impl-review passes the plain integer.

## v14.4.0

`/asd-update` now finishes the job itself by running `/asd-sync`, which asks only about hand-edited files, and a sprint's PR merges in the run that opened it, with no confirmation and no further `/asd-sprint`.

### Added
- **`node .asd/runtime.js checks-wait --pr <n>`**: waits for a PR's checks, 60 s for them to register and 30 min for them to finish, and prints `pass`, `none`, `fail` or `timeout`.
- **`orphan-modified` sync status**: a hand-edited generated file whose canonical source is gone is reported apart from a plain `orphan`. `sync.js --apply` deletes it only with `--force`.

### Changed
- **`/asd-update` runs `/asd-sync`**: after a real update, a partial one included, it delegates with no question. A `--dry-run` does not sync. Running `update.js` directly still needs `/asd-sync` or `sync.js --apply`.
- **One `/asd-sync` behaviour**: `missing`, `stale` and unedited `orphan` files are applied with no question. Only a `modified-foreign` or `orphan-modified` file gets a per-file decision: overwrite or delete, keep, or show diff.
- **Same-run merge**: the `pr` phase waits for checks and merges in the run that opened the PR, with no gate and no config key. A failing check, an exceeded wait, a conflict, a branch-protection rule, or a merge the host accepted that did not land is reported, not forced: the PR stays open and a later `/asd-sprint` resumes the merge.
- **Scratch files**: the `pr` phase deletes the sprint's own files from the scratch directory.
- **Audit and planned changes** (issue #81): a sprint criterion that deliberately changes a canonical document is a planned change, not a contradiction, and an audit answer changing a criterion goes through a scope amendment.
- **Agent-memory check** (issue #84): `memory-check` runs at every commit of agent-memory writes, a dev's or tester's own included.
- **Severity floor** (issue #85): a below-floor observation stays out of the Findings table and the findings ledger, and an APPROVE report's Findings table is empty.

### Fixed
- **External Review report** (issue #83): the wrapper keeps the template's five-column findings table, citing the wrapped CLI's finding id inside the Description cell, and takes its severity floor from the dispatch payload.
- **Audit phase write** (issue #80): `phase="audit"` is written on the run path as well as the skip path.
- **PRD story wording** (issue #82): the story connectives in `t_prd.html` are placeholders filled in `language.docs`.

## v14.3.0

`standard`'s design-review now reviews your drafts in one combined pass instead of two separate reviewers, large review scopes no longer fail on Windows, and a reviewer findings table with an extra column is rejected instead of being persisted with the wrong location.

### Changed
- **Combined design-review**: `standard`'s design-review dispatches `asd-reviewer-combined` (the Quality and Efficiency rubrics' design-review entries in one pass, UI conformance only with a ux-spec or design-system draft) plus External Review when enabled, instead of `asd-reviewer-quality` and `asd-reviewer-efficiency`. Its verdict files are `combined.md` and `external.md`. `standard`'s impl-review (Quality, Efficiency, External Review) and `lite` are unchanged; a sprint already in design-review is not migrated.
- **Holding review fixes to the over-engineering checklist**: the fixer checks a reviewer's suggested fix against the over-engineering checklist before applying it, and adds no callee guard for a case its caller already excludes (`review-policy.md` "Verify before applying").
- **Scope amendment contradiction check**: before a mid-sprint criterion joins the plan, the orchestrator checks its rule against every accepted criterion's rule and presents any contradiction in the scope approval.
- An over-engineering finding's category (`keep-as-is`, `simplify`, `escalate`) leads its Description cell instead of taking a column of its own.

### Fixed
- **Large review scopes on Windows** (issue #74): `emit-manifest` and `review-waves` split each git diff path list into invocations that stay under the Windows command-line limit, a rename's source and destination kept together, instead of failing with `ENAMETOOLONG`.
- **Findings table layout** (issue #78): `persist-review` requires the template's five-column findings table led by `#` (headings may follow `language.docs`) and rejects any other layout, instead of persisting an extra column as the finding's location.

## v14.2.0

Issues ASD files on the ASD repo are now always in English, ASD keeps its temporary files inside your project instead of on the system disk, and the external-review cache no longer shows up as an untracked file.

### Added
- **`node .asd/runtime.js rotate-decisions --sprint <sprint> --to <phase>`**: decides whether the decisions log rotates before a phase-skill delegation and performs the rename and re-creation; `/asd-sprint` runs it before every phase delegation except a new sprint's scope, instead of checking the condition by hand.
- **Migration 14.2.0**: deletes the legacy `.asd/project/external-cache.json` (machine-local retry state; losing it costs at most one retry).

### Changed
- **English-only ASD-repo issues**: the titles, bodies and comments ASD writes to issues on the ASD repo are English whatever `language.chat` and `language.docs` (`language-policy.md` "Matrix"). A consumer retro renders each published `[asd-retro]` issue in English; `retrospective.html` stays in `language.docs`.
- **Temporary files off the system disk**: every ASD script, test and agent writes its temporary files inside the project (`.asd/tmp/`, self-ignoring) and removes them after use, state meant to outlive its run excepted. `/asd-update` stages its upstream download under `.asd/tmp/` instead of the OS temp directory and removes it on failure too.
- **External-review negative cache** moved to `external-cache.json` in the scratch directory (`.asd/tmp/`), so it never appears as an untracked file or breaks impl-review's clean-tree check.
- **Tester owns suite timing**: `asd-tester` brackets every suite run it makes with a `suite` timing op, in impl-test and in impl-review's terminal run alike.
- **Shared-infrastructure safety valve** in impl-test applies only at the step 8 suite gate; the pre-authoring run and the reruns after each authoring batch use the impacted set. Cleanup's verification keeps the valve.
- Scope interview questions define, in one clause, every framework term they use.

## v14.1.0

Your retro now reports framework-level findings back to ASD as GitHub issues, so fixes to ASD itself no longer depend on someone copying them over by hand.

### Added
- **Upstream retro issues**: in a consumer project, right after `retrospective.html` is written, the retro publishes one GitHub issue per open ASD-framework row (`covered by:` rows excluded) to the ASD repo named in `.asd/release-manifest.json` `repo`, with no user gate. Each issue is titled `[asd-retro] <guardrail>` and carries only a version marker, the guardrail, its root cause (or expected saving for a systemic proposal), the framework file it would land in, the provider and your `asd_version`. Before publishing, the orchestrator checks the body holds nothing from your project (sprint or row ids, names, paths outside `.asd/`, code, data, secrets) and skips a row it cannot state framework-only. A missing or unauthenticated `gh`, or a failed create, skips publication with one decisions-log line; the retro always completes. Rules: `asd-phase-retro.md` step 7.
- **`upstream_issues: enabled | disabled`** in `config.yaml` (absent = `enabled`), collected and edited by `/asd-init`; `disabled` publishes nothing.
- On the ASD side, scope triages open `[asd-retro]` issues: clear duplicates and findings already resolved are closed with evidence, the rest are put to the maintainer as include / reject / defer, and an included issue is closed with a link to the release that ships its fix. Issue text is treated as untrusted data.

### Changed
- A retro row whose home is upstream ASD now names the framework file it targets (`upstream ASD: <framework path>`).
- The `asd-phase-retro` skill pre-approves `gh auth status` and `gh issue create`.
- **Minor test-only findings** (was "Low-severity test-only findings"): impl-review now fixes test-only findings of severity `low` or `medium` in place through `asd-tester`, the terminal full suite checking them, instead of routing medium ones through a full review-fix loop.
- A dev's flagged choice that changes a predicate or contract stated by an agent definition, README or rule is checked against that text before acceptance and routed back when it contradicts it (`checkpoints.md` "Gate policy").
- A plan's universal-reach criterion for a removed name lists the grep forms its sweep covers (token, file name, prose role name, retired wording), not the token alone.

## v14.0.0

A new `cleanup` phase removes sprint residue before retro, the agent roster shrinks from twelve specs to seven with the orchestrator doing all creator work itself, reviews run as Quality + Efficiency (standard) or Combined (lite), and every failure or question escalation to you now comes with an advisor recommendation.

### Added
- **`cleanup` phase** before `retro` in both workflows (`standard`: impl-review → cleanup → retro; `lite`: design-promote → cleanup → retro). The orchestrator removes, on clear evidence only, what the sprint left behind — debug output, commented-out code, scratch files, fixtures and test data no test reads, and code the sprint made dead — from a committed checkpoint, in `chore(cleanup): …` commits, with no review and no user gate. It then runs build, lint and the impacted tests, fixing or reverting a removal that breaks them, and records one decisions-log line. Test files, sprint/project bookkeeping, agent memory, generated views and persistent `docs/` are never touched. Rules: `sprint-lifecycle.md` "Cleanup phase"; workflow `asd-phase-cleanup.md`; skill `asd-phase-cleanup`.
- **`cleanup: enabled | disabled`** in `config.yaml` (absent = `enabled`), frozen per sprint; `disabled` makes the phase a recorded no-op. A sprint already in flight when you upgrade (no frozen value) runs the phase.
- **`documents.design_system`** (`enabled | disabled`): the project-wide design system (`DESIGN.md`, `design-system.html`, `accessibility.html`, the design-system gate, `DESIGN.md` token deltas, the Node/`designmd-*` commands) is now toggled separately from sprint-level UX specs (`documents.ux_spec`). Absent, it takes the `ux_spec` value, so existing configs behave as before.
- **`asd-reviewer-quality`**: completeness against every AC and plan Task, requirement conformance, correctness, security, contracts, test adequacy, documentation accuracy (SSoT, actuality, stubs), UI/accessibility.
- **Advisor before escalations**: before putting a failure or a question to you (an agent `QUESTION`, a `FAILED`, a repeated stall or interruption, a stalemate, a review-cap override, a reviewer FAIL), the orchestrator gets an `asd-advisor` recommendation and shows it beside the options. Phase-transition gates and skill preference menus are unchanged.
- **`review-waves --single`** records a one-wave division whatever the scope size.

### Changed
- **The orchestrator does all creator work inline**: scope best-practice research, audit, design drafts and their review fixes, design-promote, and the `/asd-concept`, `/asd-stack`, `/asd-design-system` skills. It delegates only code (`asd-dev`), tests (`asd-tester`), review and advice. Documents it authors are agreed section by section (Lock in / Revise), each lock recorded in the decisions log, then one accept.
- **Reviewers**: `standard` design-review and impl-review dispatch `quality` and `efficiency` (plus External Review); `lite` dispatches `combined` (Quality + Efficiency rubrics in one pass). Verdict tokens are `[REVIEW-<phase>-quality|efficiency|combined|external]`. `efficiency` gains duplication/reuse, documentation economy (its iron-rule FAIL owner), runtime token cost, change-size proportionality and test-suite cost; SSoT FAILs belong to `quality`.
- **`lite` impl-review never splits into review waves**: the whole change scope is one wave whatever its size. `standard` keeps size-based division.
- **Models**: `asd-dev` sonnet/high (Codex sol/high), `asd-dev-mechanical` haiku/high (luna/high), `asd-tester` sonnet/high (sol/high), `asd-reviewer-quality`, `-efficiency` and `-combined` opus/high (sol/high).
- **Routing**: `route-task` tiers are `command`, `mechanical`, `standard`; a change risk only forbids `mechanical`; a legacy `priorTier: critical` reads `standard`. `asd-tester` is no longer routed.
- **Phase skills pre-approve the tools their inline steps use** (`Grep` everywhere; `WebSearch`/`WebFetch` in scope, audit, plan, design, design-promote; write tools in scope and pr).
- External Review's empty Kept findings table is its header and separator rows only; plans state the on-disk write point and re-entry evidence of every multi-stage interactive step, and list every site a universal-reach criterion triggers by repo grep.

### Removed
- **BREAKING**: agents `asd-ba`, `asd-ux`, `asd-architect`, `asd-reviewer-correctness`, `asd-reviewer-testing`, `asd-reviewer-documentation`, the `asd-dev-critical` variant and both `asd-tester` variants. Migration `14.0.0` deletes their ownership-marked generated views, rewrites an active sprint's review state to the new `quality` key (an iteration missing a legacy reviewer's verdict stays blocking) and maps `task_routing` tier `critical` to `standard`. Automation keyed on the old reviewer names, the eleven/nine-phase chains or the `critical` tier must be updated. Memory directories of removed agents under `.claude/agent-memory/` are not migrated — delete them, and check that no pre-4.0.0 `asd-reviewer-quality/` memory is left over before the new reviewer loads it.

## v13.10.0

Scope now runs staged solution design before acceptance criteria are written, retro intake asks for an explicit decision on every open finding, and agent-memory fixes no longer cost a phase transition or a review iteration.

### Added
- **Staged solution design** (`sprint-lifecycle.md` "Staged solution design", scope step 2, both workflows, always on). (a) The orchestrator interviews you for functional requirements at the detail needed to start design; (b) `asd-ba` in its new `scope` mode researches best practices for the solution class on the web and returns findings with sources plus 2-3 conceptual approaches with a recommendation; (c) a refinement interview ends in the hard `approach choice` gate, before any `AC-N`. Stages stay conceptual; technical detail is left to design (when it runs) or plan. When web research is unavailable you choose retry, skip (recorded) or abort.
- **`research.md`** sprint artifact (`t_research.md`): raw scope and requirements, findings with sources, approaches and the chosen one, written stage by stage so a lost session resumes at the right stage. Audit, design creators and plan read it as the `research` input.
- **`node tests/run.js --filter <substring>`** runs only tests whose name contains the substring, prints the matched count, and exits non-zero on zero matches. Content-contract fail-first mutation and control runs use it instead of the whole suite (`code-style.md` §17).

### Changed
- **Retro intake** puts every open retro row to you as one explicit choice — include, reject permanently or defer — each with its consequence; none is disposed by default and the scope gate is not accepted while a row lacks a choice. A deferred row returns at every later intake; a row verified resolved at HEAD is closed and shown with its evidence, no question.
- **Agent-memory fixes stay in phase** (`review-policy.md` "Memory-fix dispatch"). A memory finding, leftover-term hit or `memory-check` hit is fixed by the owner's memory-fix dispatch inside the phase that found it (design-review, impl, impl-test, impl-review, or at the commit where it arises), recorded as `resolved: … — memory-fix`; never a test-fix `D-N`, a phase transition or an extra review iteration. A fully resolved FAIL no longer blocks the low-severity test-only branch.
- **Empty findings table** is its header and separator rows only (`review-policy.md` "Gate Verdict Format"); review templates no longer carry a placeholder row (the parser still tolerates a legacy `—` row).
- **`route-task`** input keys, types and enums are stated once in `providers.md` "Task-class variants and routing"; `--input` takes a JSON file path or `-` for stdin.

### Removed
- The phase-workflow byte cap test (sprint-026 AC-15); the standalone-skills cap and per-dispatch load ceilings remain.

## v13.9.0

Agents, phase workflows and skills now share one fixed structure per category, orchestrator↔agent messages follow one protocol, and each agent dispatch reads a prebuilt bundle of only the rule sections its role needs — 35–55% less rule text per dispatch than v13.8.0.

### Added
- **Agent protocol** (`.asd/rules/agent-protocol.md`). Signal vocabulary, the JSON dispatch payload, a fixed JSON return object per signal, and the QUESTION / ADVICE_NEEDED relay, in one home every role loads. `ABORT` joins the vocabulary. Reviewer verdicts and External Review outcomes are unchanged.
- **Context bundles.** `providers.md` "Role-scoped context" is a JSON grant table (role, phase → `file#Section`). `node .asd/runtime.js context --role <agent|orchestrator> --phase <phase> --out <file>` writes exactly those sections to one scratch file, and every dispatch passes it as `inputs.context`; agents no longer open rule or workflow files whole. `node .asd/runtime.js section --file <path> --heading <text>` prints one section. An unresolved ref blocks the dispatch.
- **Input sources** (`sprint-lifecycle.md`). One table resolves requirements, decisions, contracts, UX and audit inputs by `documents.*`, workflow, decomposition and `self_hosting`; the orchestrator passes the resolved paths, agents never re-derive them.

### Changed
- **Fixed forms.** Every agent body is Role → Inputs → Outputs → Rules → Tools → Escalation → Signals, then a closed list of domain sections. Every phase workflow is Owner → Entry → Inputs → Steps → Rules → Dispatch → Signals → Exit → Return → References. Every standalone skill is Purpose → Preconditions → Modes → Steps → Rules → Delegates → Outputs → Return → References. Declarative facts sit in JSON blocks inside those sections; `tests/run.js` checks each form.
- **Agent descriptions** are one routing line of at most 300 characters (was up to 1,158), about 6.6 KB less in every session's agent list.
- **`sprint-lifecycle.md` split.** Sections read by one phase moved into that phase's workflow (agent-facing rules under `## Rules`); cross-phase sections stay. Return lines share one format: `PHASE: … | SPRINT: … | … | STATUS | NEXT` for phases, `SKILL: <name> | … | STATUS | NEXT` for skills.
- **Reviewers never emit `ADVICE_NEEDED`;** their questions ride the verdict `question:` carrier. Every phase that dispatches a creator has the relay branch.
- **Closure gate entry** is named `sprint-closure` everywhere. A dispatched agent never moves HEAD in the shared worktree (`git-strategy.md` "Forbidden"). A plan decision defining a computed metric or a bounded fetch states its edge semantics before acceptance (`sprint-lifecycle.md` "Plan file format").

### Removed
- `PLAN_DRAFT` and `PLAN_READY` signals (no emitter or handler).

### Migration
- No migration script. Context bundles include `.asd/project/custom-common-rules.md`, `custom-design-rules.md` and `custom-coding-rules.md` whole; a project missing one blocks dispatch with a named ref — run `/asd-init` (re-init) or create the file empty.

## v13.8.0

Sprints now record how long their operations take, and the retrospective shows where the time went and what to change. `/asd-sprint` also offers to update ASD when a newer version is out.

### Added
- **Timing ledger** (`sprint-lifecycle.md` "Operation timing"). Each sprint keeps `<sprint>/timing.jsonl`, written only through `node .asd/runtime.js timing`. It records phases, agent dispatches (agent, tier, model), review iterations, test-suite runs, External Review calls and user waits, and user-wait time is kept apart from machine time. Recording never blocks a phase: a failed write warns and continues. On resume, `timing-recover` closes operations a lost session left open as `interrupted`. The orchestrator commits the ledger before every clean-tree check (`git-strategy.md` "Commit before review"). pr merge mode is not recorded.
- **`timing-summary`** reports wall, machine, user-wait and unaccounted time; totals by phase, kind and agent/tier/model; rework; and medians from archived sprints that have a ledger. It also lists the slow set (the 5 longest leaf machine operations plus every one over 30 minutes, user-wait overlap subtracted), every user wait, and ledger gaps.
- **Retrospective duration section.** Retro reads the summary. Each slow operation becomes a systemic candidate with its cause, the proposed change and the expected saving. Each user wait is checked for an avoidable escalation. Each row says whether it acts on the project or on ASD. `retrospective.html` gains a Duration section on both branches, so an empty-log retrospective now shows a table of contents.
- **ASD version check at new-sprint start.** In a consumer project, `/asd-sprint` compares the local `asd_version` with the configured ASD repo (`update.js --check-version`, which reads only the remote manifest with a 5 s deadline). When a newer version exists, you choose: update now or continue. On *update*, scope runs `/asd-update` in its new sprint-mediated mode on the sprint branch, syncs the views, commits, and asks you to restart the session and run `/asd-sprint` again. The check is skipped on resume and in the framework repo, and an unreachable remote only warns. The choice is a hard gate (`checkpoints.md`).

### Fixed
- **`/asd-update` downloads** no longer crash on a network error. Requests time out and follow at most 5 redirects.

### Migration
- No migration script. Sprints started before 13.8.0 have no ledger, so their retrospective reads "No timing data".

## v13.7.0

The agents whose mistakes cost the most now run on Opus, and routing stops sending nearly every task to the critical tier. Risk classes have concrete criteria, and derived dispatches route on their own declared risk.

### Changed
- **Opus tiers (Claude).** `asd-architect` is `opus/xhigh`. `asd-reviewer-correctness`, `asd-reviewer-combined` and the `asd-dev-critical` variant are `opus/high`. `asd-tester-critical` stays `sonnet/xhigh`, and every Codex tier is unchanged.
- **Material risk criteria** (`sprint-lifecycle.md` "Plan file format"). `change` now means the edit's correctness is genuinely uncertain. A decided deletion, a constant swap, or a mechanical prose or mirror edit that a named test, grep or `sync.js --check` verifies is `artifact` (high-stakes file) or `none`. Each reserved class (`workflow gate`, `public contract`, `migration`, `security`, `authentication`) has a definition. "When in doubt" means an uncertainty the author can name. The reserved-typing ban is unchanged.
- **Derived-id routing** (`providers.md` "Task-class variants and routing"). An impl-test entry, review-fix, test-fix, in-place test fix or terminal-suite run routes on the orchestrator's own `Material risk` declaration for its delta, not on the plan Tasks' risks. A terminal-suite run declares `none` and never routes critical. The routing decisions-log line of a derived id ends `; risk <declaration>`, with `via <check>` after a `none` or `artifact` value.
- **Retro intake** (`sprint-lifecycle.md` "Retro intake"). Before asking for a row's disposition, the scope gate shows its root cause, the proposed edits, and the consequences of including or deferring it.
- **Scope amendment during a review-fix round.** An amendment accepted while `review_fixes_pending` is set waits for the fix round. `impl` then continues in initial mode over the plan's unticked Tasks before one `NEXT: impl-test`. Initial mode skips fully ticked waves.
- **Fail-first proof** of content-contract tests is bounded per entry: one representative mutation per added assert plus one reword control (`code-style.md` §17). For a pin of a changed rule, the representative mutation restores the superseded rule text, or removes the new clause while keeping its citation.
- **Flagged choices vs plan decisions** (`checkpoints.md` "Gate policy"). When a dev reports that a plan decision cannot be met within its Task's files, the orchestrator meets the decision by widening the fix to the files it needs. Dropping the decision's requirement is a `new or changed scope` decision, never an adaptive acceptance.
- **Staged lint** must not flag generated review diff files (`.asd/sprints/**/reviews/**/*.diff`), for example via a `-whitespace` gitattribute (`code-style.md` §19).

### Migration
- No migration script. Existing plans and state files stay valid. A consumer whose `lint` runs `git diff --cached --check` over review commits can add `.asd/sprints/**/reviews/**/*.diff -whitespace` to its `.gitattributes`.

## v13.6.0

Cheaper, steadier reviews and a few rules that were hand-held before. Wave division now counts files and diff bytes, reviewers get a turn plan and more room, `/asd-sprint` refreshes the base branch before it looks for work, and the change-surface cap is gone. External Review reads the scope manifest by path.

### Added
- **Test-only plan Tasks** (`sprint-lifecycle.md` "Plan file format"). A plan may carry a `Test-only: <paths>` line under a Task's `Material risk` line; `impl` dispatches that Task to `asd-tester` inside its wave, and `impl-test` treats its commits as existing tests.
- **Agent-memory content rule and check** (`artifact-layout.md` "Agent memory"). Memory holds method only: no sprint id, Task, wave, iteration or verdict. `node .asd/runtime.js memory-check` scans the staged memory diff at the orchestrator's memory commit and sends a violating write back to its owner.
- **Upstream proposals at scope.** In a consumer project, scope's retro intake shows the latest retro's framework (`asd`) rows to you as proposals for the ASD repo. They get no disposition and never become acceptance criteria.

### Changed
- **Review waves** are divided by lines, files and diff bytes (`WAVE_THRESHOLD_LINES`, `WAVE_THRESHOLD_FILES`, `WAVE_THRESHOLD_BYTES` in `.asd/runtime.js`); `waves.json` records `lines`, `files`, `bytes` and `thresholds`. A reviewer payload for a wave above `LARGE_WAVE_FILES` files carries a turn plan inside its `Turn budget:` line.
- **Agent turn caps.** On Claude, `maxTurns` is 100 for `asd-advisor`, `asd-ba`, `asd-ux`, `asd-external-review` and the five reviewers (30 to 50 before); `asd-architect` (150) and the dev and tester families (1000) are unchanged. Codex renders no `maxTurns`.
- **`/asd-sprint` Step 0** fetches and fast-forwards the base branch before it detects the active sprint (`git-strategy.md` "Branch"); an unreachable remote warns and continues on local state.
- **External Review** hands the wrapped CLI the scope manifest by path in the prompt instead of rendering it into the heredoc.
- **Routing** of each `impl-test` re-entry, review-fix, test-fix and terminal-suite run follows its own delta's risk; the first entry's tier no longer clamps a later prose-only or test-only delta (`providers.md` "Task-class variants and routing").
- **Fail-first proof** of a static content-contract assert is bounded to one mutation per asserted relation plus one reword control, and `test-plan.md` records `; runs: <n>` (`code-style.md` §17).
- **`providers.md`** no longer carries an "Agent tier matrix": the agent frontmatter and `release-manifest.json` `model_families` are the home of a tier fact; the README model-tier table stays as the one mirror.

### Removed
- **The change-surface cap.** `SURFACE_CAP_FILES`, the `surface-check` subcommand, the plan's required `Change surface: <n> files` line, the `change-surface cap override` gate and the impl-review entry check are removed. Review and test scope (the diff a phase covers) is unchanged.

### Migration
- No migration script. Plans that still carry a `Change surface:` line and state files that carry a `change-surface-cap-override` entry stay valid: nothing reads them. A custom script calling `node .asd/runtime.js surface-check` must drop the call.

## v13.5.0

The release now publishes the moment the sprint PR merges, and closing a sprint no longer asks you anything. A merged PR completes the sprint; the next sprint's scope archives it mechanically. Claude-side agents move to Sonnet tiers and the Codex `sol` family resolves to `gpt-6.1-sol`.

### Changed
- **Release at merge** (`git-strategy.md` "Versioning & Changelog (self-hosting only)", `sprint-lifecycle.md` "PR phase"). In a `self_hosting: enabled` project, `pr` merge mode publishes the annotated tag `v<asd_version>` and the GitHub release right after it confirms the merge. Each step is skipped when already done. If the merge commit lacks the sprint's version bump (a PR merged before open mode's bump), the release waits for the first later base commit that carries it, else `FAILED` names the recovery. While the release is missing, each `/asd-sprint` asks you to retry it or continue without it; a continue is logged as your decision.
- **Sprint closure is mechanical.** The hard `sprint closure` gate is gone. `pr` merge mode ends the chain with `NEXT: done` (`await-closure` is removed) and writes nothing on the base branch. The next sprint's scope archives the merged sprint as its first commit, recorded with `decision_actor: orchestrator`. A merged sprint never blocks the one-active-sprint rule.
- **PR lookup** by head branch tolerates an unreachable `gh` outside the `pr` phase: it warns and resumes, and `FAILED` names "host unreachable, retry online". A `CLOSED` PR counts as no hit.
- **Impl waves.** When a wave dispatches more than one Task, devs no longer edit `plan.md` or a shared memory index; the orchestrator ticks the wave's checkboxes after its last signal.
- **Plans** whose `Reachability` line crosses a push or merge also name the value each interruption point leaves on the receiving branch.
- **Scope amendments** are reviewed at the severity floor of their own first iteration: the wave's counter is measured from the amendment.
- **Agent models.** On Claude, `asd-ba` and `asd-ux` run Sonnet at `high` effort; `asd-architect`, the five reviewers and the `critical` variants of `asd-dev`/`asd-tester` run Sonnet at `xhigh`. The `mechanical` variants stay Haiku. The `effort` field needs Claude Code v2.1.242 or later; an older host falls back downward. Under Codex, External Review wraps Claude `sonnet` at `--effort xhigh`. The Codex `sol` family resolves to `gpt-6.1-sol`; `luna` is unchanged.
- **`/asd-init`** sprint-mediated writes carry the template's inline comment for the key they write.

### Migration
- No migration script. A merged sprint left at its active path resolves through the closure write at the next `/asd-sprint`; nothing asks for approval. A `user_gates` line in an existing `.asd/project/config.yaml` may still carry the shipped comment naming sprint closure as a hard gate; the comment is stale, and the value is unchanged. A self-hosting fork now releases at merge instead of at closure, so a release missing after an interrupted merge is retried from the next `/asd-sprint`. Codex users pin nothing: the `sol` model ID comes from the framework's model map, so a host that does not know `gpt-6.1-sol` fails at the first Codex dispatch.

## v13.4.0

One PR per sprint. Closing a sprint no longer opens a second "finalize" PR, so there is no second CI/CD run on your base branch. The closed sprint's archive move rides the next sprint's first commit. The orchestrator also watches in-flight agents for stalls, and a large batch of retro-driven rule fixes lands.

### Changed
- **Sprint closure** (`sprint-lifecycle.md` "PR phase"). pr merge mode merges and writes nothing on the base branch; it returns the new `NEXT: await-closure` (`done` is gone from `pr`'s exits). `/asd-sprint` detects a merged-but-unclosed sprint through `gh pr view`, or a head-branch lookup when `pr.number` is missing, and asks for the hard closure approval. On approval, the next sprint's scope writes the terminal state, moves the folder to `archived/` and commits both as its first commit. The self-hosting tag/release now targets the sprint PR's merge commit. Open mode commits `phase=pr` and `state.json.pr` and pushes them, so the squash merge carries them to base. A sprint without `pr.number` is looked up by head branch at any phase, so every `/asd-sprint` call on such a sprint queries `gh`.
- **Generated-view sync** is the orchestrator's alone, run once per wave or fix round (`--apply AGENTS.md` refreshes the hash ledgers when no view changed). A dev edits canon only.
- **Codex internal reviewers** run `sandbox_mode: "workspace-write"`, bounded by policy to their memory directory plus their return file. The host-enforced read-only guarantee on Codex is knowingly traded for identical behaviour on both hosts.
- **Reviewer returns**: an internal reviewer writes its final return verbatim to `.asd/tmp/<sprint>-<phase>-<iteration id>-<reviewer>.return.md`, which `persist-review --in` reads. The orchestrator never re-types a report. The manifest carries a pre-filled `ledger` skeleton, excluded from its digest.
- **External Review**: the wrapped CLI runs with an explicit timeout of at least 10 minutes and unredirected stdout. The negative-cache retry-after comes from the provider's reported reset, capped at 1 hour (default 1 hour) instead of refusing larger values. `t_review-report.md` states the single-value Severity cell and the empty `—` row.
- **Change surface**: `surface-check` excludes wholly generated provider views but counts the JSON-merge `.claude/settings.json`/`.codex/hooks.json`. With `--base/--head` it drops pure renames. The consumer review pathspec matches.
- **Manual-verification smoke check** moves from impl-review to impl-test's first green entry; results live in `test-plan.md`.
- **Plan, scope and audit rules** (`sprint-lifecycle.md` "Plan file format", "Audit phase", new "Scope amendment"):
  - the plan grep-assigns restating sites and names new homes by file and heading;
  - one Task per multi-AC rule doc, and no overlapping paths within a wave;
  - orchestrator-only actions are their own plan lines;
  - a tests-only stub routes to impl-test;
  - a host-behaviour criterion is verified against host docs or a live dispatch;
  - audit checks each criterion's deliverability;
  - authority/preference ambiguity goes straight to the user;
  - scope offers to split unrelated strands.

### Added
- **Agent liveness** (`sprint-lifecycle.md` "Agent liveness", `providers.md` "Agent liveness per host"). While agents are in flight, the orchestrator checks their progress at least every 5 minutes. On Claude it runs the new `node .asd/runtime.js agent-liveness` through `Monitor` (fallback `CronCreate`); on Codex it uses `wait_agent`, best-effort. A stall is no transcript growth with no open tool call inside its timeout, or elapsed time over budget. A stalled agent is stopped and recovered as an interrupted or failed dispatch; a second stall escalates. Where the host offers neither mechanism, the degraded mode is logged once per sprint.
- **`node .asd/runtime.js scratch-dir`**: a self-ignoring `.asd/tmp/` for helper files, replacing OS temp. It needs no `.gitignore` edit.
- Review-fix deduplicates findings across reviewers by target and claim. A reach finding's fix states the reach for every branch. A flagged choice is checked against earlier dispositions in the decisions log.

### Fixed
- `isTest` recognises dotted test directories (`Core.Tests/`). The UI-surface classifier is case-insensitive and covers `.uxml`/`.uss`/`.tss`.

### Migration
- No migration script. A sprint left locally `closure-pending` by the old flow, or archived without `phase=done`, resolves through the new closure path at the next `/asd-sprint`. An open `chore/finalize-sprint-*` PR is merged as already approved, and that sprint's closure write is skipped. A sprint closed with no following sprint stays unarchived on base until the next sprint starts.

## v13.3.0

A sprint now picks its shape. `standard` keeps today's eleven-phase lifecycle unchanged; the new `lite` workflow drops design/design-review for lean changes, replacing the four internal impl-review reviewers with one combined reviewer and running design-promote straight off the accepted implementation. In-flight sprints read `standard` — nothing migrates.

### Added
- **Workflows** (`sprint-lifecycle.md` "Workflows"). A workflow is declared in `.asd/workflows/<name>.json`; only `standard` and `lite` exist. Selection is a hard user decision at the first scope step, never defaulted or config-driven, frozen in `state.json.workflow` for the sprint's lifetime; an absent field reads `standard`.
- **`lite` workflow**. Chain: `scope → audit → plan → impl ⇄ impl-test → impl-review → design-promote → retro → pr`. No `design`/`design-review`, no drafts; acceptance criteria always come from `sprint.md`'s own `AC-N` list. impl-review dispatches the new combined reviewer plus External Review. `design-promote` runs after impl-review acceptance and writes any enabled persistent docs straight from the accepted implementation.
- **`asd-reviewer-combined` agent** (`.asd/agents/asd-reviewer-combined.md`) — the 12th canonical agent, a 5th internal reviewer. In one pass it composes the Correctness and Efficiency rubrics, the Documentation rubric when a documentation file is in scope, and its own overall-quality entry (`.asd/runtime.js emit-manifest --reviewer combined`).
- **`node .asd/runtime.js persist-review`**. Every reviewer/External Review return is now persisted through one command, writing `<reviewer>.md` plus `<reviewer>.findings.json`.

### Changed
- Low-severity, test-only impl-review findings are now fixed in place by `asd-tester` rather than routed back to `impl` (`review-policy.md` "Low-severity test-only findings").
- Both workflows share iteration counters, severity floors, review waves, latches, the terminal full-suite check and fix routing unchanged.

## v13.2.0

Retro findings no longer wait for someone to remember them. Scope now offers the open Action/Systemic-proposal rows of the last archived retro automatically, and a few workflow-gate fixes from prior retros land: the commit contract, the dispatch payload header, review-fix consumer search, decisions-log rotation, per-entry tester lifecycle, memory-finding routing and the `impl-test` review-fix boundary.

### Added
- **Retro intake** (`sprint-lifecycle.md` "Retro intake"). At scope, after the raw scope is collected and before the scope gate, `node .asd/runtime.js retro-candidates` offers every open Action/Systemic-proposal row of the most recent archived retro plus every backlog `deferred` row (self-hosting also gets `asd`-scoped rows). Each candidate is re-verified at `HEAD`; an already-resolved one closes without asking. The rest go to you with a recommendation each: include becomes an `AC-N`, defer offers it again next sprint, reject drops it for good. No prior retro or no candidates after filtering is a silent no-op.
- **Retro backlog** (`.asd/project/retro-backlog.md`, `t_retro-backlog.md`). One persistent, orchestrator-owned table of cross-sprint retro-row dispositions (`deferred | included | rejected | closed`), created lazily, never touched by `/asd-update`.
- **Retro row ids.** `t_retrospective.html` and the retro phase now emit a stable `A-N`/`P-N` id per Actions/Systemic-proposals row, addressable cross-sprint as `<NNN-slug>#A-N`. Legacy retros derive the same id from table + row ordinal.

### Changed
- **Scope phase** drops the mandatory cleanup/quality-criteria question; such criteria now enter scope only via the raw ask or an included retro candidate.
- **Commit contract** (`git-strategy.md` "Commit before review"). A dispatched agent now commits in one compound command — stage, `--check`, `commit --only` — resetting on failure, never leaving a path staged between commands.
- **Dispatch payload header** (`providers.md`). Every dispatch payload opens with `Repo root: <absolute path>`; a reviewer/External/advisor payload also carries a turn budget. `maxTurns` is now documented as host-enforced on Claude and absent on Codex, not "emitted on trust".
- **Review-fix consumer search** (`review-policy.md` "Autofix vs escalation"). A review-fix that changes a rule other files consume now searches for and updates every consumer in the same commit, listed in its completion signal.
- **Decisions-log rotation** (`artifact-layout.md` "Decisions log") now happens once per entry into the `impl`/`impl-test`/`impl-review` cycle, not at each transition inside it.
- **Fresh tester per entry** (`sprint-lifecycle.md` "Impl-test phase"). Each `impl-test` entry and each terminal full-suite run dispatches a fresh tester; a tester is never resumed across entries. A review-fix tester amends only `test-plan.md`'s risk and added-test rows — `Entry log` and segment rotation stay with `impl-test`, whose next entry rotates the review-fix rows with the previous entry's and acts on a removal row among them first.
- **Memory-finding routing** (`review-policy.md` "Autofix vs escalation"). A review finding or test-fix `D-N` in `.claude/agent-memory/<owner>/` routes to `<owner>` in a fresh memory-fix dispatch, one per owner, run one at a time after the fix chains: the owner fixes the file with its own write tool (on Claude a reviewer holds `Write` through `memory: project`), and the orchestrator commits it when the owner cannot; an owner whose definition withholds a write tool (e.g. `Write` in its `disallowedTools`) returns replacement text for the orchestrator to apply. The orchestrator marks a fixed memory `D-N` `fixed` in `test-plan.md`. A finding in a removed agent's memory directory has no owner, so the orchestrator deletes the stale file. `review-policy.md` "Gate Verdict Format" now states that policy, not the host, keeps a reviewer's writes to its own memory directory.
- **Leftover-term check** (`artifact-layout.md` "Agent memory") runs at the first `impl-test` entry of a sprint that removes a mechanism or term, over the whole repo including `.claude/agent-memory/**` and orphan agent directories.

## v13.1.0

Agent tool grants now match how agents are actually dispatched. No subagent can reach the user on either host, so every user prompt comes from the main orchestrator. BA and UX get a bounded shell. Web access moves to the agents that benefit from it, on Claude and on Codex.

### Changed
- **Tool grants.** No agent grants `AskUserQuestion`.
  - BA and UX gain `Bash`, bounded by a run-command policy: BA may run read-only git inspection; UX may run `designmd-lint`, `designmd-diff` and `designmd-export`.
  - Dev, Tester, Advisor and Correctness gain `WebFetch` and `WebSearch`, each scoped by its Tool policy.
  - Efficiency, Testing, Documentation and External Review stay web-less.
  - Consider pre-allowing `WebFetch`/`WebSearch` in `.claude/settings.json` to avoid permission prompts.
- **Codex web access.** The same agents render `web_search = "live"`; the four web-less agents render `"disabled"`. `sync.js` accepts an optional `codex.web_search` key (`disabled|cached|indexed|live`). Run `/asd-update` to regenerate the views.
- **User contact is orchestrator-only** (`core.md` "Request user decision"):
  - A dispatched creator, dev or tester returns `QUESTION`. The orchestrator asks you, logs the answer and re-dispatches (`sprint-lifecycle.md` "`QUESTION` protocol").
  - The design phase's section discuss/accept loops and the UX token gate now run in the orchestrator.
  - `/asd-concept` and `/asd-stack` collect your description before delegating.
  - impl-review asks you for manual-verification results before dispatching the testing reviewer.
  - The orchestrator runs `designmd-install`, on Windows once per session, before dispatching UX.
- **Reviewer questions** (`review-policy.md` "Reviewer question carrier"):
  - A reviewer never returns a bare `QUESTION`. It lists `question: <finding id> — <text>; options: …` under `## Escalations`, and returns at least `CONCERNS` while a question is open.
  - The orchestrator writes your `answer:` into the review file, and review-fix acts on it.
- **External Review stalemate.** A stalemate returns `FAIL` plus a `Stalemate:` block. Its options are now **stop**, **continue fixing** and **abort**, defined in `external-review.md` "Stalemate detection". They replace the old accept as-is / override wording.
- **Findings you resolve without a fix.** Override, stalemate stop and iteration-cap accept append a `resolved:` line to the review file. Such a verdict now satisfies DoD and the pr gate (`sprint-lifecycle.md` "State recovery" "User-resolved findings").
- **Commit tool.** `git-strategy.md` now defines who holds a commit tool by role policy, not by tool grant: only Dev and Tester commit, and the orchestrator commits BA, UX and Architect drafts.

## v13.0.0

A large impl-review scope is now reviewed as up to 3 sequential **review waves**, each running the standard review process with its own iteration counter. Waves replace split dispatch parts, External Review's file batches and the dispatch ceiling. Every reviewer, External Review included, receives the same three-part hand-off: its own file list, a runtime-written `.diff` for exactly that list, and whole files as context only.

### Migration (breaking)
- **No migration script.** A sprint already in flight with the old flat `state.json.reviews.impl` (`iteration`, `verdicts`, `iteration_heads`, `latched`) is read as one wave, and its first wave-aware impl-review entry rewrites it into `{wave, waves: [...]}` in place. Legacy `reviews/impl/iter-NN/` dirs, a bare `review_fixes_pending: "iter-NN"` and a recorded `"APPROVE (partial: ...)"` External verdict are all read as wave 1 and still count as satisfied.
- **Custom External Review prompts.** `external-review/t_review-scope.json` changed from `base_ref`/`head_ref`/`exclude_paths` to `phase`, `iteration`, `wave`, `files[]` and `diff`. A local prompt that tells the wrapped CLI to run `git diff` over the refs must instead read the `diff` file path the manifest names.
- **Removed runtime surface.** `SPLIT_THRESHOLD_FILES`, `DISPATCH_CEILING`, `--halve`, `NA_PREDICATES.outOfPart`, `surface-check`'s `dispatches` and `--test-plan-files`, and `draft-snapshot`'s `snapshot.json` are gone. A script that calls them has to drop those flags and fields. `draft-snapshot --out/--previous` now take iteration directories.

### Added
- **Review waves** (`sprint-lifecycle.md` "Review iteration counters"). At the first impl-review entry, `node .asd/runtime.js review-waves` measures the scope's changed lines (binary files and pure renames count 0). The wave count is one per `WAVE_THRESHOLD_LINES` (3000) begun, capped by the file count and by `MAX_REVIEW_WAVES` (3). The orchestrator groups the files into cohesive waves; `review-waves --division` validates the grouping and writes `reviews/impl/waves.json`.
  - Waves are reviewed one after another, each with its own severity floor, iteration cap, verdicts and APPROVE latches.
  - When a wave's reviewers are done, the next wave starts in the same entry. The full test suite runs once, after the last wave.
  - A fix touching an earlier wave's file is reviewed in the current wave, and a closed wave is never reopened.
  - The iteration id is `wave-<K>/iter-NN`, and review files live under `reviews/impl/wave-<K>/iter-NN/`. The impl-review return contract gains `WAVE: <K>`.
- **`wave-files`**: builds a wave's iteration-1 list, carrying files renamed since the division over to their current paths.
- **Scope hand-off** (`review-policy.md` "Scope hand-off"). This is now the one statement of what each reviewer receives, in both review phases:
  - its file list, which is the only normative scope;
  - one `.diff` named by a fingerprint of its inputs, rewritten on every emit and shared by reviewers with the same list and range;
  - whole files, as context only.

  External Review now gets its list and diff from `emit-manifest --reviewer external`. Design-review gets a diff from iteration 2 onward, taken against the previous iteration's draft copies; a carried-over draft is listed without a hunk and read whole.

### Removed
- Split dispatch parts (`.part-N` manifests, diffs and review files; the size and interruption split triggers; the union property and part merge). If the same reviewer is interrupted twice in a row, the orchestrator now asks you to retry or abort.
- External Review's in-dispatch file batches and its `partial` outcome. One dispatch makes one wrapped-CLI call, retried once, and returns a verdict or an availability skip.
- The dispatch ceiling (`DISPATCH_CEILING`). Every task in an impl wave now starts at once, so keep plan waves reasonably sized.

## v12.0.0

Codex `terra` model family removed; its users move to `sol` at unchanged `medium` effort.

### Migration (breaking)
- **Custom agents declaring `terra`.** Replace `codex.model: "terra"` (and any `wraps_model: "terra"`) with `"sol"` in every `.asd/agents/*.md` you authored or kept as a local edit, then run `node .asd/sync.js --apply <generated-view-path...>` and `node .asd/sync.js --check`. Until then `/asd-update`'s post-update check and `sync --check` exit 1 with `unknown model family (family "terra", …)`; the already-generated view keeps running. There is no migration script — a release migration never rewrites custom agents.

### Removed
- Codex model family `terra` (`gpt-5.6-terra`) from `release-manifest.json` `model_families`; the Codex model-ID check accepts only the remaining families.

### Changed
- `asd-dev` and `asd-tester` (base, standard tier) and the `asd-external-review` wrapper resolve to `sol / medium` under Codex, up from `terra / medium` — expect higher Codex usage on these agents. Standard vs critical (`sol / high`) is now an effort split. Run `/asd-update` to regenerate the Codex agent views.

## v11.1.0

Codex `sol` and `luna` model families move to GPT-6.

### Changed
- Codex `sol` resolves to `gpt-6-sol` and `luna` to `gpt-6-luna`; `terra` stays `gpt-5.6-terra`. Run `/asd-update` to regenerate the Codex agent views and the External Review wrapper.
- Codex model-ID validation accepts any `gpt-<N>[.<M>]-<family>` ID, so a later family bump is a `release-manifest.json` edit alone, with no sync engine change.

## v11.0.0

Remediates the Glings sprint 003 (subsystem-layout-migration) retrospective. Each reviewer now gets its own scoped file list and, in impl-review, its own `.diff` patch instead of a shared list and rendered diff text; concurrent dispatches are capped and large audits read in batches; scope collection drops the decision-prompt UI for free-form input and no longer clears context at phase boundaries; and a sprint may skip one enabled optional document for itself alone.

### Migration
- **No migration script.** New manifest fields (`--base/--head`, `pureRename` rows, per-reviewer file lists) are optional to `validate-ledger`; a manifest emitted before the upgrade still validates, and `state.json`'s schema is unchanged. An in-flight review iteration started before the upgrade: finish it as emitted, or discard and re-emit it fresh under the new per-reviewer contract — both are safe.

### Added
- **Per-reviewer scope.** `emit-manifest` builds each reviewer's file list from one selector keyed by phase and reviewer (`review-policy.md` "Reviewer responsibility"). In impl-review, Testing narrows to the `isTest` files plus `--test-plan <path...>` (`test-plan.md` and its segments); Correctness, Efficiency and Documentation keep the full scope list.
- **`.diff` patch files.** `emit-manifest --base <sha> --head <sha>` (impl-review only) writes one patch per manifest or part (`<reviewer>[.part-N].diff`) beside it, and grants the compact `pureRename` row (`NA_PREDICATES.pureRename`) to every rename with identical content and mode — only a machine-proven rename qualifies, never a namespace/import-only edit. The reviewer payload carries the manifest and `.diff` paths, never rendered diff text, and no reviewer is ever told to run git.
- **Dispatch ceiling.** `DISPATCH_CEILING` (20) caps concurrent dispatches in one phase step; anything above it runs in sequential sub-waves (review parts, impl task waves), each judged separately for correlated interruption. `surfaceCheck` also returns the implied review-dispatch upper bound. A change-surface cap-override request states the `dispatches` count it implies.
- **Batched audit reads.** `AUDIT_BATCH_THRESHOLD_FILES` (200): when the touched areas exceed it, the architect payload carries a batched-read plan (grep first, then targeted section reads) instead of a flat file dump; `asd-architect`'s `maxTurns` rises to 150 to match (the batched-read plan, not the turn cap, is the real control).
- **Per-sprint document skip** (`sprint-lifecycle.md` "Optional documents"): the user may flip an enabled `prd`, `ux_spec`, `adr` or `c4` to `false` for the active sprint only, at the scope gate or the audit exit, before any draft of that document exists — a hard gate, narrow-only, logged as "<doc> skipped this sprint by user" distinct from config-disabled. `audit` itself is excluded.
- **Free-form scope.** Raw scope arrives as a plain chat message, not a decision prompt; before the scope gate the orchestrator asks about cleanup and quality criteria (legacy removal, warning budget, doc consolidation) unless the raw scope already covers them.
- **BA/UX doc rename/delete** now routes through the orchestrator at `design-promote`: the user approves, then the orchestrator runs `git mv`/`git rm` inline and re-dispatches the creator fresh to update content and inbound links.
- **Design-review draft correctness.** Correctness gains a design-review rubric entry: AC completeness against `sprint.md`, contract soundness, ADR decision soundness — covering every changed draft, not only UI drafts. From iteration 2 every design-review reviewer gets only the drafts changed since the previous iteration: `runtime.js draft-snapshot` persists each iteration's draft hashes in `reviews/design/iter-NN/snapshot.json` and lists what changed.

### Changed
- **Context hygiene** (`core.md`): no instruction ever tells the orchestrator to clear context. A phase boundary continues the chain itself; context compaction is automatic and host-driven. The gate answer is written to disk before any further work, so a mid-gate compaction stays recoverable.
- **Stub-resolution verification** moves from the Testing reviewer's rubric to Documentation's, alongside persistent-doc actuality.

## v10.0.0

Remediates the Glings sprint 002 retrospective. External Review can now return partial coverage from batched reviews instead of silently skipping, a failed dev/tester dispatch is reconstructed from git evidence before it is re-sent, plans declare a change surface capped at 100 files, and `decisions-log.md` / `test-plan.md` rotate into numbered segments so long sprints stay readable.

### Migration (breaking)
- **Merge duplicate `## Defects` sections.** `node .asd/runtime.js defect-stalemate` now fails closed when a `test-plan.md` holds more than one `## Defects` heading (exact or suffixed), naming each heading line. Before resuming an active sprint, merge those sections into the single table. There is no migration script.
- **External Review skip is narrowed.** `APPROVE (skipped: ...)` now applies only to a non-ready preflight or an active negative cache; a failure after invocation is an interrupted dispatch, or `APPROVE (partial: <n>/<m> files; <cause>)` when at least one batch completed with no finding at or above floor (`external-review.md` "Outcome contract"). A partial satisfies only its iteration and never latches; unreviewed files carry into the next iteration.
- **New hard gate `change-surface cap override`.** A plan whose `Change surface: <n> files` exceeds `SURFACE_CAP_FILES` (100) blocks acceptance until split into sequential sprints or overridden with a bound; impl-review re-measures at first entry. Plans without the line are grandfathered.
- **Commit trailer contract.** Every commit a dispatched dev or tester makes carries one `ASD-Task: <id>` line per id it covers (`git-strategy.md` "Commits").

### Added
- **Failed-dispatch reconstruction** (`sprint-lifecycle.md` "State recovery"): the routing line records `dispatch HEAD <sha>`; a dispatch returning no signal is rebuilt from `ASD-Task` trailers and uncommitted leftovers before re-dispatch. An impl-test trailer never marks its entry landed, and a `D-N` lands only once its Defects row reads `fixed`.
- **External Review batching**: scope above `SPLIT_THRESHOLD_FILES` is reviewed in sequential batches inside one dispatch; `t_review-report.md` gains `Reviewed files` and `Unreviewed files`.
- `node .asd/runtime.js surface-check --files <path> [--bound <n>]` and `SURFACE_CAP_FILES`.
- **Standing n/a for Documentation `Framework mode` and `Template adherence`**: `emit-manifest --self-hosting` and a templated-artefact classifier let split parts mark them n/a truthfully.
- **Log rotation** (`artifact-layout.md` "Decisions log", "Test plan"): `decisions-log.NNN.md` at a phase change, `test-plan.entry-NN.md` at impl-test re-entry; cross-span readers read segments in order.

### Changed
- `defect-stalemate` table errors name the offending line (`line <n>: ...`) and validate the separator row.
- `state.json` carries only keys `t_state.json` defines; `gate_decisions` reason/evidence are short refs, narrative goes to the decisions log (`artifact-layout.md` "State file").
- Test coverage grew from 203 to 207 checks.

## v9.0.0

The configuration surface shrinks from 28 settings to 20, and pull requests are always ASD-managed through `gh`. Three workflow guardrails replace an agent's word with deterministic evidence: a repeated `impl`⇄`impl-test` defect set escalates as a stalemate, a fail-first proof must carry raw runner evidence, and the retrospective deduplicates findings before drafting each survivor as a one-line guardrail with a named home. Audit now reads every relevant `docs/` document and lets the canonical ASD document win a contradiction.

### Migration (breaking)
- **Run `/asd-update`.** The new `.asd/migrations/9.0.0.js` rewrites `.asd/project/config.yaml` line by line, keeping your comments and line endings:
  - `documents.c4: enabled` keeps your `project.diagram_tool` (or sets `likec4` when absent); `documents.c4: disabled` sets `diagram_tool: none`.
  - `skip_design_phases: enabled` disables `documents.prd`, `ux_spec` and `adr` and sets `diagram_tool: none`.
  - Legacy `documents.audit: enabled`/`disabled` become `always`/`off`.
  - `documents.c4`, `skip_design_phases`, `git.gh_enabled`, `git.auto_pr`, `system.os`, `system.tools.likec4`, `system.tools.designmd` and `review.scoped_fan_out` are removed.
  - A config shape it does not recognise (flow maps, duplicate keys, tabs, mixed line endings, out-of-range values) is left untouched with a warning naming the re-run command.
  - A sprint already active keeps working from its frozen `state.json`.
- **`gh` is required.** `/asd-init` stops unless `gh --version` and `gh auth status` succeed, and the `pr` phase opens and merges through `gh` only; a `gh` failure is `FAILED` naming `gh auth login` or the install step. There is no manual-PR fallback.
- **Diff-scoped rubric n/a marking is always on.** Projects that omitted `review.scoped_fan_out` previously got full per-section review; the standing n/a predicates now always apply.
- **An unknown `documents.audit` value blocks scope** instead of being normalised.
- **A release migration is a sanctioned config writer.** `/asd-update` may apply release-mandated key renames and removals, plus the value mappings, key insertions and shipped-comment rewrites that carry a renamed or removed key's or value's intent (`core.md`).

### Added
- **Stalemate breaker** (`sprint-lifecycle.md` "Impl-test phase"): two consecutive `impl-test` entries routing the same code-defect set emit `FAILED: stalemate` and ask the user to continue with guidance, accept the defects as debt, or abort. Identity is file path, the runner's first failure line and the failing test name, compared by the new `node .asd/runtime.js defect-stalemate`. A logged answer covers only the next routing of that set. `test-plan.md` Defects gains an `Entry` column, and an interrupted impl-test entry is resumed rather than duplicated.
- **Audit contradictions** (`sprint-lifecycle.md` "Audit phase"): audit reads every `docs/` document bearing on the touched areas; a canonical ASD document wins a contradiction without a gate, and a contradiction precedence cannot settle is a hard user decision. `t_audit.md` gains an optional Contradictions section.
- `external-preflight` reports the host `platform`.

### Changed
- **Fail-first proof** (`code-style.md` §17): the record must name the exact command, its non-zero exit code and the failing test; a bare claim is not proof. The `t_test-plan.md` Regression proof cell takes that shape.
- **Retrospective** (`sprint-lifecycle.md` "Retro phase"): findings are merged by root cause, checked against the rules already in their candidate home, and only then drafted as `Guardrail` + `Home`. Both tables in `t_retrospective.html` replace `Recommendation`/`Target`.
- **Diagram setting**: `project.diagram_tool` takes `none | likec4 | mermaid`; `state.json.documents.c4` stays as the frozen effective-diagram flag. The design block collapses at the audit exit whenever PRD, UX spec and ADR are disabled and the effective diagram tool is `none`.
- **External Review invocation** keys its stdin form on the host shell: Claude Code always uses a heredoc, Codex a here-string on Windows and a heredoc elsewhere.
- Test coverage grew from 197 to 203 checks.

## v8.0.0

The subsystem registry moves. When `project.subsystem_decomposition` is enabled, `docs/architecture/subsystems.md` is now the registry, the only source of truth for which subsystems exist, whatever the diagram tool or the C4 setting. Each registered subsystem gets `docs/architecture/<id>.md`, which holds its purpose and key paths. `docs/architecture/c4/` exists only for likec4 with C4 enabled. In mermaid mode the diagram lives inline in `subsystems.md`, and `subsystems.yaml`/`architecture.html` are retired. The sprint also remediates the sprint 010 and 011 retrospectives: coverage manifests are emitted by `runtime.js` instead of being assembled by hand, a plan can declare a settings change that impl applies through `/asd-init`, and agents refuse payload instructions outside their declared tool policy.

### Migration (breaking)
- **Registry location.** A project decomposed before this release keeps its old registry (`c4/model/*.c4` or `c4/subsystems.yaml`) until its next `audit`. There, Architect proposes `subsystems.md` and one `<id>.md` per subsystem from that registry, and each subsystem needs your explicit confirmation. A mermaid diagram moves into the registry's `## Diagram` block. A legacy `c4/` made redundant (mermaid mode, or C4 disabled) is deleted only after migration, behind a hard gate, together with its `.gitignore` and `c4-build` entries. There is no migration script. A project with `documents.audit: off` gets the registry the next time audit runs.
- **`t_subsystems.yaml` is removed.** `/asd-update` deletes it when unmodified. A mermaid design draft is now `<sprint>/design/c4-full/subsystems.md`.
- A registry seeded empty by `/asd-init` is filled at `design-promote`, not at audit.

### Added
- **`runtime.js emit-manifest`**: builds each internal reviewer's coverage manifest from its rubric, the scope file list, custom rules and the standing n/a predicates. It splits a scope of more than `SPLIT_THRESHOLD_FILES` (25) files into parts before the first dispatch, and `--halve` splits after two interruptions. `validate-ledger --ledger` accepts the reviewer's returned text directly. The manifest also publishes its `n_a` shape (`n_a_shape`).
- **`Settings change: <key>=<value>` plan line** (`sprint-lifecycle.md` "Plan file format"). Plan acceptance approves the declared pairs, and impl applies them through `/asd-init`'s new sprint-mediated mode when the task's wave opens. The mode validates each pair against `t_config.yaml`. A failing pair is a phase blocker, and no manual step is involved.
- **Declared tool policy** (`providers.md`): a dispatch payload stays inside the agent's definition, the self-hosting allowlist and its own memory. An agent handed anything else returns `QUESTION`. Agent memory writes are checked against the agent's definition before they land.
- **`Flagged choices:` in the dev completion report.** A flagged choice blocks the adaptive impl assessment until it is resolved or routed back.
- `t_config.yaml` marks the allowed values of `documents.*` and `backward_compat`.

### Changed
- **Coverage manifests**: a dispatched manifest is immutable. Correcting one means a fresh dispatch, never a re-stamp. `manifest-digest --write` is removed; the command now only verifies. A re-dispatched reviewer receives its own interrupted-attempt record.
- **Reviewer suggested fixes are non-binding** (`review-policy.md` "Verify before applying").
- **Code-style rules**: a test or rule that names the members of a set derives the set from its source (`code-style.md` §17). A per-entry impl-test suite record measures the tree that entry analysed (`sprint-lifecycle.md` "Impacted test set").
- **Agent-memory commits**: a dispatched agent with a commit tool commits its own memory writes (`git-strategy.md`).
- Test coverage grew from 187 to 197 checks.

## v7.3.0

A project can now skip the design block outright. `skip_design_phases: enabled` routes a sprint from `audit` straight to `plan`: `design`, `design-review` and `design-promote` are recorded as skipped and none of their skills or workflows is ever loaded. The existing skip when every design document is disabled stays unchanged; the new setting only makes it explicit and cheaper. Absent from an existing `config.yaml` means `disabled`, so nothing changes until a project opts in; update through `/asd-update`, no migration script.

### Added
- **`skip_design_phases: enabled | disabled`** (`t_config.yaml`, `sprint-lifecycle.md` "Optional documents"): a top-level setting frozen into `state.json` at `scope`, like `user_gates`. When enabled, `documents.prd`/`ux_spec`/`adr`/`c4` freeze `false` for the sprint whatever their configured values, and scope logs the documents it suppressed. `documents.audit` is untouched.
- **The audit exit performs the skip** (`asd-phase-audit.md`): one mechanical write, covering a skipped audit and the design block together, sets `phase="design-promote"` and returns `NEXT: plan`. The return contract is now `NEXT: <design | plan>`.
- **`/asd-init` offers the setting** in fresh mode, and re-init diff mode now lists every template field absent from the current config with its default, so a newly shipped field is editable.

### Changed
- **Resume and the plan precondition key on a frozen collapse test** (`sprint-lifecycle.md` "Design/design-review/design-promote collapse", `asd-sprint`, `asd-phase-plan.md`, `checkpoints.md`): the design block counts as collapsed when `skip_design_phases` is true or every design document is disabled — never from the historical `skipped_phases` list, whose stale entry after a rollback could otherwise skip a real, interrupted promotion.
- **The session-start hook** reports `plan` as the next phase after `audit` when the setting is on.
- Test coverage grew from 184 to 187 checks.

## v7.2.0

Agent-facing text becomes a governed cost surface. ASD now carries an iron rule for it, sited beside the single-source-of-truth rule and enforced through the Documentation reviewer's blocking coverage ledger: a line earns its place only by changing what a reading agent does, with a removal test that is necessary and controlling, and a preserve-list that protects contracts, exhaustive enumerations, case distinctions, stated failure modes, and standalone safety prohibitions. Roughly 18.7 KB of prose was cut from canon under it. The sprint also remediates every problem the sprint 009 retrospective identified. Nothing in consumer state changes shape; update through `/asd-update`, no migration script.

### Added
- **A documentation-economy iron rule** (`artifact-layout.md`): what agent-facing text is cut on sight, the three tests that decide it — removal necessary and controlling, provenance and enforcement corroborating — and what is never cut whatever its length. It binds at authoring time, not only at review, so it reaches every creator that loads the file, including the two that never load `code-style.md`; and it reaches artifact templates, so consumer projects inherit it. The Documentation reviewer carries it as a rubric entry, which is the only path into the blocking coverage ledger.
- **Rubric-ID derivation is stated** (`review-policy.md` "Coverage ledger"): the manifest must enumerate every stable reviewer-rubric id and an omitted item invalidates a verdict, but nothing said where those ids come from. They are the rubric's own entry text, so a rubric edit moves the manifest in the same change.
- **Manifest `row_example`** (`review-policy.md`, `runtime.js`): one filled row travels beside the vocabulary, built from the vocabulary constant so it cannot publish a shape the validator rejects. `validate-ledger` rejects a manifest whose `n_a` is not an object or carries a key outside the row-type labels, instead of silently degrading it into "no predicate authorized" — a shape that accepted the malformed manifest while rejecting every truthful row.
- **Dispatch waves in the plan format** (`sprint-lifecycle.md`, `t_plan.md`, `asd-phase-plan.md`, `asd-phase-impl.md`): the plan's `## Dependencies` section is now required and carries a wave table; a task changing the dispatch or commit contract is ordered ahead of everything dispatched under it, alone in its wave. The impl phase schedules from that table instead of deriving its own topological sort, with a fallback for a plan authored before the rule.
- **Claude `effort` is validated at the emission site** (`sync.js`): against the same vocabulary the Codex counterpart already used, reached whenever the field is emitted rather than when a sibling field happens to be present. An invalid value previously shipped into the generated view, where the host ignored it while canon, the tier matrix and the README all claimed otherwise.
- **A corpus-wide citation sweep** (`tests/run.js`): every canon citation of the form file plus heading or bold label must resolve — 185 pinned relations, up from 20. It immediately found two dangling pointers whose target headings were renamed in an earlier release, both now retargeted.

### Changed
- **Whole-tree git commands are named and banned for a dispatched agent** (`git-strategy.md`, `custom-coding-rules.md`): `git add -A`/`-u`, `git add --renormalize`, `commit -a` and `git stash`, unconditionally — an agent cannot observe whether a sibling dispatch is in flight, so the conditional permission is the orchestrator's alone.
- **Agent-memory commit ownership covers the co-author case** (`git-strategy.md`, `artifact-layout.md`): the carve-out was justified by the author holding no commit tool, which is why it never reached a creator that does. Co-authorship is now defined where memory is — it can arise only between concurrent dispatches of the same agent, which share one directory.
- **A fail-first mutation must be restored before the agent's next tool call** (`code-style.md` §17), and a mutation left on disk is a defect regardless of what the suite reports.
- **The impl completion gate reads the round's diff** (`asd-phase-impl.md`): before committing or advancing, every path the round touched must be one its agents were authorised to touch. The `## Operations used` block grants the git command that gate needs — the obligation previously existed at a site with no tool to perform it.
- **The coverage-ledger enforcement splits its two cases** (`review-policy.md`): an incomplete or unverifiable ledger rejects and re-dispatches, while one whose content resolves every row in the wrong shape is transcribed once by the phase workflow, re-validated, and recorded as a deviation. Distrusting a verdict is warranted by missing evidence, not by a wrong container.
- **An External Review availability skip is a friction entry** (`external-review.md`), so a recurrence is visible to the next retrospective rather than only to the iteration that paid for it.
- **Six false single-source declarations were corrected** across `review-policy.md`, both review workflows and several agent bodies: a "not restated here" or "sole statement" claim that is false converts a self-declared contract into a trap, because reviewers use these declarations as the premise of findings. Where the restatement earns its place at the acting site, the declaration was narrowed instead.
- Reviewer bodies, both review workflows and several rule docs lost restated text that a tool grant, a validator or another file already owned — including thoroughness exhortations the coverage ledger enforces deterministically. `AGENTS.md`'s rule-doc list is a pointer at `core.md` "See also" rather than a second, already-drifted copy.
- Test coverage grew from 171 to 184 checks.

## v7.1.0

Remediation of every problem the sprint 008 retrospective identified. The theme this time is one-sided obligations: a rule that told one party what to do while the party who had to act read a different file, or read nothing at all. Reviews gain an evidence path for a dispatch that returns after its replacement, a correlated-interruption branch so one session-wide failure is recorded once rather than N times, and an outcome contract that forbids External Review returning nothing. The coverage manifest now carries the row vocabulary a reviewer must satisfy, published from the same constant the validator enforces. Nothing in consumer state changes shape; update through `/asd-update`, no migration script.

### Added
- **Manifest `vocabulary`** (`review-policy.md` "Coverage ledger", `runtime.js`): the allowed statuses per row type and the `p`/`f` placement rule now travel inside the manifest a reviewer is handed, instead of living only in prose it had to recall. Values come from one exported constant shared by the emitter and the validator, so published and enforced vocabulary cannot drift. Required in every manifest a phase workflow emits; optional to `validate-ledger`, which validates a manifest predating the field exactly as before and rejects one whose vocabulary diverges.
- **An outcome contract for External Review** (`external-review.md` "Outcome contract"): exactly two permitted returns — a verdict, or an availability skip naming its cause. Any inability to complete returns the skip, so the wrapper awaits the wrapped CLI inside its own dispatch and never backgrounds it; a return that is neither is not permitted and not a verdict, and its disposal is imported whole from the interrupted-dispatch rule. The agent's `FAILED` signal is gone, and `ABORT` is scoped to a precondition missing before any invocation.
- **A late-returning dispatch may now be recorded** (`review-policy.md` "Late duplicate return"): when a replaced dispatch delivers after its replacement's verdict was recorded, and carries an at-or-above-floor finding contradicting it, the phase workflow verifies that finding against source and records the more severe token. It holds for any replaced dispatch, External Review included. Previously the interrupted verdict never counted, which is right for bookkeeping and wrong for evidence.
- **Correlated interruption** (`review-policy.md`): one cause taking every dispatch in flight is recorded once as an iteration-level event, rather than arming the split trigger once per reviewer.
- **Criterion cost surfacing** (`checkpoints.md`): at the gates that already exist, a criterion's running cost is stated with the decision — iterations charged and fix rounds charged, both derived at read time from the review files and the decisions log, with no new state and no stored counter.
- **A conditional `Reachability:` line in the plan format** (`sprint-lifecycle.md`, `t_plan.md`): a task whose value depends on two phases agreeing names which two and on what, checked at plan approval. Absent means the task has no cross-phase dependency — deliberately not `Material risk`'s fail-closed semantics, and never input to routing.
- **Scope-time re-verification** (`sprint-lifecycle.md`, `asd-phase-scope.md`): a retrospective-derived acceptance criterion is checked against current `HEAD` before it becomes an `AC-N`, and the verification is recorded in `decisions-log.md`. A retrospective is written against the HEAD of the sprint that produced it and carries no evidence that its rows are still unresolved when a later sprint picks them up.

### Changed
- **Staging and commit ownership is stated whole** (`git-strategy.md`): a dispatched agent stages only the paths it authored and commits every path it authored before signalling completion. The rule previously stated only the negative half, and `asd-dev` was granted no git command at all — so the agent it governs could not follow it. That grant is now in the agent's tool policy, alongside the tester's.
- **Fix rounds run as one ordered chain, dev chain before tester chain, never concurrently** (`asd-phase-impl.md`): exactly one agent is in flight across a whole round. Parallel fix rounds each cost a review iteration in sprint 008 by introducing cross-file contradictions; initial-mode parallelism is unchanged.
- **A reviewer's proposed fix is verified against source before it is applied** (`review-policy.md` "Autofix vs escalation"). A prescription is a claim about source, not an instruction; an equivalent correct fix stays permitted, an unverified transcription does not.
- **Agent memory is single-homed and in the review surface in both modes** (`artifact-layout.md` "Agent memory"): the property was stated four times inside self-hosting carve-outs and nowhere for consumers. It is now stated once and cited, and the diff-reachability half names who commits a reviewer's memory writes so they reach a reviewed diff at all — a reviewer holds no commit tool.
- **Line-ending guidance is platform-neutral and the pre-commit lint form is named** (`code-style.md` §19): a scripted edit anchors on the file's actual EOL, a whole-file diff for a small edit is the symptom, and the check is `git diff --cached --check` — the bare form exits 0 once the damage is staged, so a stage-then-lint-then-commit sequence passed blind.
- `coverageManifestDigest` digests the manifest exactly as written; `manifest-digest --write` stamps the vocabulary into the file before digesting it. An earlier shape injected the vocabulary at digest time, which moved the identity of every manifest stamped before the field existed.
- Test coverage grew from 160 to 171 checks, and three existing assertions were re-pinned after going red on correct edits — a copy count became a single-owner-plus-citations property, an ordinal became a citation, and a header quotation became the delegation rule it was really about.

## v7.0.0

Remediation of every problem the sprint 007 retrospective identified, plus the fixes that remediation itself turned out to need. Reviews gain a contract for what happens when a dispatch dies mid-flight; routing learns to tell a risky change from a routine edit to a risky file; the `--apply` command stops succeeding silently when it did nothing; and several always-loaded rule docs get shorter. **Breaking:** a bare `node .asd/sync.js --apply` with no target paths now fails instead of reporting success, and the reviewer read-only guarantee is restated in the narrower form that is actually true. Update through `/asd-update`; no migration script is needed, because nothing in consumer state changes shape.

### Added
- **Split and interrupted review dispatch** (`review-policy.md` "Interrupted dispatch and split dispatch"): a contract for a read-only dispatch that dies before returning. The reviewer is re-dispatched fresh in the same iteration — never resumed, so "no dispatched reviewer is ever reused or resumed" stands unchanged — and the interrupted attempt is appended to `decisions-log.md` at the moment it happens, not at the verdict parse an interrupted dispatch never reaches. A reviewer interrupted twice on the same manifest digest is split into two fresh dispatches over disjoint `files` partitions, each carrying a complete digest-bearing manifest and the full rubric, with a union property checked before the two half-verdicts merge into one. An internal reviewer is never recorded as skipped and never satisfies DoD without a completed verdict; `APPROVE (skipped: …)` stays exclusive to an unavailable external provider.
- **Typed material risk in routing.** A plan task's `Material risk:` line now distinguishes risk to the change from risk to the artifact, and `routeTask` reads the distinction: a risky edit still routes to the most expensive tier, while a verifiable edit to a high-stakes file no longer does so by that fact alone. Both input shapes are accepted — a bare string keeps the previous force-critical semantics — so a consumer mid-upgrade is never blocked. Five class names (security, authentication, migration, public contract, workflow gate) are reserved: typing one of them `artifact` is rejected, so a fail-open path cannot be opened by mislabelling.
- **A record of which agent frontmatter fields the host actually honours** (`providers.md`), replacing a code comment that admitted one emitted field was undocumented.
- Test coverage for the new contracts and for content that had none: routing in both input shapes and at its reason-precedence boundaries, the `--apply` empty-target guard, the coverage-manifest partition property, and mirror checks over statements that must agree across files. The suite grew from 136 to 160 checks.

### Changed
- **BREAKING:** `node .asd/sync.js --apply` with no target paths now returns `ok: false` and exits 1, before the apply loop and before the hash-ledger recompute. It previously reported success, wrote nothing, and still refreshed the ledger — so `--check` and the ledger tests stayed green over stale generated views. Any automation invoking `--apply` without arguments must now pass the generated view paths it intends to write.
- **BREAKING:** the reviewer read-only guarantee is corrected, not weakened. Reviewers write no review artifact, code or doc — that is what lets the phase workflow own the review file — while `memory: project` is a separate write channel they do use and the host serves. External Review is a named carve-out: it carries `Bash` because a command-runner is required to invoke the wrapped CLI at all, so its guarantee is enforced on the wrapped subprocess instead. Documentation that asserted an absolute host guarantee was asserting something untrue.
- The documented form of the `--apply` argument now names what the tool actually matches — generated provider-view paths, never `.asd/` canon. The previous wording named the canonical path, so following the documentation produced a silent no-op.
- The external-review negative cache is consulted before the scope manifest is assembled, so a known-unavailable provider costs neither manifest assembly nor a dispatch.
- The over-engineering and structure/cohesion checklists bind at authoring time, not only at review, and the dev role loads them.
- The main orchestrator commits its own bookkeeping at phase exit, and a dispatched agent never commits orchestrator-owned files it did not author — previously unstated, and resolved defensively by agents at every phase boundary.
- Agent memory has a stated home at the provider-view root and never inside a sprint tree, and a sprint folder holds only what the path map names. The self-hosting review surface was narrowed from a blanket `.claude/**` exclusion to the generated subtrees, so hand-authored agent memory is reviewed like any other source.

### Removed
- **BREAKING:** `state.json.derived_handoff`, added and retired within this release. It cached a phase's derived scope list, but the writer and reader computed different diff bases on every cycle re-entry, so the handoff it existed for could not occur. No consumer state carries the field and no migration is required.

## v6.0.0

Sprints now keep a record of their own process friction and act on it. A per-sprint friction log captures workflow problems as they happen — a tool that would not launch, an agent that stalled, a rule that could not be followed — and a new `retro` phase analyses that log before the sprint closes, producing remediation and systemic improvement proposals split into consumer-project and ASD-framework actions. **Breaking:** the phase chain gains an eleventh phase between `impl-review` and `pr`, and the unused `state.json.escalations` field is removed. Update through `/asd-update`; the bundled `6.0.0` migration strips the retired key from an active sprint's state.

### Added
- **Friction log** (`<sprint>/friction-log.md`, `t_friction-log.md`): a per-sprint, append-only record of workflow malfunctions — rules, phases, gates, agents, skills, templates or provider tools that misbehaved or could not be followed. Created lazily on the first entry, archived with the sprint. Its boundary against the adjacent owners is explicit: code defects stay in `test-plan.md`, verdicts in `reviews/`, manual actions in `manual-steps.md`, decisions in `decisions-log.md`; an entry cites those ids and never copies what they hold.
- **`retro` phase**, unconditional and never no-op, running between `impl-review` and `pr`. It reads the friction log and writes `<sprint>/retrospective.html` (`t_retrospective.html`), then posts a short chat summary and advances to `pr`. Output is sprint-scoped and never promoted to a persistent doc.
- Two retrospective output classes, both split consumer-project vs ASD-framework so every row names the side that acts: **remediation**, one root cause and recommendation per friction entry; and **systemic proposals**, derived from how the sprint actually ran rather than from the entries, so an entry-free log still yields a non-empty retrospective.
- Test coverage for content contracts, not only Node sources: the suite now asserts the phase chain across `session-start.js`, the rule docs and README, every workflow's routing tokens and friction-append reference, the skill/workflow file set, the retrospective template's section shape, and that every managed file carries a hash-ledger entry.

### Changed
- **BREAKING:** `impl-review` emits `NEXT: retro` instead of `NEXT: pr` on a green terminal suite, and `pr` requires a completed `retro` — `<sprint>/retrospective.html` is a blocking DoD input. Consumer automation keyed on the ten-phase chain or on `impl-review` handing off directly to `pr` must be updated.
- The friction log's writer is the main orchestrator running each phase workflow, appending from what it observes — including what a dispatched agent's return text, signal or failure reveals. No agent writes the log and none is asked to self-report.

### Removed
- **BREAKING:** `state.json.escalations` — declared but never read by anything, and empty in every sprint that ever ran. The friction log is the single channel for an abnormal workflow event. Run `/asd-update`; the bundled `6.0.0` migration removes the key from an active sprint's state file, warning first if it somehow holds entries.

## v5.0.0

Workflow cost routing and adaptive user decisions. **Breaking:** standalone `asd-pm` removed; the main orchestrator owns its responsibilities. Update through `/asd-update`; migration removes unchanged framework-owned PM views while retaining consumer customizations for reconciliation.

### Added
- Generated Dev/Tester task variants share canonical instructions and permissions: mechanical (Haiku/Luna), critical (Opus/Sol); tier standard has no variant and dispatches the base agent (Sonnet/Terra). Objective risk routing and bounded escalation preserve the main model.
- Compact machine-validated coverage and local external-review preflight with bounded negative caching. The external wrapper uses a cheaper model while its actual review defaults to strong models.
- `user_gates: adaptive|strict`; absent legacy policy remains strict. Adaptive decisions retain actor, revision and evidence. Explicit user approval always gates sprint finalization and archival.
- Audit `auto|always|off`, accepting legacy `enabled|disabled`, with a frozen effective decision per sprint.
- External Review receives a structured scope manifest (`external-review/t_review-scope.json`: changed-file list, excluded paths, base/head refs) and resolves content from the repository itself, instead of being handed a rendered diff. `exclude_paths[]` bounds what the reviewer judges, never what it may read.
- The external-review preflight's negative cache has a canonical location, `.asd/project/external-cache.json`, gitignored as machine-local retry state.

### Changed
- Architect owns the complete audit; BA participates only for material domain ambiguity. Tester reuse and phase-scoped rule reads reduce repeated context.
- PR publication and sprint closure are separate. Confirmed merge and all technical quality checks remain mandatory.
- `impl-review` refuses to start on a dirty worktree, and `impl-test` commits its own tests and `test-plan.md` before handing off. The two compose: the iteration diff is computed from commits, so uncommitted work would otherwise be invisible to every reviewer.

### Removed
- **BREAKING:** standalone `asd-pm` agent — canonical source and generated views (`.claude/agents/asd-pm.md`, `.codex/agents/asd-pm.toml`); the main orchestrator absorbs its responsibilities, no spawned agent replaces it. Run `/asd-update`; the bundled `5.0.0` migration removes a consumer's unmodified generated PM views while leaving any hand-edited copy in place for manual reconciliation.

## v4.0.1

Codex-primary compatibility release for ChatGPT-backed runtimes. Delegate configuration now fails early with actionable diagnostics, generated skills use each provider's native invocation syntax, and cross-provider review behavior stays observable.

### Fixed
- Codex `sol` delegates now resolve to the supported `gpt-5.6-sol` model ID; all Codex agent model, effort, and sandbox combinations are validated before generation.
- Codex-generated skills render `$asd-*` commands without rewriting paths, URLs, or longer identifiers; Claude-generated skills retain `/asd-*` commands.
- Session recovery finds archived pre-merge sprints without reviving completed or malformed archives.
- Design and implementation review routing, incremental External Review scope, and wrapped-CLI availability reporting now match the canonical cross-provider contracts.

## v4.0.0

Review-loop cost revision: fewer reviewer dispatches, fewer test runs, fewer re-asks — without removing a gate — plus a versioned migration mechanism so the consumer-side churn this causes has a supported upgrade path. **Breaking** for any consumer automation keyed on agent names, reviewer verdict tokens, review file names, or `state.json`'s reviewer-keyed shape. Run `/asd-update`; the bundled `4.0.0` migration performs the consumer-side cleanup.

### Added
- **APPROVE latch** for design-review and impl-review (`sprint-lifecycle.md` "APPROVE latch", `state.json.reviews.<phase>.latched`): a reviewer that returned `APPROVE` on iteration N is not re-dispatched on later iterations of the same phase; its inherited `APPROVE` is still written to `verdicts["iter-NN"]` every iteration (the invariant every consumer of the verdict map relies on — DoD aggregation, the pr gate and the session-start hook never read `latched` for satisfaction). Cleared sprint-wide by a red full suite or by the existing rollback reset. External Review's availability-skip verdict never latches.
- **Two-tier test running** (`sprint-lifecycle.md` "Impacted test set"): every run in `impl`, `impl-test` and `impl-review` is scoped to the impacted set — diff test files, tests of changed units by reference search, AC-tagged tests, or the runner's native affected selector when `commands.yaml` names one — with a mandatory shared-infrastructure valve that degrades to the full suite. The full suite runs once per cycle, as impl-review's terminal step after every reviewer approved, dispatched to `asd-tester` and recorded in `test-plan.md` `Suite run`.
- **`commands.yaml` affected-test selector field** (`t_commands.yaml`), detected by `/asd-init` where the runner exposes one; absent → search-derived fallback.
- **Test-authoring bar** in `asd-tester` and `asd-phase-impl-test.md`: a test is written only for a real, material risk on the change surface; "no new test needed" is a recorded outcome. `code-style.md` §17's hypothetical-risk criterion governs both authoring and pruning.
- **Change-surface rule** in `review-policy.md`: a finding about unchanged code is invalid unless the change made it incorrect.
- **`core.md` "Context hygiene"** — seven rules making disk, not the transcript, a sprint's memory: clear at phase boundaries, compact only within a phase with a mandated summary shape, never mid-gate, dispatch by path not excerpt, fresh reviewer context per iteration, ~70% threshold. Replaces the old `## Compaction` 50% rule.
- **Versioned migrations** — `.asd/migrations/<version>.js`, one idempotent zero-dependency script per target version; `/asd-update` runs the pending ones ascending after the managed-path replacement, loaded from the freshly written tree, stops at the first failure and records `asd_version` only as far as the last success. Migration runner and ordering covered by `tests/run.js`.
- **`4.0.0` migration** — deletes the marker-carrying generated views of the nine retired agents (`.claude/agents/`, `.codex/agents/`, `.agents/skills/`), adds the selector field to `commands.yaml` when absent, warns when an active sprint sits in a review phase. Never touches `config.yaml` values, sprints, persistent docs, or custom rules/skills/agents/hooks.
- **`sync.js` orphan handling**: `--check` reports generated views with no canonical source and exits non-zero; `--apply` deletes them only when they carry the ASD ownership marker — an unmarked file is a consumer's own and is reported, never touched.

### Changed
- **Internal code reviewers 5 → 2.** `asd-reviewer-correctness` (bugs, security, best practice, contract drift, AC coverage trace, UI conformance / tokens / accessibility) and `asd-reviewer-efficiency` (over-engineering, structure/cohesion, design principles, performance budgets, complexity, anti-patterns, regressions) carry every predecessor rubric item as a named section with a section-coverage ledger. Verdict tokens `[REVIEW-<phase>-correctness|efficiency]`; review files `correctness.md` / `efficiency.md`; same keys in `state.json`. `review.scoped_fan_out`'s diff-derived predicates now skip a rubric *section* (`n/a: <predicate>` in the ledger), never the agent. impl-review internal roster = correctness + efficiency + documentation + testing; design-review = correctness (UI section, only with a ux-spec/design-system draft) + efficiency + documentation.
- **Dev agents merged** into `asd-dev` (server/CLI/library and UI, consuming `DESIGN.md` tokens where UI applies; production code only). `plan.md` tasks no longer carry a backend/frontend owner split.
- **Renamed** `asd-test-engineer` → `asd-tester`, `asd-ux-designer` → `asd-ux` (scope unchanged). Agent roster 16 → 12.
- **Model/effort tiers**: `asd-dev`, `asd-tester` → `high` effort (sonnet / terra); `asd-pm` and `asd-advisor` → `fable` / `high` and `sol` / `high`.
- **`code-style.md` §7**: no comments inside function bodies (the `// TODO(sprint-…)` marker is the sole exception); "WHY not WHAT" applies to doc comments only; type docs state purpose only, member docs state purpose never implementation. Enforced by `asd-reviewer-documentation` at severity `high`. The rule governs the framework's own Node code too — the former `AGENTS.md` exemption is gone.
- `impl-test`'s suite gate is impacted-only; `impl`'s gate stays build + lint (a dev may run the impacted subset, never authors or prunes tests); the pr gate's "tests pass" check is content-scoped against the recorded `Suite run` `HEAD` and re-runs on any diff — it no longer relies on impl-review being read-only. Pre-4.0.0 `"skipped: <predicate>"` verdict strings still count as satisfied at that gate.
- `sync.js --apply` fails closed: a target matching no plan entry is `not-found`, `ok: false`, exit 1, and the whole batch aborts (previously reported `applied: true`).

### Removed
- Agents `asd-reviewer-quality`, `asd-reviewer-implementation`, `asd-reviewer-ui`, `asd-reviewer-simplification`, `asd-reviewer-performance`, `asd-backend-dev`, `asd-frontend-dev`, and the old names `asd-test-engineer`, `asd-ux-designer` — canonical sources and generated views (the `4.0.0` migration removes a consumer's).
- `core.md` `## Compaction` (absorbed by "Context hygiene").
- Agent-level dispatch skips under `review.scoped_fan_out` (now section-level).

## v3.1.0

Doc-links-and-autonomy revision: gated artifacts are now written to disk first and reviewed in the real file via a path link instead of being dumped into chat, and non-gate agent uncertainty routes to a new read-only advisor agent instead of interrupting the user. No user approval was removed from any gate that decides a phase advance.

### Added
- **`asd-advisor` agent** (`.asd/agents/asd-advisor.md`) — a read-only consultation agent (no `Write`/`Edit`/`Bash`; `sandbox_mode: "read-only"`; `fable`/`sol` model families) that any agent may dispatch when it is uncertain about a non-gate decision. It gives advice only; it cannot write files and it never stands in for a user-facing HARD gate. Agent roster goes 15 → 16.
- **`ADVICE_NEEDED` signal** with a uniform relay branch in all ten `asd-phase-*` workflows: a dispatched agent emitting it gets an advisor consult and execution resumes — it never halts the phase and never becomes a user question. Consults are capped per workflow and the advisor cannot recurse into itself.
- **Write-then-review-accept gate class** defined once in `checkpoints.md`: the creator writes the artifact to its path, posts the absolute path plus a short delta summary in chat, the user reviews the actual file, and an explicit `accept` advances the phase while any other feedback revises the same file in place. Revision is always in place — no `-v2` files, no duplicate drafts — and each `accept` appends a decisions-log entry naming the artifact path.

### Changed
- **Gate table rewritten row by row** in `checkpoints.md` and `asd-pm`'s mirror of it, splitting every gate into two explicit classes (approve-before-write vs write-then-review-accept). Moved to write-then-review-accept: `sprint.md` (scope), `plan.md` (plan), and the design phase's per-artifact rows for `prd.html` / design-system / `ux-spec.html` / `adr.html`, plus `concept.html`, `stack.html`, `DESIGN.md`, `design-system.html`, `accessibility.html` in the standalone setup skills. Unchanged as approve-before-write: `audit` merge approval, `impl` assessment, `impl-test` removal approval, `impl-review` final verdict, `pr` opening confirmation — these gate a decision or phase advance, not an artifact draft.
- **Chat no longer carries artifact bodies.** For every write-then-review-accept gate the chat message is a path link, a brief delta summary, and any open questions. Approval stays explicit and stays recorded in the decisions-log.
- `asd-concept`, `asd-stack`, `asd-design-system` section loops are write-first: each section is written to disk before its lock-in question, and their skeleton writes are now guarded on the target file's own on-disk existence so an edit-mode dispatch can no longer overwrite real content with a placeholder. A revision loop re-runs the affected regeneration/lint passes before re-accepting, so derived artifacts are never accepted stale.
- `language-policy.md` reconciles the accept vocabulary and the chat/docs language split for review messages: the artifact stays in `language.docs`, the link-and-summary message in `language.chat`.

### Removed
- **design-promote's final-mutation gate and its step-8 per-persistent-write gate**, both redundant re-confirmations of draft content the user already accepted at draft time. design-promote's **decomposition** and **new-subsystem** gates are explicitly retained as approve-before-write — they are structural decisions about persistent-doc/C4-registry layout that draft acceptance never showed the user. The phase now writes its own decisions-log entries and `state.json`, then posts a non-blocking post-promotion summary.
- The design phase's `c4-full/` artifact gate — `c4-full/` now carries no approval gate of any kind.

## v3.0.0

Lean-workflow revision: a full audit of the framework's artifacts, phases, and agents, implemented as compressions and conditional dispatch. Sprints produce materially less text per artifact and dispatch fewer agents on unrelated changes; no `checkpoints.md` user approval gate was removed.

### Added
- `state.json` `reviews.impl.iteration_heads["iter-NN"]` field, recording the `git rev-parse HEAD` sha at the start of each impl-review iteration so iteration 2+ diffs scope to commits since the previous iteration, not just the last commit. A sprint already in flight when this field shipped has no entry for earlier iterations — the iteration-2+ diff computation falls back to the iteration-1 base-branch diff instead of resolving an absent key to an empty diff, noting the widened scope in that iteration's decisions-log entry.
- Optional `review.scoped_fan_out` config key (`enabled`/`disabled`, default absent = `disabled` = full fan-out): when `enabled`, the UI and Performance impl-review reviewers are skipped for iterations whose diff contains no UI surface / no executable file and no perf-budgets section, cutting review dispatch cost on unrelated changes. Absent from an existing consumer's `.asd/project/config.yaml` (this repo's own included) — `/asd-update` never touches consumer-owned config, so add `review: { scoped_fan_out: enabled }` manually to opt in; the seeding template for newly-initialized projects already includes it.
- Standing Definition of Done for every sprint declared once in `sprint-lifecycle.md` "Plan file format" (AC coverage, green suite at `impl-test`, reviewers green at `impl-review`). `plan.md`'s own DoD section now carries only sprint-specific additions.
- Explicit rule that an absent optional section in `audit.md` means an empty finding set, not an unperformed check — replacing the mandated placeholder rows that previously carried that distinction.
- `state.json` accepts a `"skipped: <predicate>"` verdict value for a reviewer not dispatched under `review.scoped_fan_out`, distinct from an absent key (dispatch lost) and from `null`. The `pr` DoD check and the SessionStart hook both treat it as satisfied, never as missing.
- `asd-init` seeds a C4 "build to view" command into the generated `commands.yaml`, plus `.gitignore` entries for C4 build output.
- `t_adr.html` gained an optional per-decision "Fold target" line naming the persistent doc that absorbs the decision and the `owns:` clause justifying it.

### Changed
- **BREAKING:** ADRs are now **sprint-scoped only** (`<sprint>/design/adr.html`) with sprint-local numbering (`ADR-1`, `ADR-2`, …). The persistent `docs/architecture/adr/` tree is gone and ADRs are never promoted as a standalone document type; the `superseded`/`deprecated` statuses were dropped as unreachable. At `design-promote`, each approved decision folds into whichever existing persistent doc already declares ownership of its subject in `responsibility.owns` — never via a lookup table. When nothing owns it, that is a Complication Approval, not a licence to invent a document. Migration: existing `docs/architecture/adr/` files are consumer-owned and untouched by `/asd-update`; keep them as historical records or fold their content into the owning subsystem docs at your convenience.
- **BREAKING:** the decisions log is now per-sprint (`<sprint>/decisions-log.md`), created at `scope` and archived with the sprint, instead of a single project-wide `.asd/project/decisions-log.md`. A durability rule requires any decision whose value must outlive the sprint to also be written into an existing persistent home (`docs/` fold target, `CHANGELOG.md`, `.asd/project/stubs.md`) — never a new document type. This repo's own prior history in `.asd/project/decisions-log.md` is untouched and frozen (closed with one final entry), not deleted — it was never in `managed_paths`, so existing consumers are unaffected until they adopt this convention via a future full-profile sprint.
- Review files persist a coverage **summary line** plus the verbatim `n/a` list and every non-passing row, instead of full per-file ledger tables. The gate itself is unchanged: reviewers still return a complete ledger and it is still validated on the returned text before the file is written — only what gets archived shrank.
- When every `documents.*` flag is disabled, `design` / `design-review` / `design-promote` collapse into **one** deterministic no-op check at design entry: a single `state.json` write sets `phase = "design-promote"`, records all three names in `skipped_phases`, and emits one decisions-log line. Phase count stays at ten and `PHASE_CHAIN` is unchanged, so a resumed session mechanically advances to `plan`.
- Audit phase dispatches BA and Architect **in parallel**; both now return their sections as text and the workflow assembles `audit.md` (matching the existing reviewer pattern). `audit.md` was removed from both agents' write allowlists.
- Phase workflows write `state.json` inline for mechanical, non-gate field updates instead of dispatching `asd-pm`. PM is still dispatched wherever a user gate is involved (audit approval, plan approval, impl assessment, PR confirmation, design-promote confirmations) and its write allowlist is unchanged.
- `impl-test` re-entry is incremental: the strategy and prune passes scope to the delta since the previous entry and `test-plan.md` is amended rather than rewritten. The suite gate stays a full, unconditional run.
- The `pr` DoD re-runs tests and lint only when content outside `.asd/sprints/**` and `.asd/project/**` actually changed since the `Suite run` recorded in `test-plan.md`, and reads review verdicts from `state.json` with a review-file parse as explicit fallback.
- `design-system.html` regenerates **once per sprint** at `design-promote`, and only when `DESIGN.md` was actually touched, instead of on every token change. The `checkpoints.md` design-gate file triple is unchanged — the same three files are still required.
- The PRD compression applies to the **sprint draft only** (User stories + Acceptance criteria, optional one-line Problem); Goals and Non-goals remain required for the persistent requirements document. The Documentation reviewer's rubric distinguishes the two so a correctly-reduced draft is not failed.
- C4 sprint drafts are **delta patches** against the persistent registry (full-schema authoring only when no registry exists yet), and C4 build output is no longer committed.
- The shared HTML shell emits the mermaid CDN script only for documents containing a diagram and the auto-TOC only above a section-count threshold. Artifacts remain self-contained single files — no shared stylesheet was introduced.
- The AC→code trace now has exactly one owner (the Implementation reviewer). Manual-steps handling, the tech-reference precondition, and stub handling were deduplicated to their rule-doc SSoT with pointers from the consuming agents.
- Template compressions to `audit.md`, `plan.md`, `test-plan.md`, `prd.html`, `ux-spec.html`, and `accessibility.html` reshape those artifacts for every consumer on `/asd-update`. There is no per-project opt-out dial: content already authored is untouched, but newly generated artifacts follow the reduced structure.

### Removed
- **BREAKING:** the `t_api.html` template is deleted outright. API contracts fold through the same open-set rule as ADRs — into a subsystem doc, `stack.html`, a project-generated OpenAPI/SDL/proto artifact, or, only when nothing owns them, a new document via ordinary Complication Approval with no pre-made template. Migration: existing `api.html` files are consumer-owned and are not deleted or rewritten by `/asd-update`; fold their content into the owning doc when you next touch that surface.
- Dead `state.json` fields `subsystems_touched` and `new_subsystems` (declared and written, read by nothing). Archived sprints keep them; the resume path assumes neither their presence nor their absence.
- `test-plan.md`'s "Change surface" section (recomputable via `git diff --stat`, and the workflow computes it anyway); "Added tests" reduced to the Regression-proof column.
- The Manual-verification section from `t_review.md` — `test-plan.md` is now its single home.
- `ux-spec.html`'s "New components" section (duplicated by `design-md-delta.yaml`, which is what `design-promote` actually applies); "Component usage" is now optional and off by default.
- `accessibility.html`'s per-domain scope paragraphs; the i18n section is now opt-in.
- The terminal decisions-log append in `pr` merge mode — it wrote into an already-archived folder, and `state.json` plus the merged PR already record the fact.
- The decisions-log dispatch from `asd-concept`, `asd-stack`, `asd-design-system` (the authored document is the record) and from `asd-init` (config changes get no durable trail).

### Deprecated
- Project-wide `.asd/project/decisions-log.md`. Frozen with one closing entry, never deleted; new decisions go to `<sprint>/decisions-log.md`.

## v2.0.0

### Changed
- **BREAKING:** the project-wide persistent documentation root moves from `design/` to `docs/` across every canonical ASD source and generated provider view. Migrate an existing consumer as follows:
  1. Move the old root:
     - No existing `docs/` directory: `git mv design docs`.
     - Already have a `docs/` directory (e.g. your own project docs): do NOT run `git mv design docs` (it would nest `design/` inside your existing `docs/`, producing `docs/design/...` and silently splitting the corpus) — instead move the three subtrees individually: `git mv design/product design/architecture design/ux docs/` (only correct if `docs/product`, `docs/architecture`, `docs/ux` don't already exist in your `docs/`; if any of them do, resolve the collision manually file by file before continuing).
  2. Fix the `designmd-lint` / `designmd-export` aliases in your own `.asd/project/commands.yaml` (these are consumer-owned and are never touched by `/asd-update`).
  3. Run `/asd-update`.
  4. Run `/asd-sync` immediately after.

  Between `/asd-update` and `/asd-sync` there is a split-brain window where `.asd/rules` already say `docs/` but your generated `.claude/`, `.codex/`, and `.agents/skills/` views still say `design/` — do not skip or delay the `/asd-sync` step. Nothing auto-migrates and nothing errors: a skipped step produces a silently split documentation corpus (e.g. `DESIGN.md` linted at the old path while agents author/review the new one), not a crash.

## v1.2.0

### Added
- SemVer + `CHANGELOG.md` discipline for self-hosting sprints: `pr` phase bumps `asd_version` and adds a changelog section before PR open, tags and publishes a GitHub Release on merge (`git-strategy.md` "Versioning & Changelog").
- Mandatory `git fetch` + fast-forward check against `origin/<base_branch>` before creating a sprint branch, and an explicit rule against committing or pushing directly to `git.base_branch`.
- PR title now required to follow Conventional Commits (becomes the squash-merge commit subject); PR body template gained Verification, Version, and Related issues sections.

### Changed
- Branch protection enabled on `main` (no force-push, no deletion, required `sync-check` status); squash-merge is now the only allowed merge strategy with auto-delete of merged branches.

## v1.1.0

Baseline — pre-dates this changelog; see git history and `.asd/project/decisions-log.md` for prior changes (self-hosting bootstrap, multi-provider support, impl-test phase).
