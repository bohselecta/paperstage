# Claude Code Execution Guide

This repository is tuned for Claude Code.

## Why this structure

Anthropic documents `CLAUDE.md` as the project-level file Claude Code reads at the start of every session. Anthropic also documents that Claude should use `CLAUDE.md` rather than `AGENTS.md`, and specifically recommends importing `AGENTS.md` from `CLAUDE.md` when a repository already has AGENTS instructions. Anthropic further recommends concise, specific instructions in `CLAUDE.md`, ideally under 200 lines, and using additional project files for deeper detail. citeturn762000view0

This pack follows that guidance:
- `CLAUDE.md` is concise and operational
- `AGENTS.md` carries shared cross-agent rules
- detailed product/design/system docs live in `docs/`
- machine-readable artifacts live in `docs/machine/`

## How Claude should work in this repo

Anthropic's common-workflows docs recommend using Plan Mode for safe code analysis and for planning complex refactors before editing. The docs also describe Claude Code's subagents for specialized tasks. Use that operating style here: analyze first, then implement in bounded phases. citeturn762000view2turn762000view1

### Required operating loop

1. Read `CLAUDE.md`
2. Read the listed spec files in order
3. Enter plan mode
4. Produce a bounded phase plan
5. Implement only the current phase
6. Run verification
7. Update `docs/IMPLEMENTATION_LOG_CURRENT.md`
8. Continue until acceptance criteria are satisfied

## Project-specific build priorities

1. Lock the landing page first. Do not genericize it.
2. Build the data model and auth/import foundations early.
3. Keep Library, Portal, Writing Lab, Release Desk, and Feed in the product hierarchy defined by the spec.
4. Treat provenance as a real system.
5. Keep the feed selective and secondary.

## Suggested Claude Code prompt style

Use direct, literal prompts:
- "Read CLAUDE.md and plan Phase 1"
- "Implement Phase 1 only, then run verification"
- "Update the implementation log and continue to Phase 2"

## Optional Claude Code helpers

Anthropic documents project commands under `.claude/commands/` and skills under `.claude/skills/.../SKILL.md`. This pack includes both so the repo is easy to start from either path. citeturn762000view1
