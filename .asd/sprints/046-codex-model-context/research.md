---
responsibility:
  owns: scope requirements, source-backed findings, approaches and the chosen approach
  excludes: acceptance criteria, technical design, plan, code
  delegates_to: sprint.md (acceptance), plan.md (technical detail), decisions-log.md (decisions)
---

# Research

## Requirements

- Assign the Codex `asd-dev-mechanical` variant to the Terra family. Assume its reasoning effort stays `high` unless current model support requires a different value.
- Remove Codex model-switching retries after quota rejections, per the user's shared-limit correction. Preserve the existing failure path and independent external review subprocess handling.
- Reduce prescribed solution steps and excess prose in documents actually supplied to Sol/Astra roles and their counterparts on Claude Code. Preserve each task's objective, mandatory constraints and input/output contracts. Agents choose their implementation approach.
- Identify every current source of rules across `.asd/`, including `rules/`, `agents/`, `workflows/`, `skills/`, instruction-bearing templates and project rules, and normative text embedded elsewhere. Include rules outside role bundles. Record a keep/shorten/remove decision and brief rationale by substantive block. Separate mandatory requirements and discretionary method guidance in mixed blocks. Review project-owner rules under their existing write authority.
- Substantially shorten the human-readable text in `.asd/rules/providers.md`, including sections outside the role bundles. Keep provider-specific differences and cite the owning rules for shared contracts.
- Use the current dispatch and generated configuration to identify affected roles. Include shared material where it contributes to those roles' context. Respect any contract relied on by another reader of that material.
- Verify model resolution, Codex quota failure handling, audit coverage across `.asd/`, context and provider-document size before and after the change, and preservation of the required sections and formats. Measure shortening as evidence, without imposing a fixed percentage on decisions about substantive content.

## Findings

- Codex documents `gpt-6.1-terra` on CLI 0.159.0 or later. The installed CLI 0.172.0 succeeded in an ephemeral read-only request configured for that model and `high`. The old `gpt-5.6-terra` is being retired. [Codex model guide](https://learn.chatgpt.com/docs/models#choose-a-model) · [Retirement guidance](https://learn.chatgpt.com/docs/models#gpt-56-sol-and-terra-retirement) · [GPT-6.1 Terra effort settings](https://developers.openai.com/api/docs/models/gpt-6.1-terra)
- The dispatch table in `.asd/rules/providers.md` selects sections by role and phase. Variants reuse the base role. The measured initial bundles for Dev in implementation and Combined in implementation review are 73,969 and 74,003 bytes. Researcher's scope bundle is 3,370 bytes. Generated role definitions and wrapped reviewer prompts also contribute to dispatched context.
- `.asd/sync.js` generates Codex `-quota` definitions from `CODEX_QUOTA_MODELS`; `.asd/rules/agent-protocol.md` owns the retry and failure paths. The external review subprocess records failures and retry-after separately under `.asd/rules/external-review.md`.
- `.asd/rules/providers.md` measures 54,579 raw bytes at scope entry, about half in the machine-readable context grant block. Compare LF-normalized human-readable bytes separately, so shrinking the grant block does not substitute for editing the prose.
- Both providers recommend direct prompts for reasoning models. Preserve objectives, permissions, hard gates, pass/fail conditions and exact payload/return contracts. Drop discretionary method instructions. [OpenAI reasoning guidance](https://developers.openai.com/api/docs/guides/reasoning-best-practices#how-to-prompt-reasoning-models-effectively) · [Claude prompting guidance](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)

## Approaches

- **Shorten canonical instructions and narrow existing context grants**: Keep each role's contract and use the existing role and phase references to supply only applicable sections. Reduces text and scope together. Requires checking all readers of shared sections.
- **Shorten canonical instructions and keep current context grants**: Preserve context selection and shorten the text it carries. Lower routing risk. Whole sections can still arrive for responsibilities the receiving role does not own.
- Recommended: shorten canonical instructions and narrow existing context grants. Verify both generated host views and compare role/phase context sizes before and after.
- Chosen: shorten canonical instructions and narrow existing context grants — user selected option 1.
