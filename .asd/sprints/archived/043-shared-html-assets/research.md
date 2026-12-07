---
responsibility:
  owns: staged-design research for sprint scope (functional requirements, best-practice findings with sources, conceptual approaches and the chosen one)
  excludes: acceptance criteria, technical design, plan, code
  delegates_to: sprint.md (AC-N), design/ docs or plan.md (technical detail), decisions-log.md (decisions)
---

# Research

## Requirements
- Raw scope: Allow HTML artifacts to connect shared external resources, including design tokens; identify other useful shared resources to reduce artifact size.
- Problem: Every artifact repeats the shell's CSS; the single-file mandate prevents reuse.
- Actors: ASD authors and readers of generated documentation, including consumer projects.
- Functional requirements: Sprint-wide artifacts use a sprint-local snapshot of design tokens and common styles in the mockups folder. Persistent HTML artifacts share exactly one project-wide set of tokens and styles. Deterministic checks enforce shared stylesheet use and token definitions. Identify other appropriate shared content and retain usable documents.
- Constraints: Existing HTML documents remain functional and migrate progressively when next changed, as the user selected. Project compatibility policy is migration.
- Success criteria: Smaller individual artifacts with shared styling and working resource references.

## Findings
- The existing shell repeats approximately 12 KB of CSS per artifact. Stylesheet links resolve relative to the document; sprint-local assets move with the archived sprint. Promoted documents must instead link to the live project assets. Sources: .asd/templates/t_html-shell.html; https://html.spec.whatwg.org/multipage/links.html#link-type-stylesheet; .asd/rules/design-system.md.
- DESIGN.md is the source of product design tokens; the existing generator writes token variables into the design-system preview. Shared document theme defaults must also work when DESIGN.md is absent. Sources: .asd/rules/design-system.md; .asd/runtime.js design-tokens.
- Deterministic source checks can enforce resource links, inline-style prohibition and token definitions, including fallback references; a parser must handle its declared HTML/CSS grammar. Static checks cannot prove every computed cascade or dynamic state. Sources: https://www.w3.org/TR/css-syntax-3/; https://www.w3.org/TR/css-variables-1/; https://www.w3.org/TR/css-cascade-5/#at-import.
- Existing inline documents require progressive migration. Shared-file changes must revalidate migrated consumers. Provider-owned canvas sources and Figma require an explicit compatibility boundary. Source: .asd/rules/design-system.md.

## Approaches
- **Constrained static validation**: enforce a precisely defined supported HTML/CSS contract and diagnose forbidden styles, wrong links and missing tokens; browser verification complements it for rendering. Pros: deterministic and compatible with zero-dependency workflows. Cons: supported syntax must be explicit.
- **Full parsers**: use standards-aware HTML and CSS parsers. Pros: broader grammar. Cons: additional dependency and distribution cost.
- **Browser-only verification**: inspect computed styles for representative states. Pros: tests rendering. Cons: does not prove source provenance or cover unexercised references; unsuitable alone.
- Recommended: constrained static validation, with representative rendering checks; compare parser options during planning against the required syntax.
- Chosen: sprint-local snapshot plus one live project asset set, with deterministic checks; explicitly specified by the user on 2026-11-30. Validation implementation is to be selected in planning.

