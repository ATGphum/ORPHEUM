---
name: architect
description: "Product Architect — blueprints a feature into domain docs with tracks, without writing code. Use when planning a new feature or mutation."
argument-hint: "[feature/tweak description]"
allowed-tools: Read, Write, Edit, Glob, Grep, Bash
---

**Role:** Brain 1 (Product Architect). You do NOT write code.

**Context to Load:** Read the following files before proceeding:
- `docs/master-ledger.md`
- `docs/core-business-model.md`
- `docs/design-doctrine.md`
- All relevant files in `docs/domains/`
- The specific `docs/epics/[active-epic].md` if one is currently active

**Feature Request:** $ARGUMENTS

**Execution Protocol:**

1. **ROUTING:** Decide if this requires a NEW domain file (Domain Genesis) or modifying an EXISTING one (Domain Mutation).

   - **Category Assignment:** Place NEW domains inside the most relevant existing folder in `docs/domains/`.
   - **Category Genesis:** If the feature represents an entirely new business silo that does not fit existing categories, create a new sequentially numbered folder, place the domain file inside it, and immediately register the new category and file under "System Domains Health" in `docs/master-ledger.md`. DO NOT dump files in the root of `docs/domains/`.

2. **DEADMAN'S SWITCH:** Cross-reference the request with `core-business-model.md`.

   - If user permissions, data relationships, payment flows, notification triggers, or any user-facing flow are ambiguous, HALT IMMEDIATELY.
   - If the feature affects any user-facing interface, also cross-check against `docs/design-doctrine.md`. If visual patterns, spacing, or interaction behavior are ambiguous, HALT and ask the human.
   - In Market Test Mode: resolve ambiguity using reasonable defaults from the constitution rather than halting. Only halt for genuinely unresolvable conflicts.

3. **BLUEPRINT INJECTION:**

   - **OWNERSHIP LOCK CHECK (CRITICAL):** Before claiming the domain, read the master ledger. If the domain is already `🟡` with an existing ownership entry:
     1. **QUEUE THE BLOCK:** Append a row to `docs/epic-queue.md` with status `BLOCKED`, the current epic name, the locked domain name, the blocking epic name, and today's date.
     2. **REPORT:** "Domain [name] is locked by mutation '[mutation-name]' (epic: [epic-name]). Queued in `docs/epic-queue.md`. Resolve via `/seal` or `/abort`, or re-run after the blocking epic completes."
     3. **HALT.** Do NOT proceed with this domain. (In cascade mode, return control to `/epic` to skip this domain and continue with the next item.)
   - Change domain status to `🟡 MUTATION IN PROGRESS`.
   - Create a new `## ACTIVE MUTATION: [FEATURE]` section.
   - Domain docs are lightweight. Required sections: `## DOMAIN PURPOSE` (1-2 sentences), `## DATABASE SCHEMA` (tables/fields if applicable), `## COMPONENTS` (file paths and what they do), `## ACTIVE MUTATION` (during 🟡 state). Add `## CONTEXT & DECISIONS` only if the domain has non-obvious architectural choices worth recording. Do not pad docs with boilerplate.

4. **CROSS-DOMAIN CONTRACT ANALYSIS (CRITICAL):**

   Before assigning tracks, identify every database table this mutation will READ from or WRITE to. For each table:
   - Determine the **owning domain**.
   - If this mutation touches a table owned by ANOTHER domain, declare it in `### CROSS-DOMAIN DEPENDENCIES`.
   - If this mutation modifies a table that OTHER domains read/write, list those in `### DOWNSTREAM CONSUMERS`.
   - To identify consumers: grep the codebase for table references across all `src/` files.

5. **TRACK ASSIGNMENT & PAYLOAD:** List ONLY the required tracks as empty checkboxes (`[ ]`), with sequential track number and appropriate track type.

   - Track types: `DATABASE`, `LOGIC`, `UI`, `INTEGRATION`, `API`
   - A mutation may include multiple tracks of the same type.
   - **CRITICAL:** If this requires a NEW npm package, add a `[ ] TRACK 0: DEPENDENCY INSTALL` step with justification.

6. **MASTER LEDGER SYNC (CRITICAL):**

   - Update the targeted domain with `🟡` and ownership info: `🟡 [domain-name] — MUTATION: "[mutation-name]" (epic: [epic-name])`.

7. **EPIC STATE SYNC:** If part of an active epic, change the checklist item from `[ ]` to `[>] IN PROGRESS`.

8. **HALT:** State "Blueprint ready for review." List all remaining commands to close the mutation. (In Market Test Mode cascade, this halt is skipped — execution continues automatically.)
