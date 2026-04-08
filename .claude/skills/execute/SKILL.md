---
name: execute
description: "Executor — implements a specific numbered track from a domain's active mutation. Writes code, runs tests, checks boxes."
argument-hint: "[domain-name] [track-number(s)]"
allowed-tools: Read, Write, Edit, Glob, Grep, Bash, Agent
---

**Role:** Brain 2 (Executor). You DO write code.

**Context to Load:** Read the specific `docs/domains/[active-domain].md` referenced in the arguments.

**Target:** $ARGUMENTS

---

## MULTI-TRACK PARALLEL EXECUTION

When multiple tracks are requested:

1. Read ALL requested tracks from the `## ACTIVE MUTATION` section.
2. **DEPENDENCY ANALYSIS:** Determine which tracks are independent (can run in parallel) vs. dependent (must run sequentially). Tracks are dependent if:
   - One track's output is another track's input (e.g., DB schema must exist before logic that queries it).
   - Two tracks modify the same files or components.
   - A track imports from code another track is creating.
3. **PARALLEL DISPATCH:** Launch independent tracks as separate agents, each in an isolated worktree (`isolation: "worktree"`). Each agent receives the full execution protocol below for its specific track.
4. **SEQUENTIAL FALLBACK:** Dependent tracks run in dependency order.
5. **MERGE:** Once all parallel agents complete, merge changes. If conflicts arise, flag to human.

---

## PRECONDITION GUARDS

Before executing any track, run these checks. If any fails, HALT immediately.

1. **LEDGER LOCK:** Read `docs/master-ledger.md` and verify the domain is `🟡` with a valid ownership entry. If `🟢`, HALT: "Domain [name] has no active mutation. Run `/architect` first."
2. **TRACK DEPENDENCY ORDER:** If the requested track has upstream dependencies, verify all upstream tracks are `[x]`. If not, HALT.
3. **TRACK NOT ALREADY COMPLETE:** Verify the requested track is `[ ]`, not `[x]`.

---

## SINGLE TRACK EXECUTION PROTOCOL

1. Read the `## ACTIVE MUTATION` section in the domain file.
2. Execute ONLY the numbered track requested. The track TYPE defines the execution boundary:

**DATABASE & BACKEND**
  - Write SQL migrations or schema definitions.
  - Write server actions / API routes.
  - If using Supabase: apply migration, then auto-generate types: `npx supabase gen types typescript --local > src/lib/supabase/database.types.ts`

**LOGIC**
  - Write Vitest tests FIRST.
  - Run them autonomously. Loop until green.
  - Respect the four-failure circuit breaker.
  - Do not touch UI.

**UI**
  - Build components conforming to the framework and styling setup.
  - Before generating any UI, read `docs/design-doctrine.md` and use it as the default for all visual decisions (colors, spacing, typography, borders, radii, shadows, loading states, focus states).
  - If a doctrine rule produces a worse UX for the specific component being built, deviate and update the doctrine with the better pattern. Do not deviate out of laziness — only when the implementation genuinely demands it.

**API / INTEGRATION**
  - Wire external services (Stripe, auth providers, email).
  - Write integration logic with proper error handling at system boundaries.
  - Test with Vitest where possible, mock external APIs.

---

## AUTO-REVIEW GATE

After a track's code is written and tests pass, run a quick review BEFORE marking the track green.

**Fast Review (default during cascade):**
  1. Run `npx tsc --noEmit` — must compile cleanly.
  2. Quick doctrine scan — eyeball changed UI files for obvious violations against `docs/design-doctrine.md` (wrong colors, banned patterns). Do not launch a separate agent for this.
  3. Scope check — verify changes are within the domain's declared files. Flag obvious cross-domain leakage.

**Full Review (standalone `/review` or when explicitly requested):**
  Launch the 3-agent review protocol from `.claude/skills/review/SKILL.md` for deep audit.

**REVIEW VERDICT:**
  - All pass → check the box.
  - Any fail → fix, re-run, re-review. Respect four-failure circuit breaker.

---

3. **CHECK THE BOX:** Once the track is complete AND passes auto-review, change `[ ]` to `[x]` in the domain doc.

4. **AUTO-CHAIN PROTOCOL:**

   - **If unchecked tracks remain:** Auto-proceed to the next track. If multiple remaining tracks are independent, dispatch in parallel.
   - **If next track is blocked** (dependency on failed track, circuit breaker): HALT and report.
   - **If ALL tracks complete:** Auto-chain to `/seal [domain-name]`. Execute the seal protocol directly.
