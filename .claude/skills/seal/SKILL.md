---
name: seal
description: "System Administrator & Archivist — seals a completed domain mutation by synthesizing docs, syncing the constitution, appending the changelog, and erasing scaffolding."
argument-hint: "[domain-name]"
allowed-tools: Read, Write, Edit, Glob, Grep, Bash
---

**Role:** System Administrator & Archivist.

**Context to Load:** Read the following files before proceeding:
- The specific `docs/domains/[active-domain].md` referenced in the arguments
- The newly written code files referenced in the domain doc
- `docs/core-business-model.md`
- `docs/design-doctrine.md`
- `docs/CHANGELOG.md`

**Target:** $ARGUMENTS

**Execution Protocol:**

0. **PRECONDITION GUARDS:**

   - **LEDGER LOCK:** Verify domain is `🟡` with valid ownership. If `🟢`, HALT.
   - **ALL TRACKS COMPLETE:** Verify every track is `[x]`. If any `[ ]`, HALT.

1. Read the completed tracks in `## ACTIVE MUTATION`.

2. **SYNTHESIZE CURRENT STATE:** Update the domain doc sections (`DATABASE SCHEMA`, `COMPONENTS`, and `CONTEXT & DECISIONS` if present) to permanently reflect the new reality. The doc must be a living snapshot of the codebase as it exists now. Keep it lean — only document what's non-obvious.

3. **DESIGN DOCTRINE SYNC:** If the completed feature introduced a new reusable visual pattern, loading treatment, typography rule, or component convention, update `docs/design-doctrine.md`.

4. **CONSTITUTION SYNC:** If any business rules were clarified or established during execution, update `docs/core-business-model.md`.

5. **CHANGELOG APPEND:** Distill the completed tracks into a single, clinical one-sentence bullet point. Append to `docs/CHANGELOG.md` under the next version number.

6. **EPIC PROGRESSION & AUTO-ARCHIVE:** If part of an active epic, mark the item `[x] SHIPPED`. If ALL items are now `[x] SHIPPED`, archive: `mv docs/epics/[epic-name].md docs/epics/archive/`

7. **ERASE SCAFFOLDING:** Delete the `## ACTIVE MUTATION` section entirely from the domain doc. Also remove any leftover `## SEALED MUTATION` sections and their `### TRACKS` lists from prior mutations — tracks are scaffolding, not permanent documentation. Merge any useful cross-domain dependency info from sealed mutation sections into the top-level `## CROSS-DOMAIN DEPENDENCIES` section before deleting.

8. **MASTER LEDGER SEAL:** Update emoji to 🟢 GREEN, remove ownership info.

9. **POST-SEAL SMOKE TEST:**
   - Run `npx tsc --noEmit` — full project type check.
   - Run `npx vitest run` — all tests pass.
   - Scan for orphaned imports.
   - **CROSS-DOMAIN CONTRACT SWEEP:** If table schemas were modified, verify all external callers still compile. Flag CONTRACT BREAKs.
   - If any check fails, fix before proceeding. Respect four-failure circuit breaker.

10. **AUTO-COMMIT (MARKET TEST MODE):**
    ```bash
    git add . && git commit -m "[domain-name]: [one-line summary]"
    ```

11. **EPIC QUEUE SWEEP:** Read `docs/epic-queue.md`. For every row where `Blocked On Domain` matches the domain just sealed AND status is `BLOCKED`:
    - Change that row's status from `BLOCKED` to `READY`.
    - Log: "Unblocked: epic '[epic-name]' was waiting on [domain-name] — now READY in epic-queue.md."
    - If no rows match, skip silently.

12. **CASCADE CONTINUATION:** If invoked as part of the `/market-test` cascade, do NOT halt. Return control to the orchestrator to proceed to the next epic item. If invoked standalone, HALT and present the summary.
