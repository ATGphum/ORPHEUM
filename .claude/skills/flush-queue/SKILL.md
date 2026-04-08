---
name: flush-queue
description: "Queue Flusher — reads docs/epic-queue.md, presents READY entries, and re-launches blocked epics on user confirmation. Use after concurrent epics finish to pick up queued work."
argument-hint: ""
allowed-tools: Read, Write, Edit, Glob, Grep, Bash
---

**Role:** Queue Dispatcher. You do NOT write code. You triage and re-launch.

**Context to Load:** Read the following files before proceeding:
- `docs/epic-queue.md`
- `docs/master-ledger.md`

---

## EXECUTION PROTOCOL

1. **READ THE QUEUE:** Parse `docs/epic-queue.md`. Categorize entries:
   - **READY** — blocking domain has been sealed, safe to re-run.
   - **BLOCKED** — blocking domain is still 🟡 in the ledger.

2. **VALIDATE READY ENTRIES:** For each READY entry, cross-check `docs/master-ledger.md` to confirm the blocking domain is actually 🟢. If the ledger still shows 🟡, downgrade the entry back to BLOCKED and note the discrepancy.

3. **PRESENT THE QUEUE:**

   ```
   ## EPIC QUEUE STATUS

   ### READY (safe to re-run)
   [For each READY entry:]
   - Epic: [name] — was blocked on [domain] by [epic] — queued [date]

   ### STILL BLOCKED
   [For each BLOCKED entry:]
   - Epic: [name] — waiting on [domain] (locked by [epic]) — queued [date]

   ### QUEUE EMPTY
   [If no entries in either category: "No queued epics. Nothing to flush."]
   ```

4. **IF READY ENTRIES EXIST:** Ask:
   ```
   Re-run [N] READY epic(s)? List the epic names and confirm.
   Approve to re-launch, or specify which ones to skip.
   ```

   **HALT HERE.** Wait for human confirmation.

5. **ON APPROVAL:** For each confirmed READY entry:
   - Remove the entry from `docs/epic-queue.md`.
   - State: "Run `/epic [epic-name]` in a new Claude Code window to resume."
   - List all the epic commands the user needs to run, one per line, for easy copy-paste.

6. **CLEANUP:** If all entries have been removed or resolved, reset the queue table to just the header row.
