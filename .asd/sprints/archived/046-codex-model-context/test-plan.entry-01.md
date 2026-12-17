# Test plan — sprint 046, entry 1

## Risk → check decisions

| Change | Material risk | Chosen check | Decision | Reason |
|---|---|---|---|---|
| AC-1: mechanical model | Generated Codex agent selects the wrong model or effort. | Render contract and existing model-tier mirrors. | add | Assert `gpt-6.1-terra` and `high` in the generated TOML; existing assertions compare the rest of the roster, tiers and provider mirrors. |
| AC-2: role and review instructions | A grant, required check, parser literal or caller-supplied severity floor disappears during shortening. | Existing agent, workflow, template and CLI contracts, plus floor binding assertion. | add | The process-level templates already check scope data and the runtime checks severity filtering; the caller-to-prompt floor binding needed its own assertion. |
| AC-3: actual context size | Short canonical text still produces a large bundle or an unresolved include. | Compare rendered and role-bundle UTF-8 bytes; run context resolution and generated-view checks. | keep | Measures the dispatched inputs, with Dev implementation 73,969→40,295 bytes, Tester implementation-test 65,609→43,658 and Combined implementation review 74,003→47,098. |
| AC-4: generated views and retained framework contracts | Stale generated files or workflow/return contract regressions reach a provider. | Full suite, generated-view drift, role context checks and strict agnix. | keep | Both provider views and the normal runtime/CLI entry points are already exercised. |
| AC-5: Codex quota behavior | An unintended substitute model remains routable or retiring its files alters Claude retry and external review handling. | Exact generated roster for each provider, existing failure/retry contracts and leftover-term sweep. | add | The prior roster assertion required the now-retired Codex variants. The new expectation rejects extras and continues checking primary and task tiers for both providers. |
| AC-6: instruction inventory | A source or an individual obligation is missed outside the central rules. | Compare the audited canonical paths and decisions to the implemented diff. | none | Editorial disposition and owner-authorization evidence belongs in [audit.md](audit.md). Existing template, workflow and source-manifest contracts protect the machine consumers. |
| AC-7: provider rules | Shortening removes a provider distinction, selector, grant or heading referenced by a reader. | Contract suite, role resolution and prose-only byte comparison. | keep | Providers prose fell from 26,710 to 16,857 LF-normalized UTF-8 bytes with the machine-readable grant block excluded. Existing checks cover required selectors and references. |
| AC-8: long-running commands | A timeout loses the final output or exit status. | Canonical provider requirement and persistent-session probe. | keep | The same fastsh session returned `probe-start` before the wait and both `probe-end` and exit 7 after reattachment. The recorded full run also retained both streams and status. |
| AC-9: suite cost | A timing improvement comes from weaker coverage or a mismatched baseline. | Interleaved name-filtered pairs, matched unfiltered pair, and an independent unfiltered pass after the fixture change. | keep | Compare the same checks and outcomes, measure setup separately, and preserve the CLI inputs and assertions. |

## Removed tests

| Test | Reason | In change scope |
|---|---|---|

No whole tests removed. The sync roster case exercises the current roster contract in place of its retired Codex quota expectation.

The leftover-term sweep checked removed diff lines and retired Codex quota identifiers across repository text, including retired agent-memory directories. Historical sprint records still describe the former behavior. Current source matches were retained rules or shared implementation lines, with no retired quota identifiers or memory hits.

## Added tests

| Test | Gap proof | Regression proof |
|---|---|---|
| `tests/sync-render.test.js`: generated Codex mechanical model and effort (extended render contract, AC-1) | Prior tier checks compared provider metadata with the roster documentation. They lacked the exact mechanical model and effort assertion against the rendered TOML. | At isolated baseline `003a26b0`, `node tests/run.js sync-render --filter "model family and effort each agent renders"` matched 1/56 and exited 1 on “sprint-022 AC-8/AC-9, sprint-023 AC-7: the model family and effort each agent renders - both providers, the variants - is the tier README states, the README variant sentence names the same families and efforts, and README names no family no agent renders” (mechanical model assertion). Baseline log: `.asd/tmp/046-task2-red-terra.runner.log`. At `821da81b`, Task 2 impacted suite passed 145/145. |
| `tests/sync-cli.test.js`: sync registers exactly the canonical roles and task variants (extended CLI contract, AC-5) | The prior sync CLI case treated Codex quota variants as expected. The revised contract guards the exact roster. | At isolated baseline `003a26b0`, `node tests/run.js sync-cli --filter "reports every item current"` matched 1/10 and exited 1 on “`node .asd/sync.js --check` reports every item current (no drift), including AGENTS.md” (exact roster assertion). Baseline log: `.asd/tmp/046-task2-red-roster.runner.log`. At `821da81b`, Task 2 impacted suite passed 145/145. |
| `tests/contract-templates.test.js`: both external-review prompts receive the caller-computed severity floor (template contract, AC-2) | Existing tests covered the manifest slot and runtime severity filtering. The added test covers the floor slot in each prompt and the wrapper's declared `payload.floor` input. | `node tests/run.js contract-templates --filter "caller-computed severity floor"`: runs: 3 (two isolated mutations and one reworded control). Each matched 1/15. Removing the design slot and substituting `payload.iteration` for `payload.floor` in the required Inputs list each exited 1 on “sprint-046 AC-2: both external-review prompts receive the caller-computed severity floor.” Splitting and rewording the binding over two lines exited 0 (1/1). A separate unchanged baseline also passed (1/1, exit 0). Direct inspection of the wrapper's Rules confirmed it substitutes `payload.floor` into `{{SEVERITY_FLOOR}}` before invocation. Logs: `.asd/tmp/046-codex-model-context-review-floor-*.runner.log`. |
