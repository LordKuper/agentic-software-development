---
responsibility:
  owns: sprint requirements, research findings and solution approaches
  excludes: acceptance criteria, technical design, plan, code
  delegates_to: sprint.md, plan.md, decisions-log.md
---

# Research

## Requirements

- Raw scope: Analyze https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb and implement rules relevant to ASD. Investigate reports that composite design tokens do not work in HTML artifacts.
- Problem: Distinguish useful UI guidance from existing rules and investigate reported token failures.
- Actors: ASD users and agents authoring or reviewing UI and HTML artifacts.
- Functional requirements: Research applicability before choosing rules; reproduce and address the token failure with appropriate validation.
- Constraints: Preserve existing design-system authority and project compatibility policy; avoid unconditional aesthetic bans.
- Success criteria: Relevant rules are actionable; the reported token behavior is verified and addressed.

## Findings

- The article recommends purposeful visual choices, accurate status indicators and direct user-oriented copy. ASD already addresses readability and hierarchy; these specific checks can strengthen existing UX principles and reviewer guidance without universal aesthetic bans. Sources: https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb; .asd/rules/ux-principles.md; .asd/agents/asd-reviewer-quality.md; https://design-system.service.gov.uk/components/tag/.
- Issue #156 describes a component referencing a composite typography map: the current projection emits scalar child variables but points the alias at a nonexistent parent variable. This follows from designLeaves and designCssValue; a consumer reports an actual prepare failure. Source: https://github.com/LordKuper/agentic-software-development/issues/156; .asd/runtime.js; .asd/skills/asd-design-system/html-assets.js.
- The DESIGN.md specification permits component references to typography tokens while distinguishing organizational groups. Expanding the constituent properties preserves more information than relying on CSS font shorthand, which does not include letter-spacing and resets other font settings. Sources: https://github.com/google-labs-code/design.md/blob/main/docs/spec.md#design-tokens; https://www.w3.org/TR/css-fonts-4/#font-prop.
- Interpolating references inside a longer scalar is a separate behavior; issue #156 does not establish that it is needed.

## Approaches

- **A — targeted composite typography support**: Project the properties of a referenced typography token as component aliases, retain validation, and add focused UX guidance and reviewer checks. Pros: addresses the reported valid input while preserving individual properties; cons: adds bounded reference-resolution behavior and tests.
- **B — scalar-only workaround**: Require artifact authors to reference typography fields individually and add the UX guidance. Pros: smaller change; cons: valid composite references still fail and issue #156 remains unresolved.
- **C — generalized composite system**: Resolve arbitrary grouped tokens and generate broader component styles along with the UX guidance. Pros: broader expressiveness; cons: increases behavior and maintenance without demonstrated need.
- Recommended: A — directly addresses the reported failure with a bounded contract and preserves existing validation.
- Chosen: A — user selected targeted composite typography support and focused UX guidance.
