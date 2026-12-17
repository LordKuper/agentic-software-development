# ASD — Agentic Software Development

A multi-agent workflow for **Claude Code and Codex** that drives software projects end-to-end through fixed-shape sprints: from concept and tech-stack definition, through design and review, all the way to a green PR.

ASD works with any technology stack. The main orchestrator dispatches 9 specialized agents (Dev, Tester, reviewers, researcher, advisor, scout) and coordinates 19 skills.

Both providers run from one canonical source under `.asd/` (agents, skills, hooks); `.asd/sync.js` generates each provider's own view (`.claude/`, `.codex/`, `.agents/skills/`) and keeps them in sync. See [`.asd/rules/providers.md`](.asd/rules/providers.md) for the canonical/provider path map and semantic-operation mapping.

---

## Why use it

- **Repeatable structure.** Every sprint follows one of two fixed-shape workflows, chosen at sprint start — no improvisation, no forgotten steps (see "Workflows").
- **Documentation that stays alive.** Persistent docs (concept, stack, UX) update on every sprint instead of rotting; architecture decisions fold into whichever of them already owns the subject.
- **Reviews that converge.** Iteration severity floor stops reviewers from nitpicking the same low-severity issue forever, computed per review wave in impl-review. Each iteration dispatches reviewers with clean context, so verdicts aren't biased by the authoring that produced the artifact. Each internal reviewer must return a complete coverage ledger — every scoped file and every checklist rule accounted for — and the phase skill validates that full ledger before writing, rejecting and re-dispatching any reviewer whose ledger is incomplete, so no file or rule is skipped silently. The validated return is persisted as-is through `node .asd/runtime.js persist-review`, with a findings JSON beside it.
- **Brownfield-friendly.** The audit phase reads any existing docs and code (in any format and location) and reverse-engineers them into the workflow's structure.
- **One source of truth.** SSoT iron rule is enforced by the Quality rubric's SSoT entry, documentation economy by the Efficiency rubric's Documentation economy entry.
- **Subsystem-aware.** A subsystem registry (`docs/architecture/subsystems.md`) organises persistent docs per subsystem, with an optional LikeC4 or Mermaid C4 diagram.

---

## Requirements

- **Claude Code and/or Codex CLI** — pick one as your primary runtime, or use both; ASD generates a working provider view for each
- **Node.js** — used by the SessionStart hook, `.asd/sync.js`, and by the optional Google Labs `designmd` and `LikeC4` CLIs
- **Git** — required (sprint = branch)
- **gh CLI** — required, installed and authenticated (`gh auth status`); `/asd-init` stops without it, and every sprint PR is opened and merged through it

Run the primary sprint in Claude Code (`.claude/agents/*.md` and `.claude/skills/`) or Codex (`.codex/agents/*.toml` and `.agents/skills/`). Both run the same canonical workflow. External Review uses a separate CLI process during the review phases. Its default is Codex CLI under Claude Code and Claude CLI under Codex. Under Codex, `review.codex_profile` can select a local profile for a second Codex process with its own inference provider.

When External Review is enabled, `/asd-init` and review preflight probe the selected CLI, including its `system.tools` override. An unavailable route or active negative cache records an explicit skip and the unreviewed files in the review output, with entries in the decisions log and friction log. A skip never latches. The wrapper runs the CLI once over its whole scope, retrying once under the outcome rules. In impl-review, waves bound the scope size. [External Review contract](.asd/rules/external-review.md)

### Codex with a ChatGPT account

Codex delegates use the canonical family map (`sol` → `gpt-6.2-sol`, `terra` → `gpt-6.1-terra`, `luna` → `gpt-6-luna`, `astra` → `gpt-6.2-astra`). Use Codex CLI 0.167.0 or later for `gpt-6.2-sol` with ChatGPT authentication. For a delegate startup error about an unsupported model, verify the installed CLI and check the generated agent view against the canonical mapping with `node .asd/sync.js --check`. [Model family map](.asd/rules/providers.md#model-family-resolution)

Optional external tools auto-detected by `/asd-init`:

- **LikeC4 CLI** — for C4 architecture model rendering (`project.diagram_tool: likec4`, needs decomposition enabled)
- **`@google/design.md`** — for DESIGN.md token lint and Tailwind/DTCG export

---

## Install

Clone ASD into the root of your project (NOT into a subdirectory):

```bash
cd /path/to/your-project
git clone https://github.com/<owner>/agentic-software-development.git .asd-tmp
cp -R .asd-tmp/.asd .asd-tmp/.claude .asd-tmp/.codex .asd-tmp/.agents .
rm -rf .asd-tmp
```

Or, if your project is empty:

```bash
git clone https://github.com/<owner>/agentic-software-development.git my-project
cd my-project
rm AGENTS.md CLAUDE.md README.md   # these belong to the ASD repo, not your project
```

> **Do not copy this repo's `AGENTS.md`/`CLAUDE.md` into your project.** They document how to develop the ASD framework itself and are meaningless in a consumer project. Your project's `AGENTS.md`/`CLAUDE.md` are generated by `/asd-init` from `.asd/templates/t_AGENTS.md`/`t_CLAUDE.md` — do not create them by hand.

After cloning, open the project in Claude Code or Codex. The SessionStart hook prints a summary in the invocation form for whichever provider you're in — Claude Code: `[ASD] No active sprint. Run /asd-sprint to begin, or /asd-init to set up the workflow.`; Codex: `[ASD] No active sprint. Run $asd-sprint to begin, or $asd-init to set up the workflow.`

**Provider setup:** the `.claude/` and `.codex/`/`.agents/` trees above are pre-generated from `.asd/` canon, so both providers work immediately after cloning — run `node "$(git rev-parse --show-toplevel)/.asd/sync.js" --check` any time to verify they're still in sync (`/asd-sync` if not) — self-locating, works from any directory in the repo (a bare `node .asd/sync.js` only resolves from the repo root). Codex additionally requires trusting the project's `.codex/hooks.json` before its hooks run; `/asd-init` warns about this on first setup.

---

## Updating ASD

Once installed, pull newer framework versions without re-cloning. Run inside Claude Code:

```
/asd-update
```

This fetches the latest framework files from the ASD repo's `main` branch and replaces **only framework-managed paths** — your project keeps everything it owns.

| Updated (overwritten) | Never touched |
|---|---|
| `.asd/rules/`, `.asd/templates/` | `.asd/project/` (your config, custom rules) — except a release migration's release-mandated key renames and removals, plus the value mappings, key insertions and shipped-comment rewrites that carry a renamed or removed key's or value's intent in `config.yaml` |
| `.asd/agents/`, `.asd/skills/`, `.asd/workflows/`, `.asd/hooks/`, `.asd/migrations/`, `.asd/sync.js`, `.asd/runtime.js` | `.asd/sprints/` (your sprint work) |
| `.asd/release-manifest.json` itself | `docs/` (your persistent docs) |
| | `AGENTS.md`, `CLAUDE.md`, `.claude/settings.json`, `.codex/hooks.json` |
| | your own custom skills / agents / hooks |

The managed set is the SSoT list in `.asd/release-manifest.json`'s `managed_paths` (installed by the steps above), walked recursively file-by-file with a per-file conflict check — a file you hand-edited since the last update is never silently overwritten. Your own custom skills/agents/hooks living beside the managed set are never touched.

After the managed-path replacement, `/asd-update` runs any pending `.asd/migrations/<version>.js` script — one per ASD version — in ascending order, for every version strictly newer than your installed `release-manifest.json.asd_version` up to this release's target. A version already applied is skipped, never re-run. The runner stops at the first failing migration, reports which one failed and what it had already done, and records `asd_version` as the last migration that succeeded (never an unrecorded intermediate) — or the full target version when every pending migration succeeds, including when none were pending. A real retry runs pending migrations even when all managed files are current.

`/asd-sprint` also offers this update at the start of a new sprint: when the remote `release-manifest.json` is newer it asks whether to update now or continue, runs the update on the sprint branch, commits it, and halts so you restart the session and run `/asd-sprint` again. The check is skipped when resuming a sprint and when `self_hosting: enabled`; an unreachable remote only warns.

**How it stays safe:** the updater fetches and classifies every managed file *before* it writes or deletes anything, and skips any unresolved conflict.

**Preview first** — list what would change without writing:

```bash
node "$(git rev-parse --show-toplevel)/.asd/skills/asd-update/update.js" --dry-run
```

That command is also the manual fallback if you prefer running it outside Claude Code — self-locating, so it works from any directory in the repo. It needs `tar` on PATH (bundled with Windows 10 1803+, macOS, Linux) and Node >= 16.7.

After a real run, `/asd-update` runs `/asd-sync` and checks `.asd/project/config.yaml` against the installed template. This includes partial updates and successful runs that find ASD already current. Preview and version lookup stay read-only. The raw `update.js` command reports provider drift via `node .asd/sync.js --check`. Follow a direct update with `/asd-sync` or `node .asd/sync.js --apply <generated-view-path...>` to regenerate the named views.

The update reports missing, duplicate and invalid settings by dotted path. If you opt into `/asd-init` from the update, it proposes only missing values and applies the additions you approve. Run `/asd-init` separately to repair invalid or duplicate settings.

> **After updating, reconcile `.claude/settings.json` and `.codex/hooks.json` yourself.** They hold your permission allowlist and hook registration; the updater and sync only ever merge in their own hook entries, never rewrite the rest of the file. If an update added a hook or skill, you may need to register it there manually.

This repo runs `node .asd/sync.js --check` in CI on every push or PR to `main`. The JSON `items` report shows generated-view drift and, in a self-hosting checkout, stale release hashes as `ledger-stale` for `.asd/release-manifest.json`. In consumer projects the updater's hashes describe the upstream baseline, which can differ from local canon. A valid `--apply` refreshes the release hashes. If only the hashes need refreshing, apply one current generated target. Passing an invalid target, including the manifest itself, exits nonzero and identifies the path before making any writes.

An **orphan** is a generated provider view whose canonical source was deleted or renamed. `--check` exits nonzero for an ownership-marked orphan. `--apply` deletes it only when explicitly named and requires `--force` for `orphan-modified`. An unmarked file is reported and left alone. Deleting a marker-owned orphan also prunes its now-empty parent directory. [CI sync check](.github/workflows/sync-check.yml)

---

## Quick start

```text
/asd-init           # interactive setup: language, decomposition mode, tools, git (requires authenticated gh)
/asd-concept        # define the project concept (vision, users, value)
/asd-stack          # define the tech stack (proposed from the concept)
/asd-design-system  # define the design system (tokens, components, a11y) — optional, also auto-gated in the design phase
/asd-sprint         # start your first sprint
```

`/asd-sprint` walks you through the sprint phases automatically, thirteen for `standard` and eleven for `lite` on the current revision. Checkpoints follow the sprint's gate policy. See [Workflows](#workflows) and [Checkpoints](.asd/rules/checkpoints.md).

---

## Workflows

Choose one workflow at the first scope step. Scope freezes the choice in `state.json.workflow` and its revision in `workflow_revision`. The current graphs live in `.asd/workflows/<name>.json`.

- **`standard`** — the full thirteen-phase chain below. Design-review dispatches `asd-reviewer-combined` plus External Review. Impl-review dispatches Quality and Efficiency plus External Review.
- **`lite`** — an eleven-phase chain for lean changes: `scope → audit → plan → test-design → impl ⇄ impl-test → impl-review → design-promote → cleanup → retro → pr`. Acceptance criteria come from `sprint.md`. Impl-review dispatches `asd-reviewer-combined` plus External Review. Design-promote writes enabled persistent docs from the accepted implementation.

Existing sprints without a workflow revision retain the legacy route from `plan` directly to `impl`. Older state without a workflow name reads as `standard`. Use `node .asd/runtime.js workflow-route --state <sprint>/state.json` to inspect the effective route.

| Phase | standard | lite |
|---|---|---|
| **scope** | yes | yes |
| **audit** | yes | yes |
| **design** | yes | — |
| **design-review** | yes | — |
| **design-promote** | after design-review, promotes drafts | after impl-review, promotes the accepted implementation |
| **plan** | yes | yes |
| **test-design** | yes | yes |
| **impl** | yes | yes |
| **impl-test** | yes | yes |
| **impl-review** | 2 internal reviewers + External | 1 combined internal reviewer + External |
| **cleanup** | yes | yes |
| **retro** | yes | yes |
| **pr** | yes | yes |

See `.asd/rules/sprint-lifecycle.md` "Workflows" for the full rule set.

### Workflow overview (standard)

The current `standard` graph has thirteen phases:

```mermaid
flowchart TD
    scope["scope<br/><i>Orchestrator</i>"] --> audit["audit<br/><i>Orchestrator</i>"]
    audit --> design["design<br/><i>Orchestrator</i>"]
    design --> dreview["design-review<br/><i>Combined · External</i>"]
    dreview -->|CONCERNS — autofix & re-iterate| design
    dreview -->|all APPROVE| dpromote["design-promote<br/><i>Orchestrator</i>"]
    dpromote --> plan["plan<br/><i>Orchestrator</i>"]
    plan --> testdesign["test-design<br/><i>Orchestrator · Tester</i>"]
    testdesign --> impl["impl<br/><i>Dev</i>"]
    impl --> itest["impl-test<br/><i>Tester</i>"]
    itest -->|code defects — back to test-fix mode| impl
    itest -->|impacted set green| ireview["impl-review<br/><i>Quality · Efficiency · External</i>"]
    ireview -->|findings — back to review-fix mode| impl
    ireview -->|terminal suite red — code defects| impl
    ireview -->|all APPROVE + terminal full suite green| cleanup["cleanup<br/><i>Orchestrator</i>"]
    cleanup --> retro["retro<br/><i>Orchestrator</i>"]
    retro --> pr["pr<br/><i>Orchestrator</i>"]

    classDef review fill:#fff3cd,stroke:#d39e00,color:#1a1a1a;
    classDef done fill:#d4edda,stroke:#28a745,color:#1a1a1a;
    class dreview,ireview,itest review;
    class pr done;
```

`test-design` traces material risks to accepted behavior and records selective fail-first evidence or deferral in `test-plan.md`. It runs before initial implementation. `impl`, `impl-test`, and `impl-review` form one cycle. `impl` writes production code only (a plan-declared `Test-only` Task, run by `asd-tester`, excepted) — its gate is build + lint + every `commands.yaml` `checks` entry. `impl-test` verifies early evidence against implemented behavior, fills coverage gaps, prunes redundant checks with surviving coverage, and runs the **impacted set** (tests touched by the change surface, not the whole repo): code defects route back to `impl` (test-fix mode), a green impacted run advances to `impl-review`. Review findings route back to `impl` (review-fix mode) and return through `impl-test`. Once every required reviewer is APPROVE (or already latched from an earlier iteration), `impl-review` runs the sprint's **one full-suite check** before advancing to `cleanup` — a red run there fixes test defects in place and re-runs, or, for code defects, exits to `impl` (test-fix mode) and clears every reviewer's APPROVE latch. The `impl⇄impl-test` loop is uncapped — it ends on a green impacted run, an escalated blocker, or a stalemate: two consecutive impl-test entries routing the same defect set (compared by `node .asd/runtime.js defect-stalemate`) escalate `FAILED: stalemate` to you; `impl-review` keeps its iteration cap.

| Phase | What happens |
|---|---|
| **scope** | Orchestrator refines your raw idea into a coherent sprint goal through staged solution design. It captures supplied requirements, researches options with `asd-researcher` and asks unresolved questions that affect the outcome. The `approach choice` stays a hard gate before any `AC-N`, with the choice recorded in `research.md`; runs retro intake, putting each open retro finding from the last archived sprint to you for an explicit include/reject/defer (framework-upstream rows are shown, not dispositioned); triages the project's own open GitHub issues in every project, each put to you for include/reject/defer, none auto-closed; lists each open PR for a merge/include/close/defer choice, none by default, and each due accepted-debt stub (`stubs-due`) for renewal or an `AC-N`; under self-hosting also the ASD repo's open `[asd-retro]` issues (rewriting a non-English marker issue to English in place first) — duplicates and already-resolved ones are closed with evidence, the rest go to you; triage labels are automatic and a single authorisation covers planned rewrites and closes; creates the sprint branch and folder and checks that the seeded state can accept review verdicts |
| **audit** | Orchestrator reads every existing doc bearing on the touched areas, plus the code; a canonical ASD doc wins a contradiction, an unsettled one is your hard decision; identify gaps, risks and stubs to resolve. Before declaring a missing check or bound, search tests for the concern's identifiers and cite the result. |
| **design** | Orchestrator produces enabled document drafts and standalone UI mockups, with section lock-in and artifact acceptance where applicable |
| **design-review** | 1 combined internal reviewer (Quality and Efficiency rubrics in one pass) plus External Review iterate to APPROVE |
| **design-promote** | Orchestrator decomposes approved sprint drafts per subsystem and promotes them to persistent `docs/` |
| **plan** | Orchestrator decomposes work into Tasks with checkbox subtasks, traces each to PRD acceptance criteria, assigns each to a dispatch wave; maps each user decision to an AC/Task or Out of scope, and runs the `commands.yaml` build once (`FAILED` names the failing command). Schedules compile-only test adaptations first in the next wave and keeps each wave build green. Verifies infrastructure command references and pinned deployment images, and records alert-key behavior under retention, threshold changes, recovery without new data and clock rollback. |
| **test-design** | Tester maps material risks to accepted expectations and chooses proportionate checks. Records the baseline and selected failing test or a reason to defer. The handoff can document a no-op. |
| **impl** | Dev implements Tasks — or fixes impl-review findings (review-fix mode) or impl-test defects (test-fix mode); no tests written here, except a plan-declared `Test-only` Task, dispatched to `asd-tester`. Dev may run the exact named feedback check granted in the handoff. Run build/lint and every `commands.yaml` `checks` entry (a non-zero exit fails the gate), commit per Conventional Commits. Before review-fix, verify the fix's command and API references. A critical fix brief names the finding class and every site that uses its mechanism. |
| **impl-test** | Tester preserves the early record, verifies implemented behavior, prunes justified redundant or brittle checks, fills gaps and runs the impacted set (and, when `commands.yaml` carries `smoke`, that command once at the green exit; a failure is a code defect); every added test carries a gap proof, and `impl-test-close --green` records the line delta (`test-delta`), refusing a missing gap proof or an added-lines surplus with no `Allowance`; at entry 1 it removes `temporary(<NNN>)` tests of earlier sprints, and a sprint whose scope asks for a suite revision runs the tester's suite-revision mode; records everything in `test-plan.md`, each regression proof with its failing command, non-zero exit code and test name; code defects route back to `impl`. A large first entry can record independent named runs and reuse current results after interruption. For a proved prose-only review fix, the orchestrator runs the affected contract areas and records `none` directly. |
| **impl-review** | 2 internal reviewers (Quality, Efficiency) plus External Review. Quality checks expectations against accepted behavior, including changed assertions, snapshots and removed coverage. A large scope is reviewed as up to 3 sequential review waves, each with its own iteration counter (`lite`: always one wave); routes findings back to `impl` review-fix mode; once every wave's reviewers approve, runs the sprint's one full-suite check (through `test_durations` when set, recording the ten slowest tests; a red test outside the impacted set becomes a friction entry naming the selection miss) — green advances to `cleanup`, red exits to `impl` test-fix mode and clears every APPROVE latch; a pre-existing defect an internal reviewer saw in unchanged code (`pre-existing:` finding, below `critical`) is filed as a GitHub issue instead of fixed, and each reliability-checklist item matching the reviewed files joins the reviewer's rules; an agent-memory finding is fixed in place by its owner's memory-fix dispatch in the phase that finds it, never a `D-N` or phase transition |
| **cleanup** | Orchestrator, with no dispatch, review or gate: commits any dirty bookkeeping, records a checkpoint in the decisions log, then removes what the sprint made superfluous only on clear evidence (debug output, commented-out blocks, scratch files, fixtures no remaining test reads, unreferenced code), each removal its own `chore(cleanup)` commit; never a test file; verifies with build, lint and the impacted tests (the safety valve applied unless `safety_valve: disabled`), reverting a removal that breaks one, and appends one decisions-log record line; `cleanup: disabled` in `config.yaml` makes it a no-op |
| **retro** | Orchestrator reads the sprint's friction log and writes `retrospective.html` in two classes: remediation traced to `F-N` entries, and systemic proposals for a cheaper next sprint (derived from how the sprint ran, not bounded by the entries); findings sharing a root cause merge first, one an existing rule already covers is dropped citing it, and each survivor gets a one-line `Guardrail`, its `Home`, and a stable row id (`A-N` for Actions, `P-N` for Systemic proposals, `N` the table's 1-based row ordinal) — every row marked as acting on the consumer project or the ASD framework, never applied by retro (a consumer project's `asd` rows are published as `[asd-retro]` issues on the ASD repo, in English whatever `language.docs`, unless `upstream_issues: disabled`, containing nothing project-specific; a Home of `.asd/project/reliability-checklist.md` is a reviewer check added or removed at the next scope, and retro stamps each item this sprint's findings cited and proposes removing one unhit for three sprints; a guardrail a command's exit can decide takes a check as Home, a `commands.yaml` `checks` entry, and a suite over its duration baseline or holding an `Allowance` yields a suite-revision proposal); an entry-free log skips remediation only, proposals still ship; a duration section summarises the sprint's timing ledger (summary table, the top 5 longest plus every over-30-minute machine operation, and every user wait checked for an avoidable escalation; "No timing data" without a ledger); closes with a chat summary |
| **pr** | DoD verification (under `safety_valve: disabled`, cleanup's green impacted verification satisfies the tests check) + `gh pr create`, then ASD waits for the PR's checks (up to 60 s for them to register, 30 min to finish) and merges it through `gh` in the same run, with no confirmation (a `gh` failure is `FAILED` naming the fix); one PR per sprint; the PR body lists each impl-review wave whose External Review was an availability skip, with its unreviewed files; a consumer PR body lists each included issue as `Closes #N`, and merge mode closes one the merge left open, and each included PR (an `AC-N` line ending `(PR #N)`) still open. Exit tokens are `done` (merge confirmed) and `await-merge` (merge blocked by a failing or timed-out check, a conflict or a branch-protection rule: the PR stays open and a later `/asd-sprint` resumes it). A merged PR completes the sprint with no user gate; under self-hosting the merge step also publishes the tag and release on the commit carrying the sprint's version bump, then closes the sprint's included `[asd-retro]` issues (the PR body lists them as `Refs #N`, never a closing keyword; idempotent; while it is missing, each `/asd-sprint` asks to retry it or continue without it). Nothing is written on the base branch: the next sprint's scope archives the merged sprint (archive move, terminal state) as its first commit |

During implementation, `timing-summary` reports each wave's dispatch completions and deduplicated context bytes from the bundles sent to agents. Before a terminal full-suite run, `suite-git-check` verifies the worktree and reports its commit for the runner to compare with the expected SHA. Both Git checks use the suite's environment. See [operation timing](.asd/rules/sprint-lifecycle.md#operation-timing) and the [implementation review workflow](.asd/workflows/asd-phase-impl-review.md#rules).

You can resume an interrupted sprint at any time: `/asd-sprint` first fast-forwards the base branch from `origin`, reads `state.json`, runs the attribution check on the sprint branch, detects the current phase, and dispatches the matching phase skill. When starting a new sprint (not on resume, and skipped when `self_hosting: enabled`), after the dirty-tree check it compares your installed ASD version with the remote's; if a newer one exists you choose to update now or continue (an unreachable remote only warns). Updating runs `/asd-update` in sprint-mediated mode at scope step 1 on the sprint branch, commits the result, then halts asking you to restart the session and run `/asd-sprint` again.

---

## Slash commands

User-facing commands available at any time. Invocation form differs per provider — same skill either way: Claude Code uses `/asd-*`, Codex uses `$asd-*` (or its `/skills` picker, or implicit description match):

| Claude Code | Codex | Purpose |
|---|---|---|
| `/asd-init` | `$asd-init` | Initialize the workflow or edit settings in diff mode. Writes every setting explicitly. Seeds the context ceilings and `checks.context`, and reports missing lint/format or type-check gates with an adoption path. `scope` and `impl` also run it for a sprint- or plan-declared settings change. |
| `/asd-concept` | `$asd-concept` | Form or edit `docs/product/concept.html` (4 entry variants: no-idea / vague / clear / brownfield) |
| `/asd-stack` | `$asd-stack` | Form or edit `docs/architecture/stack.html` (proposed from the concept; same 4 variants) |
| `/asd-design-system` | `$asd-design-system` | Form or edit `docs/ux/DESIGN.md`, `design-system.html`, `accessibility.html` (3 entry variants: greenfield / constraints / brownfield) |
| `/asd-sprint` | `$asd-sprint` | Start a new sprint or resume the active one |
| `/asd-update` | `$asd-update` | Update framework infrastructure, run pending release migrations, run `/asd-sync`, and offer missing settings via `/asd-init`. See [Updating ASD](#updating-asd) and [authorized settings writes](.asd/rules/core.md#invariants). Also available during `/asd-sprint`'s new-sprint version check. |
| `/asd-sync` | `$asd-sync` | Reconcile generated provider views (`.claude/`, `.codex/`, `.agents/skills/`) with canonical `.asd/` sources — unedited files are regenerated with no question, a hand-edited one gets a per-file overwrite/keep/diff choice, never a silent overwrite; runs automatically after `/asd-update` |

Phase skills (`asd-phase-*`) are dispatched by `/asd-sprint` or `$asd-sprint`. Use the sprint menu to start a fresh test-design round and to roll back from a later phase. Direct use of `asd-phase-test-design` resumes an already selected test-design round.

---

## Agents

Nine specialized agents are canonically defined in `.asd/agents/` and generated per provider: `.claude/agents/*.md` for Claude Code, `.codex/agents/*.toml` for Codex. Each declares a model family alias per provider (Claude: fable/opus/sonnet/haiku; Codex: sol/terra/luna/astra) and reasoning effort. `.asd/sync.js` resolves aliases to model IDs via `.asd/release-manifest.json`'s `model_families` table. Effort is shown as `model/effort`. The `haiku` family passes through to Claude Code's `haiku` alias: Haiku 5.5 on the Anthropic API, Haiku 4.5 on Bedrock, Vertex and Foundry unless `ANTHROPIC_DEFAULT_HAIKU_MODEL` is set. [Provider model families](.asd/rules/providers.md#model-family-resolution)

**Orchestrator session model.** ASD never sets the main orchestrator's model; it is your session model. Recommended: Opus at `medium` effort as the default, Fable for long unattended or large runs. Raise effort before changing models; the dispatched agents below carry their own tiers.

**Model quota handling.** Codex follows the workflow failure path when quota prevents a dispatch. Claude Code retries once if a compatible alternate is available, preserving the role and grants and logging the model and reason. [Quota overrides](.asd/rules/providers.md#model-quota-overrides)

Only the main orchestrator and its inline skills prompt you for a discrete decision. Claude Code uses `AskUserQuestion`. Codex uses the native choice widget when available, with the same choices in chat as a fallback. Both wait for your explicit answer. Creators relay hard or unresolved decisions as `QUESTION`. Reviewers use their `Escalations` or `Stalemate` verdict sections. [Provider mapping](.asd/rules/providers.md#semantic-operations---host-convention), [agent relay](.asd/rules/agent-protocol.md#relay)

### Creators (2)

| Agent | Claude | Codex | Role |
|---|---|---|---|
| `asd-dev` | sonnet/high | sol/high | Server/CLI/library code and UI code (no tests; consumes DESIGN.md tokens where UI work applies) |
| `asd-tester` | sonnet/high | sol/medium | All tests: pre-implementation test design, authoring and pruning, implemented behavior and suite runs (recorded with Scope `full` when every test file ran with no test-name filter, `named` for a named or name-filtered run, else `impacted`), manual verification specs. In review-fix it commits test changes before running the check and records the verified `HEAD` when the tested code, tests and stubs match that commit. Runs plan-declared `Test-only` Tasks in `impl`. |
| `asd-dev-escalated` (variant) | opus/high | sol/xhigh | `asd-dev` for a task routed above `standard` (migration, broad repository reasoning, unfamiliar cross-domain work) |
| `asd-dev-mechanical` (variant) | haiku/high | terra/high | `asd-dev` for verified deterministic, low-risk tasks |
| `asd-tester-runner` (variant) | haiku/medium | luna/medium | `asd-tester` running a named suite scope (impl-review terminal suite, impacted re-runs, first-entry area runs), recording the run and reporting pass/fail with the first failure lines. |

The orchestrator owns the sprint artifacts, state, decisions, manual-step validation, Git and release sequencing. `asd-dev` variants `-mechanical` (Haiku/Terra high) and `-escalated` (Opus/high and Sol/xhigh) keep the base role's permissions. The `standard` tier uses the base (Sonnet/Sol high). Routing escalates on qualifying change risk or a failed objective check. The base tester (Sonnet/high and Sol/medium) authors and triages, and `-runner` (Haiku/Luna medium) executes and records a scoped command. All tiers retain independent review.

Dev and Tester carry `WebFetch`/`WebSearch` (Codex `web_search: "live"`), each scoped by its own `## Tools`, and `Bash` limited by their run-command policy (`commands.yaml` commands plus `git add`/`git commit` for their own work; Dev may run only the exact named test granted in the handoff); they are the only two agents holding a commit tool (`.asd/rules/git-strategy.md` "Commit before review").

### Reviewers (3 internal + 1 external)

Reviewers write no review artifact, code or doc on any provider; on Claude `memory: project` serves them `Write`, and policy, not config, keeps it to their own memory directory (scope: `review-policy.md` "Gate Verdict Format"). On Claude, `persist-review` checks changes to the reviewer's memory against its pre-dispatch baseline before writing the review or findings. A hit goes to the reviewer's memory-fix dispatch, and the orchestrator commits the fix. The 3 internal Claude reviewer agents list no `Write`/`Edit`/`Bash` in `tools`. On Codex a subagent inherits the parent turn's sandbox and a custom agent file cannot override it, so every Codex reviewer's read-only is policy-bound (`providers.md`), never host-enforced, and the internal reviewers write their return file under the inherited grant. External Review's subprocess enforces read-only access with `codex exec --sandbox read-only` or `claude -p ... --restricted --tools "Read,Grep,Glob"`. The wrapper runs it in the foreground. Under Claude Code it sets the Bash timeout to 600000 ms and passes the prompt on stdin from a scratch file that it deletes afterward. Under Codex it pipes the prompt on stdin directly. Every reviewer returns its verdict as final text; each internal reviewer also writes it verbatim to its `.asd/tmp/<sprint>-<phase>-<iteration id>-<reviewer>.return.md` file, and the orchestrator writes External Review's returned text to a scratch file — either is what `persist-review --in` reads; the dispatching phase workflow writes the review file. Every reviewer gets its scope per `.asd/rules/review-policy.md` "Scope hand-off": its own file list, a precomputed `.diff`, whole files as context only. External impl-review applies the same exclusions to the list and patch, including carried-over files. In consumer projects this excludes `.asd/`, `docs/` and generated views. In self-hosting it includes canonical ASD sources and excludes project settings, sprint records and generated views. "Reviewer responsibility" there is the sole owner map — one reviewer per concern per workflow roster, one file list per reviewer.

Web grants split per reviewer: Quality and the combined reviewer carry `WebFetch`/`WebSearch` (Codex `web_search: "live"`), each scoped by its `## Tools`. Efficiency and External Review carry neither (Codex `web_search: "disabled"`).

| Agent | Claude | Codex | Phase(s) | Scope |
|---|---|---|---|---|
| `asd-reviewer-quality` | opus/high | sol/high | `standard` impl-review | Bugs, security, contracts, best practices; AC-N→code→check trace; test adequacy, removal validity and fail-first proof; documentation accuracy (SSoT, template adherence, in-code doc comments, stub resolution); UI conformance (DESIGN.md tokens, a11y) n/a-able (see below). Receives every file in scope, impl-review plus `test-plan.md` and its segments. |
| `asd-reviewer-efficiency` | opus/high | sol/high | `standard` impl-review | Over-engineering, structure/cohesion, complexity-vs-value, duplication/reuse, runtime token cost, documentation economy, change-size proportionality, test-suite cost, perf budgets, regression, anti-patterns — perf sections n/a-able (see below). Receives every file in scope. |
| `asd-reviewer-combined` | opus/high | sol/high | `standard` design-review, `lite` impl-review | Single-pass reviewer for `standard`'s design-review and `lite`'s impl-review: applies the Quality and Efficiency rubrics (their documentation entries only when a documentation file is in scope), plus its own overall-quality entry. Receives every scoped draft (design-review), every file in scope plus `test-plan.md` and its segments (impl-review). |
| `asd-external-review` | haiku/high | luna/high | both | Runs the selected external CLI over a structured scope manifest with a file list and `.diff`, parses its output, maps severity and detects stalemate. `persist-review --floor` applies the floor. |

Reviewers emit a machine-parseable first-line verdict token: `[REVIEW-<phase>-<reviewer>]: APPROVE|CONCERNS|FAIL`, where `<phase>` is `design` or `impl` and `<reviewer>` is `quality | efficiency | combined | external`. External Review's first line may also be the skip form, per `.asd/rules/external-review.md` § Outcome contract.

**Diff-scoped rubric-section gating** (always on — SSoT: `.asd/workflows/asd-phase-impl-review.md` step 5): Quality and Efficiency (in `lite`, Combined) are always dispatched in impl-review (`standard`'s design-review gate: `asd-phase-design-review.md` `## Rules`); two diff-derived predicates instead mark a rubric SECTION `n/a: <predicate>` inside that reviewer's own returned coverage ledger, so the agent never loads that domain's inputs for the n/a'd section. Quality's UI conformance section is n/a only when no file in the iteration's scope list is a UI surface; Efficiency's five performance sections are n/a only when both no perf-budgets section exists in `custom-coding-rules.md` and the scope list contains no executable file (conjunctive). Each n/a'd section re-enters automatically the moment a qualifying file re-enters the diff. `checkpoints.md`'s impl-review approval gate is unaffected (`review-policy.md` DoD table).

An **APPROVE latch** persists per phase per reviewer key in `state.json` — in impl-review, per review wave: a reviewer that returned APPROVE on iteration N is not re-dispatched on N+1+ within the same wave, and counts as satisfied at that wave's DoD. A red full suite at the end of impl-review (see below) clears every latch sprint-wide; at each later iteration of a wave `latch-refresh` also clears the latch of each reviewer whose reviewed files a production-code change since the previous iteration touched (every latched reviewer when no manifest listed the file).

### Scout (1)

Read-only, dispatched by the orchestrator only for scans at audit, plan and cleanup. Returns a path:line-cited summary of code or documents for a question and the paths it is given; judgment, decisions and every artifact stay with the orchestrator, which keeps its own context lean by delegating the verbose reading. Reads with `Read`/`Glob`/`Grep` only, never writes, never runs a command (on Codex policy-bound: a subagent inherits the parent sandbox).

| Agent | Claude | Codex | Role |
|---|---|---|---|
| `asd-scout` | haiku/medium | luna/medium | Read-only code and document summaries with path and line citations. [Codex file access](.asd/rules/providers.md#semantic-operations---host-convention) |

### Researcher (1)

| Agent | Claude | Codex | Role |
|---|---|---|---|
| `asd-researcher` | sonnet/high | sol/high | Read-only research and solution design during scope, design, plan and standalone concept, stack and design-system work. Returns cited findings and alternatives to the orchestrator. |

### Advisor (1)

Read-only, consulted by Dev or Tester (never a reviewer, `.asd/rules/agent-protocol.md` "Relay") on non-gate uncertainty — an open question about approach, interpretation, tradeoff, or fact-finding that doesn't itself gate writing an artifact or advancing a phase — and by the orchestrator before it puts an agent `QUESTION`, a `FAILED`, a repeated stall, a stalemate, a review-cap override or a reviewer FAIL escalation to you, and on an ambiguous review-finding route. Always returns a free-text recommendation with rationale that the caller may accept, adapt, or override; on a HARD gate (`checkpoints.md`) it names the gate and never authorizes it. Never emits a verdict token, never writes or edits anything (on Codex policy-bound: a subagent inherits the parent sandbox), and never prompts you directly. Carries `WebFetch`/`WebSearch` (Codex `web_search: "live"`) for fact-finding. An escalation's advice is shown to you beside its options and recorded in the answer's decisions-log entry; no review file, no ledger entry.

| Agent | Claude | Codex | Role |
|---|---|---|---|
| `asd-advisor` | fable/high | astra/medium | Advisory consultation on non-gate uncertainty, before orchestrator escalations and on ambiguous review-finding routes |

---

## User gates

`adaptive` lets the main orchestrator pass routine audit/plan/assessment/review and already-authorized document decisions with recorded authority, evidence and artifact revision. `strict` retains explicit pauses. Material new scope/product/UX/stack/architecture/contract decisions, quality waivers and review-cap overrides retain hard gates. PR publication, expenses, external commitments, sensitive irreversible actions and out-of-scope test deletion are not categorical ASD hard gates; applicable permissions, authority and quality checks still apply. All modes retain build/lint/tests/review coverage and confirmed-merge requirements.

ASD uses the host's interactive choice tool when available and numbers options consecutively when it must ask in chat. [Host decision routing](.asd/rules/providers.md#semantic-operations---host-convention)

## Configuration

All settings live in `.asd/project/config.yaml`. `/asd-init` writes explicit values for the complete shipped schema, including settings inactive under the selected configuration. Re-initialization proposes values for missing keys and preserves valid choices unless you edit them.

`/asd-update` checks config completeness at completion. Explicit empty and disabled values count where the schema allows them. To disable AI attribution, use the unquoted `ai_attribution: disabled` under `git:`. Sprint-mediated init validates completeness before applying the approved settings.

```yaml
user_gates: strict        # adaptive | strict — hard gates always require user approval

self_hosting: disabled   # enabled | disabled — ASD developing itself through its own workflow

cleanup: enabled          # enabled | disabled — dead-code removal phase before retro

safety_valve: enabled     # enabled | disabled — widen for unbounded or suite-wide infrastructure impact

upstream_issues: enabled  # enabled | disabled — publish open retro `asd` rows on the ASD repo in consumer projects

documents:                # sprint document settings
  audit: auto              # auto | always | off; any other value blocks scope
  prd: enabled              # enabled | disabled; design/prd.html + persistent requirements
  ux_spec: enabled          # enabled | disabled; sprint ux-spec drafts and persistent ux-spec docs
  design_system: enabled    # enabled | disabled; design-system gate and design-md-delta
  adr: enabled               # enabled | disabled; adr.html (sprint-scoped only; folds into existing persistent docs at design-promote)

language:
  chat: en          # language for chat with you
  docs: en          # language for user-facing artifacts

project:
  subsystem_decomposition: enabled    # enabled | disabled
  mockup_format: html                 # none | html | claude_design | figma
  diagram_tool: likec4                # none | likec4 | mermaid (any diagram also needs decomposition enabled)

backward_compat: migration            # strict | migration | none

review:
  external_review: enabled            # enabled | disabled
  codex_profile: ""                   # named local Codex review profile under Codex; empty keeps the default route
  iterations_low: 1                   # cumulative-budget severity floor
  iterations_medium: 1
  iterations_high: 2
  iterations_critical: 10

system:
  tools:
    codex_command: ""                 # override when External Review uses Codex; empty = PATH lookup
    claude_command: ""                # override when wrapping Claude CLI under Codex; empty = PATH lookup

git:
  base_branch: main
  branch_pattern: "sprint/{n}-{slug}"
  ai_attribution: enabled             # enabled | disabled; disabled keeps Claude/Codex attribution out of commits and PRs
```

`project.mockup_format` selects standalone HTML, Claude Design, Figma Design or `none` independently of `documents.ux_spec`. Scope freezes the mode for the sprint, using `none` for non-UI work. Lite creates mockups at scope and promotes them after implementation review. Standard creates them at design and includes them in design review and promotion, including mockup-only sprints. UX specs link to available previews. The release migration keeps the previous effective format, including `none` wherever the old UX-spec setting suppressed mockups. See [legacy sprint recovery](.asd/rules/sprint-lifecycle.md#mockup-format) and [UI mockup rules](.asd/rules/design-system.md#12-authoring-token-decisions-rule-survival).

Figma needs a connected remote integration and edit access to a Design file you supply or approve creating. ASD records links to editable frames for review, implementation and promotion. If it cannot write, you choose temporary local HTML or wait for access. The project setting stays on Figma. [Figma setup](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/)

---

## Shared HTML styles

Persistent ASD documents share `docs/ux/html-assets/{tokens,styles}.css`. Each sprint keeps its own copy and a digest of its prepared tokens under `design/mockups/html-assets/` so the snapshot can be checked after archival. Promotion binds local HTML to the live project pair and rebases other relative references as needed. The shared resources cover the theme, typography, layout, tables, navigation, reusable components and print rules. `DESIGN.md` remains the source for product tokens. See the [token rules](.asd/rules/design-system.md#6-no-hardcoded-values) for binding component typography in CSS.

New and updated HTML use the shared assets. Existing inline documents remain readable and migrate at their next edit. Run `node .asd/runtime.js html-assets --mode prepare`, then `--mode bind --html <file>` and `--mode check --html <file>` with the same command. Add `--sprint <directory>` for sprint HTML. After updating a shared CSS file, run check without `--html` to check all linked pages in that scope. See the [HTML artifact contract](.asd/rules/artifact-layout.md#html-shell-wrapping-mandatory) for the lifecycle and validation details.

## Folder structure

After `/asd-init`, your project looks like:

```
your-project/
├── .asd/                            # canonical source — SSoT for the whole workflow
│   ├── release-manifest.json        # schema/asd version, managed-path list, model-family table; drives /asd-update + sync.js
│   ├── sync-state.json              # last-written digests for managed-block / JSON-merge targets (committed)
│   ├── sync.js                      # generator: canon -> .claude/ + .codex/ + .agents/skills/ (--check / --apply)
│   ├── runtime.js                   # deterministic helper: config completeness (`config-check`), task-cost routing, external-review preflight, per-reviewer coverage-manifest emission (`--base/--head` writes the manifest's `.diff` patch, one file per distinct list and range, and authorizes compact `pureRename` rows on renames with identical content and mode; `--rename-map <json>` (a plan's declared map) collapses each hunk that only applies its substitutions to one line per file, and every whole-file deletion collapses to one line naming the path and deleted line count, `review-waves` sizing only the remainder; `--test-plan` adds `test-plan.md` to Quality's and Combined's impl-review lists; `--full-files <path> --full-base <sha>` adds External Review's carried-over files, diffed over that base — in design-review, without `--full-base`, left out of the snapshot diff and read whole; `--checklist <path>` adds the reliability-checklist items whose trigger matches the reviewer's files to its rules and `--base-ref <ref>` reads its rubric from that git ref; `--reviewer external` emits External Review's scope manifest plus its own `.diff`, with the same path exclusions; `--scope-only` returns the file list without writing either artifact; `--reviewer combined` composes the single-pass combined reviewer manifest from the Quality/Efficiency rubrics), coverage-ledger validation, manifest digests, impl-test defect-stalemate comparison (multi-`## Defects`-section fail-closed), review-wave measurement and division (`review-waves`: lines, files and diff bytes against thresholds, recorded in `waves.json`; `--single` fixes one wave for `lite`) and a wave's iteration-1 list at current paths (`wave-files --nul` keeps Git's NUL-delimited paths intact), agent-memory content check on the staged diff (`memory-check`), the pre-commit header-length, trailer-placement and memory check the one-command commit form runs, requiring each named path to have staged changes and no unstaged changes, including both sides of a rename (`commit-check --message-file <file> -- <paths>`, or `--subject "<header>"` for a trailer-less commit; with `git.ai_attribution: disabled` also rejecting a Claude or Codex `Co-authored-by:` trailer), the sprint-start attribution check (`attribution-check`, run by `/asd-sprint` on the sprint branch after scope and at resume, a tracked settings file committed as `chore(sprint): reset AI attribution`, an untracked or ignored one edited but never staged: silent unless `git.ai_attribution: disabled`, else it resets re-enabling `attribution`/`includeCoAuthoredBy` entries in the project `.claude/settings.json` and `settings.local.json`, splicing only the changed keys in place and never writing a file or `.claude/` directory that is a symlink or junction, leaving a file with uncommitted changes (`-- <file>`) untouched while it processes the other, one line per fix, and prints a Codex hint where `.codex/` exists; it also puts a missing or different `attribution` of `.claude/settings.json` to `{"commit": "", "pr": ""}` (one line per change) and records it in `.asd/sync-state.json`; sync's merge carries the same value and drops it again under `enabled` only while `.asd/sync-state.json` records sync or the check as its writer, a value already there before either changed it staying the user's), impl-test entry closing (`impl-test-close`, filling `HEAD analysed`, appending the decisions-log line and refusing an `Added tests` row with no `Gap proof`; `--green --base <ref>` also records `Line delta` in `Suite run` and refuses a surplus of added test lines with no `Allowance`; repairable row failures return the file, check and cause for the tester to repair), the test-versus-other line delta (`test-delta --base <ref>`, counting the `test_paths` globs), due accepted-debt stubs (`stubs-due --stubs <path> [--today YYYY-MM-DD]`), context-size ceilings (`context-check`, listing each bundle or file over its ceiling in `.asd/project/context-ceilings.json`, and each present project rules file or reliability checklist with no ceiling (`ceiling: null`); `--seed [--bundles]` writes the file, or adds only its missing keys to an existing one), `design-tokens` rebuilds the `design-system.html` token table; `html-assets` prepares, binds and checks local shared CSS, design-review iteration draft snapshots (`draft-snapshot`, copying draft content under the iteration dir; `--snapshot <prev iter dir>` diffs against it from iteration 2; pass the iteration directory itself to `--snapshot` and `--previous`; a missing draft copy produces an addition patch, and an empty patch for a nonempty delta is a refusal), retro candidate discovery (`retro-candidates`, consumer `asd` rows tagged `upstream`, a section with no table read as zero rows), every reviewer/External return persisted to its review file plus findings JSON (`persist-review`; `--floor <severity>` applies External Review's severity floor in code and records the dropped count; numeric finding IDs are normalized before duplicate and reference checks; the reviewer memory baseline checks newly introduced content before either artifact is written), the scratch directory (`scratch-dir`, creates and prints `.asd/tmp/`), decisions-log rotation into the next `decisions-log.NNN.md` segment on a phase change outside the impl cycle (`rotate-decisions --sprint <dir> --to <phase>`), a review iteration's verdicts and APPROVE latches recorded in `state.json` (`record-verdicts --state <state.json> --phase design|impl --iteration <N> --verdict "<key>=<value>[;…]"`), read-only seeded state validation against the same verdict writer (`review-state-check --state <state.json>`), one rule-doc section by heading (`section --file <path> --heading <text>`), a role's per-phase context bundle from the `providers.md` grant table (`context --role <agent|orchestrator> --phase <phase> --out <file>`, passed to every dispatch as `inputs.context`; `--base-ref <ref>` reads the review-policy, external-review and checklist-template refs from that git ref), a fix round's stale APPROVE latches cleared (`latch-refresh --state <state.json> --sprint-dir <sprint>`), reliability-checklist `Last hit` stamps and removal candidates (`checklist-hits --checklist <path> --sprint-dir <sprint>`), subagent stall detection (`agent-liveness --agents <id,…> --interval 300 [--budget-min <n>] [--returns <json>]`, an id whose reviewer return file passes the `persist-review` checks counting as done) and the operation-timing ledger (`timing` appends open/close records, merging repeated `--attrs` flags and splitting on semicolons or commas that introduce another assignment, filling a dispatch open's missing `tier`/`model`, appending nothing for a close of a never-opened id or an open of an id the ledger already holds, never gating and warning on stderr on a write failure; `timing-recover` closes stale open records after an interruption; `timing-summary` prints the per-kind totals, the slow set, the user waits, the dispatch `context_bytes` and the `suite_full` run time against its baseline for retro)
│   ├── tmp/                         # scratch directory (`runtime.js scratch-dir`), self-ignoring via its own `.gitignore`; helper files and reviewer return files
│   ├── rules/                       # workflow rules (role/phase-scoped reads), incl. providers.md, agent-protocol.md
│   ├── templates/                   # artifact templates (t_*.html / .css / .md / .yaml / .c4), incl. t_AGENTS.md / t_CLAUDE.md, t_reliability-checklist.md
│   ├── agents/                      # 9 canonical agent specs plus declared tier variants (JSON frontmatter: claude{} + codex{} blocks)
│   ├── skills/                      # 19 canonical skill specs (SKILL.md)
│   ├── workflows/                   # 13 phase orchestration files, each with its agent-facing phase rules (referenced by path, not generated) + 2 workflow definitions (`standard.json`, `lite.json`, see "Workflows")
│   ├── hooks/                       # canonical session-start.js (--provider claude|codex)
│   ├── migrations/                  # one zero-dependency Node script per ASD version, run by /asd-update in ascending order
│   ├── project/
│   │   ├── config.yaml              # workflow settings
│   │   ├── commands.yaml            # build/test/lint/run + optional smoke, test_paths, test_durations, `checks` map + design.md lint
│   │   ├── context-ceilings.json    # seeded project and bundle byte ceilings for `runtime.js context-check`, which also enforces the fixed 62,351-byte LF-normalized standalone skill total
│   │   ├── custom-common-rules.md   # universal rules — all agents, all phases
│   │   ├── custom-design-rules.md   # design / design-review rules
│   │   ├── custom-coding-rules.md   # impl / impl-test / impl-review rules (incl. perf budgets)
│   │   ├── stubs.md                 # project-global TODO registry
│   │   ├── reliability-checklist.md # lazy; cross-sprint reviewer guardrails (CL-N rows, path-glob trigger); /asd-update never touches it
│   │   └── retro-backlog.md         # lazy; cross-sprint disposition of open retro rows; /asd-update never touches it
│   └── sprints/
│       ├── <NNN-slug>/              # active sprint (one at a time); `research.md` (scope), decisions-log.md, test-plan.md and `timing.jsonl` (the append-only operation-timing ledger, committed with phase bookkeeping) created here; decisions-log.md and test-plan.md rotate into numbered `decisions-log.NNN.md` / `test-plan.entry-NN.md` segments so neither grows unbounded (`artifact-layout.md`); archived with the sprint
│       └── archived/<NNN-slug>/     # moved here by the next sprint's closure write, by the next sprint's scope, with no user gate; completed sprints immutable
├── .claude/                         # generated Claude Code view
│   ├── agents/                      # 12 agent definitions: 9 roles + 3 tier variants (*.md)
│   ├── skills/                      # 19 skill definitions (SKILL.md)
│   ├── hooks/                       # SessionStart hook (Node.js)
│   ├── agent-memory/<agent>/        # hand-authored, never generated — see "Agent memory" in artifact-layout.md
│   └── settings.json                # hook registration + permissions allowlist (JSON-merge: ASD owns only its own entry)
├── .codex/                          # generated Codex view
│   ├── agents/                      # 12 agent definitions: 9 roles + 3 tier variants (*.toml)
│   ├── hooks/                       # SessionStart hook (Node.js)
│   └── hooks.json                   # hook registration (JSON-merge: ASD owns only its own entry); requires trust before hooks run
├── .agents/
│   └── skills/                      # 19 skill definitions for Codex (SKILL.md) — Codex only reads skills from here, not .codex/
├── docs/                            # persistent docs (grow across sprints)
│   ├── product/
│   │   ├── concept.html
│   │   └── requirements/<subsystem>.html
│   ├── architecture/
│   │   ├── stack.html
│   │   ├── subsystems.md            # subsystem registry (mermaid mode: + inline diagram)
│   │   ├── <subsystem>.md           # purpose + key paths per subsystem
│   │   ├── c4/                      # likec4 diagram source (diagram_tool: likec4 only)
│   │   └── tech-reference/<tech>-<version>.md
│   └── ux/
│       ├── DESIGN.md                # Google Labs format token source
│       ├── design-system.html       # rendered live preview
│       ├── html-assets/             # live token and style CSS shared by persistent HTML
│       ├── accessibility.html
│       ├── mockups/                 # promoted from the sprint's design/mockups/
│       └── <subsystem>.html         # ux-spec per subsystem
├── .agnix.toml                      # this repo only (self-hosting): agnix config for `checks.agnix`, CC-SK-007 disabled with its reason
├── AGENTS.md                        # SSoT rules hub, read by both providers
├── CLAUDE.md                        # thin: managed block importing @AGENTS.md
├── README.md                        # this file
└── <your project source>
```

`.asd/` is canonical and hand-edited; `.claude/`, `.codex/`, and `.agents/skills/` are generated by `.asd/sync.js` and committed so the project works immediately after checkout — never hand-edit a generated file, edit its `.asd/` source and re-run sync. Exception: `.claude/agent-memory/<agent>/` is hand-authored, not generated — see [`.asd/rules/artifact-layout.md`](.asd/rules/artifact-layout.md) "Agent memory".

When `project.subsystem_decomposition: disabled`, persistent docs go to flat project-wide paths (no `<subsystem>/` subdirectories, no subsystem registry, no `c4/`).

The authoritative path map lives in [`.asd/rules/artifact-layout.md`](.asd/rules/artifact-layout.md).

---

## External tools (optional)

ASD works without any of these, but they unlock specific features.

### LikeC4 CLI

Renders interactive C4 architecture diagrams from text-DSL sources. Required when `project.diagram_tool: likec4`.

```bash
npm install -g @likec4/cli
likec4 --version
```

If absent, choose `diagram_tool: mermaid` instead — ASD writes the Mermaid C4 diagram inline in `docs/architecture/subsystems.md`, with no build step — or `none` for no diagram.

The LikeC4 `dist/` output is not committed (build output, gitignored). In likec4 mode `/asd-init` seeds a `c4-build` command in `.asd/project/commands.yaml`; run it to render the persistent C4 model into a viewable artifact on demand.

### `@google/design.md`

Lints and exports the DESIGN.md design-system source to Tailwind / W3C DTCG tokens.

```bash
# Linux/macOS
npx @google/design.md spec

# Windows (use the alias — npx fails on .md file association)
npm install -g @google/design.md
designmd --version
```

### Codex CLI / Claude CLI

The wrapped model defaults to Sol/high under Claude Code and Sonnet/xhigh under Codex. With `review.codex_profile` set under Codex, the wrapped model and effort come from that local profile. ASD passes `-c features.apps=false` to disable connected apps for this subprocess. The primary session and its agents keep their provider. Set `system.tools.codex_command` or `system.tools.claude_command` if the selected CLI is outside `PATH`. [External Review routing](.asd/rules/external-review.md)

#### Use ChatGPT for Codex and RouterAI for External Review

Keep the primary Codex session signed in with ChatGPT. Use Codex CLI 0.134.0 or later for named profiles. Create `routerai-review.config.toml` in your local `CODEX_HOME` (`~/.codex` by default). Put the model, provider and effort assignments before the first table.

```toml
model_provider = "routerai"
model = "~anthropic/claude-opus-latest"
model_reasoning_effort = "medium"

[model_providers.routerai]
name = "RouterAI"
base_url = "https://routerai.ru/api/v1"
wire_api = "responses"
supports_websockets = false
env_key = "ROUTERAI_API_KEY"
```

Supply `ROUTERAI_API_KEY` in the local environment inherited by Codex. If you need authenticated model-catalog discovery, use the documented command-backed authentication with a local credential helper. Keep the profile and credentials outside the repository. [Codex profile and provider configuration](https://learn.chatgpt.com/docs/config-file/config-advanced), [RouterAI Codex setup](https://routerai.ru/pages/vibe-coding-codex)

In `/asd-init` (`$asd-init` in Codex), set `review.external_review: enabled` and `review.codex_profile: routerai-review`. The read-only, ephemeral Codex subprocess uses `--profile routerai-review`, `--model=~anthropic/claude-opus-latest` and `-c 'model_provider="routerai"'` with the profile's effort and approvals disabled. RouterAI receives the external review input.

To verify configuration, run `node .asd/runtime.js external-preflight --input <file>` with JSON containing `host: "codex"`, `codexProfile: "routerai-review"`, and your `codexCommand` override if set. Expect `local-ready`, `route.model_provider: "routerai"` and `route.model: "~anthropic/claude-opus-latest"`. A read-only synthetic review with `route.args` verifies credentials and model access and can use RouterAI credits. An explicit account hold ends the attempt and records the unreviewed files. [RouterAI model alias](https://routerai.ru/models/~anthropic/claude-opus-latest)

---

## Customization

### Custom rules

`/asd-init` creates three scoped rule files in `.asd/project/`. Agents read only what matches their phase, keeping irrelevant rules out of context:

- `custom-common-rules.md` — universal (domain glossary, naming, compliance). Read by every agent in every phase; pointed to from `AGENTS.md` as a "read this file" instruction, not an `@`-import (Codex has no import mechanism — plain hierarchical concatenation up to `project_doc_max_bytes`, per its own AGENTS.md docs). Both providers read `AGENTS.md` directly; `CLAUDE.md` is Claude-only and still uses `@AGENTS.md` (Claude Code's own import syntax, meaningless to Codex).
- `custom-design-rules.md` — design / design-review only (PRD format, ADR sections, UX constraints). Read by the orchestrator in the design phases, design-review reviewers, and external review (design).
- `custom-coding-rules.md` — impl / impl-test / impl-review only (forbidden libraries, perf budgets, security policy, testing constraints). Read by dev/test agents, impl-review reviewers, and external review (impl).

Reviewers active in both phases (`quality`, `efficiency`, `external-review`) load the phase-scoped file matching the dispatching phase.

### Hooks

The canonical SessionStart hook (`.asd/hooks/session-start.js`) prints a one-block summary of your active sprint into context on every session resume. It's generated per provider — `.claude/hooks/session-start.js` (wired via `.claude/settings.json`) and `.codex/hooks/session-start.js` (wired via `.codex/hooks.json`) — invoked with `--provider claude|codex`. Fails silently if Node is unavailable.

### Settings.json / hooks.json

`.claude/settings.json` pre-allows common git / gh / likec4 / designmd / codex commands so Claude Code does not prompt you for permission each time; edit its `permissions.allow` array to extend. Since several agents carry `WebFetch`/`WebSearch` (Dev, Tester, Quality, the combined reviewer, Advisor — see "Agents" above), also pre-allow those tools there if you don't want a permission prompt on first use. `.codex/hooks.json` registers the same hook for Codex. Both files are JSON-merge targets — ASD owns only its own hook entry in each, never the rest of the file.

---

## FAQ

**Can I run multiple sprints in parallel?**
No. ASD enforces one active sprint at a time. The sprint stays at its active path while its PR is open. Once the PR is merged the sprint is complete and no longer blocks: the next `/asd-sprint` starts a new sprint, and that sprint's scope archives the merged one as its first commit, with no approval step. This keeps state recovery simple.

**What if a reviewer keeps blocking the same finding?**
The iteration severity floor uses cumulative budgets, computed per phase-local counter (in impl-review, per review wave): by default iter 1 considers all severities, iter 2 considers medium+, iter 3-4 considers high+, iter 5-14 considers only critical, iter 15+ escalates to you. Tune the limits in `config.yaml`.

**What if I disagree with a reviewer's FAIL verdict?**
FAIL findings block progression. Fixes within scope may proceed under the active policy; waiving findings or quality protections remains a hard user decision, recorded in `decisions-log.md`.

**Can I skip the audit phase on greenfield projects?**
`documents.audit: auto` skips only verifiably mechanical scope without behavior, contract, migration or gate impact. Unknown or risky scope runs audit. `always` and `off` force the choice. `/asd-update` migrates legacy `enabled` and `disabled` values to `always` and `off`. Scope freezes the effective boolean and reevaluates it on an accepted scope expansion.

**Does ASD work without subsystem decomposition?**
Yes. Set `project.subsystem_decomposition: disabled` during `/asd-init`. Persistent docs become flat project-wide files. No subsystem registry is maintained.

**Can I skip PRD/UX-spec/design system/ADR/C4/cleanup for a lean sprint?**
Yes. PRD, UX-spec, design system and ADR are independently toggleable under `documents.*` in `config.yaml`. The diagram is off with `project.diagram_tool: none` or decomposition disabled. Scope freezes these settings and the effective mockup format in `state.json`. Before an optional document has a draft, ask to skip it at the scope gate or audit exit. A hard gate flips its frozen value for that sprint. `documents.audit` resolving to off makes audit a no-op and records one skip line. Standard collapses `design`, `design-review` and `design-promote` in one write at the audit exit when all five design documents are off and the effective mockup format is `none`, advancing to `plan`. `plan`, `impl`, `impl-test`, `impl-review`, `retro` and `pr` always run. `cleanup: disabled` skips cleanup. When PRD is disabled, `sprint.md` supplies the `AC-N` criteria. Lite runs `design-promote` after `impl-review`, using the accepted implementation for enabled docs and promoting existing in-scope mockups. See `.asd/rules/sprint-lifecycle.md` "Optional documents", "No-op phase rule" and "Workflows".

**Do my retro findings about ASD reach the framework?**
Yes. A consumer project's retro publishes each open `asd` row as an `[asd-retro]` issue on the ASD repo, in English, containing only the guardrail, cause or saving, the framework path, provider and ASD version; `gh` unavailable skips it, `upstream_issues: disabled` turns it off. ASD's own sprints triage those issues at scope, put the open ones to you for include/reject/defer, and close the included ones once the release is published.

**Are my project's own GitHub issues considered?**
Yes. Scope lists the project's open issues (needs an authenticated `gh` and a GitHub `origin`, else skipped) and puts each to you for include/reject/defer; an included one ends its `AC-N` with `(issue #N)` and the PR carries `Closes #N`. Nothing is closed or written to GitHub before one triage-authorisation request.

**Can ASD develop itself?**
Yes — set `self_hosting: enabled` in `config.yaml` (this repo ships with it enabled, `documents.audit` only). `/asd-sprint` then edits ASD's own canonical sources per the exhaustive write allowlist in `.asd/rules/sprint-lifecycle.md` "Self-hosting" — generated `.claude/`/`.codex/`/`.agents/skills/` stay off-limits, resynced by the orchestrator (never a dev) via `node .asd/sync.js --apply <generated-view-path...>` (generated view paths only, per `.asd/rules/providers.md` "Canonical path -> per-provider path") once per wave or fix round. Root `AGENTS.md`'s managed-block/hand-edited-tail split: `.asd/rules/providers.md` "Canonical path -> per-provider path" (ownership home). `/asd-update` refuses to run here (it pulls framework files INTO a consumer; a self-hosting repo IS the framework). Every sprint's impl gate here also runs `checks.agnix` (agnix 0.61.0, strict) over the generated views; `.agnix.toml` disables CC-SK-007 with its reason.

**What if my project already has an AGENTS.md or CLAUDE.md?**
Either works. `/asd-init` adds ASD's rules as a managed block (`<!-- asd:begin -->...<!-- asd:end -->`) inside your existing `AGENTS.md`/`CLAUDE.md`, leaving the rest of your file untouched; if either file doesn't exist yet, it's created from `.asd/templates/t_AGENTS.md`/`t_CLAUDE.md`. Either way, do not reuse the `AGENTS.md`/`CLAUDE.md` from the ASD repo itself — those document how to develop the framework and are meaningless in a consumer project.

**What tests does ASD add, and how does it keep the suite small?**
`impl-test` adds a test only with a gap proof: a seeded defect its unit's existing tests miss, or a search finding no test of the unit; otherwise the decision is `none`. A new case for a contract an existing test owns extends that test. A fixed behaviour defect keeps the regression duty only when running code reproduces it, proven fail-first; a prose or rule fix adds a test only for a token a machine parses. A one-time sweep test is named `temporary(<NNN>)` and the next sprint's `impl-test` removes it. `test-delta` flags a sprint adding more test lines than other code and asks for an `Allowance`. Escape literal pipes in test-plan table cells, including inside code spans. A migration adding a required column backfills live and rotated plans or explicitly exempts earlier rows. A sprint can instead ask for a suite revision: the tester dedupes, speeds up and splits the suite area by area, each surviving test proven against a seeded defect.

**Where do TODO stubs live?**
Project-globally in `.asd/project/stubs.md`; it holds only open stubs, and a stub is deleted on resolution. The registry persists across sprint archival. The PR phase blocks if any stub introduced by the current sprint remains unresolved without an `(accepted-debt)` Reason prefix.

---

## License

[MIT](LICENSE)

---

## Acknowledgments

ASD draws on practices and patterns from:

- [LordKuper/agentic-game-studio](https://github.com/LordKuper/agentic-game-studio) — sprint structure, reviewer roster, severity floor concept, brainstorm entry variants
- [Google Labs DESIGN.md](https://github.com/google-labs-code/design.md) — design-system source format
- [LikeC4](https://likec4.dev) — text-DSL architecture diagrams
- [Agent Skills specification](https://agentskills.io/specification) — SKILL.md format
- [Anthropic skills best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) — description writing, progressive disclosure
- [DenisSergeevitch/agents-best-practices](https://github.com/DenisSergeevitch/agents-best-practices) — operating contracts, narrow tool whitelists, draft-vs-commit split
