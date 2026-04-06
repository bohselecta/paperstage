# Paper Stage — Claude Code Spec Pack v1.0

Paper Stage is a creator workspace and public home that imports a creator's world, helps shape the next release, and gives the work a beautiful place to live.

This archive is the Claude Code version of the build pack. It is tuned for Claude Code's project memory model via `CLAUDE.md`, and is meant to be dropped into a repository, opened in Claude Code, and executed phase by phase until the acceptance criteria pass.

## Start here

Claude Code reads `CLAUDE.md` automatically at session start, which Anthropic documents as the project-level instruction file for build commands, workflows, architecture, and standards. Anthropic also recommends creating a `CLAUDE.md` that imports `AGENTS.md` when a repository already uses `AGENTS.md`. The pack follows that pattern. citeturn762000view0

Human-facing quick start:
1. Unzip this archive at the repo root.
2. Open the repo in Claude Code.
3. Paste the prompt in `PROMPT_FOR_CLAUDE_CODE.txt`.
4. Let Claude read `CLAUDE.md`, plan the build, and work phase by phase.

## What is different from the Cursor pack

- root `CLAUDE.md` for automatic project memory
- `.claude/commands/build-paper-stage.md` for an easy slash-style start prompt
- `.claude/skills/paper-stage-build/SKILL.md` with the same mission in skill form
- `docs/CLAUDE_CODE_EXECUTION.md` tuned for Claude Code planning, subagents, and verification
- Cursor-specific config files removed to reduce confusion

## Locked product sentence

**Paper Stage is a creator workspace and public home that imports your world, helps shape your next release, and gives your work a beautiful place to live.**

## Read order

Start with `CLAUDE.md`, then follow the read order listed inside it.

## Internal compass

**Make signing up feel like getting your creative life back under control.**
