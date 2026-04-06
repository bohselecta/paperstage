@AGENTS.md

# Claude Code

Paper Stage is a premium consumer SaaS for creators. Treat this repository like an expensive design + architecture brief, not a loose prototype.

## First-turn behavior

Before editing any code:
1. Read the files listed in **Required reading order** below.
2. Enter plan mode and produce a phase plan grounded in the existing spec.
3. Name the exact files you expect to touch in Phase 1.
4. Then begin implementation.

Do not ask broad open-ended questions if the answer is already in the repo. Use the spec pack as source of truth.

## Required reading order

1. `README.md`
2. `docs/FINAL_BUILD_BRIEF.md`
3. `docs/FEATURES_SPEC_SHEET.md`
4. `docs/LANDING_PAGE_LOCK.md`
5. `docs/TYPOGRAPHY_AND_SPACING_LOCK.md`
6. `docs/COPY_AND_TONE.md`
7. `docs/PRODUCT_SPEC.md`
8. `docs/DATA_MODEL.md`
9. `docs/ARCHITECTURE.md`
10. `docs/PHASE_PLAN.md`
11. `docs/ACCEPTANCE_CRITERIA.md`
12. `docs/CLAUDE_CODE_EXECUTION.md`
13. `docs/machine/*.csv`

## Non-negotiables

- Utility first, expression second, social third.
- Preserve the locked brand, typography, spacing, homepage copy, and landing-page layout.
- Do not genericize the marketing site, portal, or Writing Lab.
- Do not invent extra features that dilute the product shape.
- Do not leave dead buttons, fake analytics, fake jobs, fake counts, or fake integrations.
- Build honest degradation paths where connectors or credentials are unavailable.
- Keep mobile layouts correct at every phase.
- Keep user-visible AI results editable.
- Keep provenance and rights as real product systems, not hidden notes.

## Build ritual

For every phase:
1. Restate the phase goal.
2. Implement only that scope.
3. Run the relevant verification commands.
4. Update `docs/IMPLEMENTATION_LOG_CURRENT.md`.
5. Note what works, what remains, and what is blocked.
6. Only then continue.

## Verification posture

Run tests, typechecks, lint, and any local smoke checks that exist for the phase you changed. Never claim a phase is complete without describing what was verified.

## When uncertain

Prefer the most literal interpretation of the locked spec and design system. Choose clarity over cleverness.
