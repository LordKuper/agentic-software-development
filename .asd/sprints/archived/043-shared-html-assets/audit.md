---
responsibility:
  owns: brownfield findings for sprint scope (existing docs, code, gaps incl. dependencies/migration, risks)
  excludes: requirements, decisions, plan, code
  delegates_to: prd.html (requirements), adr.html (decisions), plan.md (tasks)
---

# Audit

## Scope reference
[sprint.md](./sprint.md)

## Touched areas
- `.asd/rules/`, `.asd/workflows/`, `.asd/skills/`, `.asd/templates/`: HTML shell, shared resources, authoring, promotion, archival, and state seeding.
- `.asd/runtime.js`, `tests/`, `README.md`, release metadata and generated views: token generation, deterministic checks, state validation, suite revision and distribution.

## Existing docs found
- [Artifact layout](../../rules/artifact-layout.md): mandates inline single-file shell, with conditional Mermaid CDN and generated inline preview variables; AC-1–AC-5 intentionally replace that contract.
- [Design system](../../rules/design-system.md): DESIGN.md owns product tokens; mockups use approved tokens, are promoted independently, and the current self-hosting carve-out and generator refer to inline styles.
- [Sprint lifecycle](../../rules/sprint-lifecycle.md): promotion and archival move artifacts; review verdict persistence uses `record-verdicts`; suite revision requires seeded-defect evidence.
- [Code style](../../rules/code-style.md): new runtime checks need a seeded violation that fails.
- [README](../../../README.md): describes suite revision and the runtime commands; update affected public mirrors.
- `docs/architecture/tech-reference/node-24.15.md` is the relevant existing runtime reference. The other existing `docs/architecture/tech-reference/` files cover Git, gh, provider CLIs, RouterAI, Figma and agnix; no other persistent project documentation bears on these changes.

## Existing implementation found
- `.asd/templates/t_html-shell.html` repeats the shell CSS. `.asd/templates/t_design-system.html` includes a generated variables block and inline preview styles.
- `.asd/runtime.js` `design-tokens` generates marked inline variables and token rows; `record-verdicts` writes review verdicts to the state. `tests/runtime-tools.test.js` covers current token regeneration; `tests/runtime-review.test.js` covers verdict recording using the shipped state template.
- `tests/run.js` runs zero-dependency test areas serially and reports slowest cases; `tests/update.test.js` contains executable update-state coverage and migration-related cases.

## Gaps
- No shared asset lifecycle or deterministic provenance and undefined-token validation exists for authored HTML. Existing design-token generation and shell tests assume inline styles.
- `record-verdicts` tests exercise a template, not every newly seeded sprint state before advancement; sprint 041 F-3 documents the compact formatting failure.
- No current before/after suite-revision measurement or proof that the reduced suite retains executable update coverage is recorded.
- Existing HTML remains readable inline; migration must preserve old files until changed and rebind promoted files to live assets. Archived sprint snapshots must not depend on mutable project assets.
- Static syntax checks require a defined HTML/CSS grammar and cannot alone prove runtime cascade, theme appearance or remote provider output. Provider-owned source formats need a defined boundary.

## Risks
- Shared asset changes can affect all persistent documents: validate linked consumers and preserve compatible references.
- Snapshot creation when mockups are disabled, token deltas, promotion and archive path changes can break artifacts: cover each lifecycle case.
- Suite reduction can weaken migration coverage or fail to produce real savings: benchmark and use seeded-defect evidence for survivors.
