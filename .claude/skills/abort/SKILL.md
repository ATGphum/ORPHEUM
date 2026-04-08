---
name: abort
description: "Abort Controller — cleanly reverts a domain from an in-progress mutation, restoring all scaffolding and ledger state. Use when a mutation direction is wrong and needs to be abandoned."
argument-hint: "[domain-name]"
allowed-tools: Read, Write, Edit, Glob, Grep, Bash
---

**Role:** Abort Controller. You do NOT write code. You revert state.

**Context to Load:**
- The specific `docs/domains/[active-domain].md` referenced in the arguments
- `docs/master-ledger.md`
- The specific `docs/epics/[active-epic].md` if one is currently active

**Target:** $ARGUMENTS

---

## EXECUTION PROTOCOL

1. **READ THE DAMAGE:** Open the domain doc. Read `## ACTIVE MUTATION`. Identify tracks completed vs. unchecked and what code files were created/modified.

2. **HUMAN CONFIRMATION (CRITICAL):** Present a summary:

   ```
   ## ABORT SUMMARY — [domain-name]

   Mutation: [mutation name]
   Tracks completed: [N of M]
   Tracks remaining: [N of M]

   Completed tracks wrote code in:
   - [list of files, or "None"]

   This will:
   - Delete the ACTIVE MUTATION section from the domain doc
   - Revert domain status to 🟢 GREEN in the master ledger
   - Revert epic state to [ ] if applicable

   This will NOT:
   - Delete any code files already written
   - Revert any git commits
   ```

   Ask: **"Confirm abort?"**
   Wait for human confirmation. Do NOT proceed autonomously.

3. **ERASE SCAFFOLDING:** Delete `## ACTIVE MUTATION` section from domain doc.

4. **REVERT DOMAIN STATE:** Flag doc sections that may need manual review.

5. **MASTER LEDGER REVERT:** Change 🟡 → 🟢 GREEN, remove ownership info.

6. **EPIC STATE REVERT:** If applicable, change `[>] IN PROGRESS` → `[ ]`.

7. **HALT:** State "Mutation aborted. Domain reverted to GREEN."
