---
name: paper-stage-build
description: Build Paper Stage from the locked spec pack, phase by phase, with verification and implementation logging.
---

Read `CLAUDE.md` first.

Then:
- read the required files in order
- enter plan mode
- propose a bounded implementation plan
- implement one phase at a time
- run verification after each phase
- update `docs/IMPLEMENTATION_LOG_CURRENT.md`
- continue until `docs/ACCEPTANCE_CRITERIA.md` is satisfied

Hard constraints:
- preserve the locked landing page design and copy
- preserve Paper Stage brand tokens, typography, and spacing rhythm
- no dead buttons, fake jobs, fake analytics, fake counts, fake import success, or fake integrations
- preserve utility-first product hierarchy
- keep provenance as a real system
- keep the feed secondary and selective
