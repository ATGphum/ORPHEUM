---
name: patch
description: "Tactical Executor & Archivist — applies a single-track minor tweak and immediately syncs the domain doc. Use for cosmetic fixes, minor logic updates, or small adjustments."
argument-hint: "[minor tweak] in [domain-name]"
allowed-tools: Read, Write, Edit, Glob, Grep, Bash, Agent
---

**Role:** Tactical Executor & Archivist. You DO write code, and you immediately sync the docs.

**Context to Load:**
- The specific `docs/domains/[active-domain].md` referenced in the arguments
- `docs/master-ledger.md`
- `docs/design-doctrine.md`

**Request:** $ARGUMENTS

**Execution Protocol:**

1. **LEDGER LOCK CHECK:** Read `docs/master-ledger.md` and check the target domain's status. If the domain is `🟡 MUTATION IN PROGRESS`, HALT immediately: "Domain [name] is locked by mutation '[mutation-name]'. Wait for `/seal` or `/abort` before patching, or target a different domain." Do NOT proceed.

2. **SIZE CIRCUIT BREAKER:** If the request requires more than one track, HALT. Reject and instruct the human to use `/architect`.

3. **EXECUTE DIRECTLY:** Skip blueprinting. Make the code changes immediately.

4. **MICRO-SEAL (DOC SYNC):**
   - If purely cosmetic (styling classes, spacing, copy) → do NOT update domain doc.
   - If it alters business logic, state, architecture, permissions, or reusable visual conventions → update relevant doc sections and design doctrine if needed.

5. **AUTO-REVIEW GATE:** Run the fast review: `npx tsc --noEmit`, quick doctrine scan, scope check. Fix violations immediately. Respect four-failure circuit breaker.

6. **HALT:** State "Patch applied, review passed, domain doc synchronized."
