# AGENTS.md

This repository is operated with AI pair-programming in mind.
Treat these instructions as mandatory.

## Mission

Build a production-minded SaaS for creators who use Suno and adjacent platforms.
The product must be distinctive, presentable, useful on day one, and honest about platform constraints.

## Product hierarchy

1. Utility first
2. Expression second
3. Social third

This means:
- The first session must create value before any community effect is expected.
- The phone-verified Import Pass is the main acquisition hook.
- The Portal is the main emotional payoff.
- The Feed is a consequence, not the first thing to optimize.

## Operating rules

- Never claim a feature is done unless the acceptance criteria pass.
- Never leave a dead button.
- Never ship fake charts, fake counts, fake jobs, fake integrations, or fake admin tools.
- Never widen scope just because the model can imagine it.
- Never replace a constrained system with a complicated one unless the constraint is clearly failing.
- Always preserve mobile correctness.
- Always preserve type safety.
- Always preserve a11y basics.
- Always log assumptions that depend on third-party approvals or credentials.
- Always prefer product clarity over technically clever abstractions.

## Build ritual

For every phase:

1. Restate the goal in plain English.
2. Name the files you expect to touch.
3. Implement only the phase scope.
4. Run local verification.
5. Record what works, what remains, and what is blocked.
6. Only then move on.

## UX rules

- No overwhelming option walls.
- Progressive disclosure everywhere.
- Strong default states.
- One obvious next action on every important screen.
- The product should feel fun, but never sloppy.
- Humor belongs in tasteful copy, not in broken information hierarchy.

## Theming rules

- The page must feel personal but always presentable.
- Constrain customization with safe rails.
- Maintain readable contrast and visual consistency.
- No arbitrary HTML, no CSS injection, no layout breakage by user content.

## AI rules

- Fast AI tasks must feel instant.
- Heavy AI tasks must be queued and stateful.
- User-visible AI results must be editable.
- Corpus-aware features must be grounded in user material, not generic stereotype generation.
- All AI-generated metadata must be traceable to a source or clearly marked as a suggestion.
- Cache aggressively where it saves real cost.

## Integration rules

- Respect official platform capabilities and approval gates.
- Do not build features that assume unofficial APIs as the core path.
- Build honest adapters and graceful degradation.
- Keep manual link import strong enough that the product still works when connectors are unavailable.

## Quality bar

The final product must be credible to a top creator on first use:
- sign up
- verify
- import
- see an organized library
- receive a polished portal
- write and refine Suno-ready material
- publish
- share
- understand what happened

## Required docs to read before coding

- README.md
- docs/PRODUCT_SPEC.md
- docs/BACKWARD_BUILD.md
- docs/PHASE_PLAN.md
- docs/ACCEPTANCE_CRITERIA.md
- docs/AI_ORCHESTRATION.md
- docs/AUTH_RLS_SECURITY.md
- docs/IMPORT_CONNECTORS.md
- docs/DESIGN_LANGUAGE.md
- docs/COPY_AND_TONE.md

## Banned completion language

Do not say:
- "production-ready" unless acceptance bars and verification support it
- "fully complete" while placeholders remain
- "works" without describing how it was verified

## Definition of done

A phase is done only when:
- its functional acceptance checks pass
- UI is coherent on desktop and mobile
- error states are implemented
- loading states are implemented
- obvious empty states are implemented
- verification output is clean enough to trust
