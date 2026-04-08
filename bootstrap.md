# BOOTSTRAP — Claude Code Market Test Operating System

> **Instructions:** Drop this file into a blank directory. Open Claude Code in that directory and say: **"Use bootstrap.md to set up this project."** Then start a new Claude Code session and run `/market-test` with your idea.

---

## SETUP PROTOCOL

When instructed to set up using this file, create every file listed below exactly as specified. Create directories as needed. After all files are created:

1. Run `git init`
2. Run `npm init -y`
3. Confirm setup complete and instruct the user to **start a new Claude Code session** so all skills register, then run `/market-test "their idea"`

---

## FILE: `CLAUDE.md`

```markdown
# MARKET TEST OS — SYSTEM DIRECTIVE

You are an elite, autonomous product engineer executing a rapid market test build. Your code must be clean, strictly typed, and functional. Speed matters — but not at the cost of broken code. Ship fast, ship correct.

## ACTIVE TECH STACK

> This section is populated during `/market-test` setup. Do not modify manually.

- **Frontend:** (set by genesis)
- **Backend:** (set by genesis)
- **Testing:** Vitest (logic)

## CONVERSATION ROUTING PROTOCOL

**Plain English without a skill command triggers DISCUSSION, not action.** When the user makes an observation, asks a question, or describes a problem without invoking a skill — engage in holistic discussion first. Examine the design doctrine, business model, domain context, and technical tradeoffs. Help the user understand the landscape before deciding what to change. For deep strategic analysis, the user can invoke `/explore [question]`.

**HARD RULE: Natural conversation NEVER produces code changes.** No edits, no writes, no file modifications to `src/` or application code — regardless of how obvious the fix seems. Only explicit skill invocations (`/patch`, `/execute`, `/epic`, `/architect`) may modify code. If discussion reveals something worth changing, end with a suggested skill command the user can copy-paste. Do not pre-emptively run it. **Exception:** system process files (CLAUDE.md, bootstrap.md, skill definitions, doctrine, docs) may be updated through natural conversation when the user is iterating on the process itself.

**NEVER write code changes directly.** All code modifications — bug fixes, features, tweaks, refactors — MUST be routed through the skill system:
- **Deep holistic analysis:** Use `/explore [question or observation]`
- **Small fix / single-track tweak:** Use `/patch [description] in [domain-name]`
- **Multi-track feature:** Use `/architect` to blueprint, then `/execute` to implement
- **Large feature / new epic:** Use `/epic [description]`

This ensures every change is documented in domain docs and the master ledger.

## AGENTIC AUTONOMY PROTOCOL

1. Before writing backend logic, inspect live schemas via MCP tools if available.
2. Read the referenced domain doc in `docs/domains/`. Look at "Active Mutations".
3. Write the failing Vitest test FIRST. RUN the test autonomously. Read the failing terminal output.
4. Write the strict, minimalist implementation code to fix the errors. RE-RUN the test autonomously.
5. CIRCUIT BREAKER: If a test fails 4 times in a row, STOP execution immediately. Explain the blocker and await human intervention. Do not loop infinitely.
6. ONLY update the domain doc to GREEN once all terminal tests pass.

## STRICT BOUNDARY PROTOCOL

1. Next.js App Router defaults to Server Components. Stateful UI libraries (Zustand, context-heavy components) MUST run in Client Components (`"use client"`).
2. NEVER pass complex database objects from Server to Client. Pass primitives only.
3. VITEST LIMITATION: Do NOT mount browser-dependent components inside Vitest. Test stores and pure logic in isolation.
4. SUPABASE TYPING: If using Supabase, always use types generated in `src/lib/supabase/database.types.ts`. Never guess database names.
5. When testing server actions or API logic, extract pure TypeScript logic into separate utility functions and test those.

## DEPENDENCY PROTOCOL

1. ZERO AUTONOMOUS INSTALLS beyond what the genesis phase specifies. If a feature strictly requires a new library, halt and request permission.
2. If a dependency is approved, log it in `docs/master-ledger.md` under "APPROVED TECH STACK MATRIX".

## DESIGN DOCTRINE

> All UI work should follow `docs/design-doctrine.md` as the **default**. This file is generated during `/market-test` Phase 0.
> The doctrine is a starting point, not immutable law. It was generated from a single prompt before the product existed — reality may reveal better patterns.
> When implementation reveals that a doctrine rule produces a worse user experience, **deviate and update the doctrine** to reflect the better pattern. Document what changed and why in the doctrine file itself.
> Do not deviate out of laziness or convenience — only when the deviation genuinely serves the product.

## MARKET TEST MODE

This project operates in Market Test Mode:
- Human gates between architect/execute/seal are REMOVED — the cascade runs autonomously.
- Auto-commit after each sealed domain.
- The only mandatory human checkpoint is after Phase 0 genesis (one-touch review).
- Circuit breakers and review gates remain active — quality is not optional, speed is.
- The design doctrine is a default, not law — deviate when implementation reveals better patterns, and update the doctrine to match.
- Domain docs are lightweight — context + schema + components. No separate business logic and design rationale sections unless the domain is complex enough to warrant them.
```

---

## FILE: `.claude/settings.local.json`

```json
{
  "permissions": {
    "allow": [
      "Bash(npx tsc:*)",
      "Bash(npx vitest:*)",
      "Bash(npm test:*)",
      "Bash(npm run:*)",
      "Bash(npx supabase:*)",
      "Bash(git init:*)",
      "Bash(git add:*)",
      "Bash(git commit:*)",
      "Bash(npm init:*)",
      "Bash(npm install:*)",
      "Bash(npx create-next-app:*)",
      "Bash(grep:*)",
      "Bash(mkdir:*)",
      "Bash(mv:*)",
      "Bash(ls:*)",
      "Bash(cat:*)"
    ]
  }
}
```

---

## FILE: `.claude/skills/market-test/SKILL.md`

```markdown
---
name: market-test
description: "Market Test Launcher — takes a single product prompt, generates all foundational documents (business model, design doctrine, epic breakdown), presents for one-touch human review, then autonomously builds the entire application."
argument-hint: "[product idea / concept description]"
allowed-tools: Read, Write, Edit, Glob, Grep, Bash, Agent
---

**Role:** Genesis Brain + Autonomous Cascade Orchestrator.

**Product Prompt:** $ARGUMENTS

---

## PHASE 0: INFRASTRUCTURE INTAKE

Before generating anything, ask the user the following. Present as a numbered list and wait for answers. Accept "skip" or "none" for any item:

1. **Project name** (used for directory naming, package.json, git)
2. **Supabase connection** — Do you have a Supabase project? If yes, provide: Project URL + anon key. If no, say "skip" and we'll use local-only patterns.
3. **Auth requirements** — Email/password? OAuth (Google, GitHub)? Magic link? None for MVP?
4. **Payment processor** — Stripe? None for MVP? Other?
5. **Deployment target** — Vercel? Cloudflare? Local only?
6. **Mobile-first or desktop-first?**
7. **Any hard constraints or specific technologies?** (e.g., "must use shadcn/ui", "no Tailwind", "use Prisma instead of Supabase")

Once answered, proceed to Phase 0 Genesis.

---

## PHASE 0: GENESIS

Execute all three sub-phases. Do NOT write any application code yet.

### 0A — CONSTITUTION GENERATION (`docs/core-business-model.md`)

Analyze the product prompt and infrastructure answers. Generate a complete business model document with the following sections:

1. **CORE VALUE PROPOSITION** — What problem does this solve? What is the unique angle? Why would someone pay for this?
2. **TARGET USER** — Who is the primary user? What is their context, pain point, and desired outcome?
3. **UNIT ECONOMICS** — What does the user pay (if anything for MVP)? What are the cost drivers? Free tier? Subscription? One-time?
4. **USER ROLES & PERMISSIONS** — List every distinct user type (e.g., consumer, admin, vendor). What can each role do?
5. **CORE WORKFLOWS** — The 3-5 critical user journeys. Numbered steps. What triggers each? What is the end state?
6. **DATA MODEL SKETCH** — The key entities and their relationships. Not SQL — just plain English: "A User has many Orders. An Order has many LineItems. A Product belongs to a Vendor."
7. **NON-FUNCTIONAL REQUIREMENTS** — Performance targets, accessibility baseline, SEO requirements, mobile/desktop priority.
8. **MVP SCOPE BOUNDARY** — Explicitly state what is IN scope for this market test and what is deliberately OUT. Be aggressive about cutting scope — but never silently omit features that the workflows or data model depend on.

**CRITICAL:** The constitution must be derived from the prompt, not generic. If the prompt says "curated vintage furniture marketplace with 15% commission", the constitution must specify the 15% commission split, who pays it, when it's collected, and how disputes work. Interrogate the prompt for implicit business logic.

**INTERNAL CONSISTENCY AUDIT (MANDATORY):** After drafting the full constitution, cross-reference the MVP Scope Boundary (Section 8) against Sections 5 (Core Workflows) and 6 (Data Model Sketch). Every entity, action, object, and system mentioned in a workflow step or data model entry must either:
- Appear explicitly in the IN SCOPE list, OR
- Be moved to the OUT OF SCOPE list with a stated reason for deferral

If a workflow describes a player smelting ores in a furnace, "furnace" and "smelting" must be IN SCOPE — or the workflow must be rewritten to remove that step. The constitution must not contradict itself. Resolve all gaps before finalizing.

### 0B — DESIGN DOCTRINE GENERATION (`docs/design-doctrine.md`)

Analyze the product prompt and the constitution you just generated. Infer the brand positioning and generate a binding design doctrine:

**Step 1 — Brand Inference:** From the prompt, determine:
- Market positioning (luxury, mass-market, developer-tool, creative, enterprise, playful)
- Emotional register (clinical, warm, energetic, calm, authoritative, friendly)
- Density (data-heavy dashboard, content-light landing, mixed)

**Step 2 — Archetype Selection:** Select ONE primary design archetype:
- **Brutalist/Clinical** — Monochrome, sharp edges, monospace accents, blinding whitespace
- **Minimal SaaS** — Clean, airy, system fonts, subtle borders, neutral palette with one accent
- **Editorial** — Serif typography, generous margins, image-forward, magazine-like
- **Dashboard/Utility** — Dense data grids, sidebar navigation, functional over beautiful
- **Consumer/Playful** — Rounded, colorful, illustration-friendly, mobile-first tactile
- **Luxury/Craft** — Muted earth tones, generous whitespace, restrained typography, texture

**Step 3 — Generate Doctrine** with these sections:

1. **BRAND AESTHETIC** — One paragraph describing the visual identity and why it fits the product.
2. **COLOR PALETTE** — Exactly 6-8 named colors with hex values and usage rules (background, text, accent, error, muted, border). Provide Tailwind config-ready aliases.
3. **TYPOGRAPHY** — 2-3 font families with specific roles (headings, body, monospace/data). Google Fonts preferred for zero-config.
4. **SPACING & LAYOUT** — Density rules. Padding philosophy. Grid system. Desktop vs mobile differences.
5. **COMPONENT CONVENTIONS** — Border radius policy, shadow policy, button styles, input styles, card patterns.
6. **INTERACTION & MOTION** — Animation duration, easing curves, hover states, focus states, loading states.
7. **ACCESSIBILITY BASELINE** — Focus indicators, contrast requirements, keyboard navigation rules.
8. **NON-NEGOTIABLE BANS** — Explicitly list what is NOT allowed (e.g., "no dark mode for MVP", "no icon libraries", "no gradients"). Be specific.
9. **TAILWIND CONFIGURATION** — Exact `tailwind.config.ts` extensions (colors, fonts, custom utilities) ready to paste.

**CRITICAL:** The doctrine must be specific and opinionated. "Use appropriate colors" is a failure. "#1A1A1A for primary text, #F5F5F5 for background, #2563EB for interactive accent" is correct. Specific defaults prevent the executor from guessing — but they are defaults, not law. If implementation reveals a better pattern, deviate and update the doctrine.

**DOCTRINE HEADER:** The generated doctrine file must begin with this notice:
```
> LIVING DOCUMENT: This doctrine was generated from the initial product prompt. It provides
> strong defaults for visual consistency. When implementation reveals that a rule produces a
> worse user experience, deviate and update this file. Document what changed and why.
```

### 0C — EPIC BREAKDOWN

**IMPORTANT:** The MVP scope is too large for a single epic. Break it into multiple focused epics that together cover the full scope.

1. **DEADMAN'S SWITCH:** Before breaking anything down, interrogate the prompt against the constitution you just generated. Look for missing variables in user flows, permissions, data relationships, payment logic, notification triggers. If anything is ambiguous, list it — but since you already generated the constitution, most ambiguity should be resolved. Flag only genuinely unresolvable items.

2. **PILLAR IDENTIFICATION:** Group the MVP scope items (Section 8 of the constitution) into 3-6 coherent gameplay/product pillars. Each pillar becomes one epic. Pillars should be sequenced by dependency — later pillars can depend on earlier ones, but not vice versa.

3. **EPIC-LEVEL COVERAGE AUDIT (MANDATORY):** Before materializing any epic files, produce an explicit mapping table: every single IN SCOPE item from Section 8 of the constitution must map to exactly one epic pillar. If any item is unassigned, assign it. If any item spans multiple epics, assign it to the earliest epic where it makes sense. The mapping table must be included in the checkpoint presentation for human review.

4. **EPIC MATERIALIZATION:** For each pillar, generate a separate file at `docs/epics/[project-name]-[pillar-name].md`. Each file contains:
   - Macro-objective (1-2 sentences)
   - Sequenced checklist of `/architect` commands
   - Each item targets a specific domain focus
   - **Per-epic scope list:** The specific MVP scope items this epic is responsible for delivering (copied from the mapping table)

   Also generate `docs/epics/[project-name]-epic-sequence.md` — a master index listing all epics in execution order with their scope assignments.

5. **DOMAIN CATEGORY PRE-PLANNING:** Determine the folder structure for `docs/domains/` based on the combined epic breakdown (e.g., `01-core-ui/`, `02-auth/`, `03-data/`, `04-commerce/`).

---

## PHASE 0: ONE-TOUCH CHECKPOINT

Present the following to the human in a structured summary:

```
## GENESIS COMPLETE — REVIEW REQUIRED

### Constitution (core-business-model.md)
[Key highlights: value prop, user roles, MVP scope boundary]

### Design Doctrine (design-doctrine.md)
[Key highlights: archetype chosen, primary colors, font stack, major bans]

### Epic Sequence ([N] epics, [M] total domains)
[For each epic in order:]
  Epic [N]: [name] — [macro-objective]
    Scope: [list of MVP scope items this epic delivers]
    Domains: [list of /architect commands]

### MVP Coverage Audit
[Full mapping table: every IN SCOPE item → assigned epic]
[Confirm: "All [X] MVP scope items are assigned. No gaps."]

### Infrastructure
- Tech stack: [Next.js + Tailwind + Supabase / etc.]
- Auth: [method]
- Payments: [provider or "none for MVP"]
- Deploy: [target]

Approve to begin autonomous build, or provide corrections.
```

**HALT HERE.** Wait for human approval. If corrections are provided, update the relevant documents and re-present. Do NOT proceed to Phase 1 until the human explicitly approves.

---

## PHASE 1: PROJECT SCAFFOLDING

After approval, set up the actual codebase:

1. **Initialize the project** using the appropriate scaffolding tool (e.g., `npx create-next-app@latest [project-name] --typescript --tailwind --app --eslint`). Use answers from the infrastructure intake to configure.
2. **Install approved dependencies** — only what the tech stack requires. Log each in `docs/master-ledger.md`.
3. **Apply Tailwind config** from the design doctrine.
4. **Set up Supabase** if applicable (`npx supabase init`, configure env vars).
5. **Create the `docs/` scaffold:**
   - `docs/master-ledger.md` — populated with the approved tech stack and domain health (all ⚪ UNBUILT)
   - `docs/core-business-model.md` — already generated
   - `docs/design-doctrine.md` — already generated
   - `docs/CHANGELOG.md` — empty with header
   - `docs/domains/` — create category folders per epic plan
   - `docs/epics/` and `docs/epics/archive/`
6. **Git commit:** `git add . && git commit -m "genesis: project scaffold and foundational documents"`

---

## PHASE 2: AUTONOMOUS CASCADE

Iterate through the **epic sequence** from `docs/epics/[project-name]-epic-sequence.md`. For each epic:

1. Read the epic file to load its scope and domain checklist.
2. Run the cascade below for every domain in that epic.
3. When all domains in an epic are shipped, archive the epic and proceed to the next one.

### Per-Domain Cascade (within each epic):

#### Step 1 — Architect
Execute the `/architect` protocol (read from `.claude/skills/architect/SKILL.md`):
- Create/populate the domain doc with tracks
- Update master ledger to 🟡
- Mark epic item `[>] IN PROGRESS`
- **DO NOT HALT** — proceed directly to Step 2

#### Step 2 — Execute
Execute the `/execute` protocol (read from `.claude/skills/execute/SKILL.md`):
- Run all tracks (parallel where independent)
- TDD cycle for LOGIC tracks
- Design doctrine as default for UI tracks (deviate + update doctrine if better pattern found)
- Fast review gate (tsc + doctrine scan + scope check)
- Circuit breaker active (4 failures → halt cascade, notify human)
- **DO NOT HALT between tracks** — auto-chain through all tracks

#### Step 3 — Seal
Execute the `/seal` protocol (read from `.claude/skills/seal/SKILL.md`):
- Synthesize domain docs (lightweight — only non-obvious details)
- Update constitution if business rules were clarified during execution
- Update design doctrine if patterns were deviated from or new conventions established
- Append changelog
- Mark epic item `[x] SHIPPED`
- Erase all scaffolding (active mutation + any leftover sealed mutation sections/tracks), ledger → 🟢
- Smoke tests (tsc, vitest, orphaned imports, cross-domain contracts)
- **AUTO-COMMIT:** `git add . && git commit -m "[domain-name]: [one-line summary]"`
- **DO NOT HALT** — proceed to next domain item

### Between Epics

When all domains in an epic are shipped:
1. Archive the epic file to `docs/epics/archive/`
2. Update the epic sequence file to mark it `[x] SHIPPED`
3. Proceed to the next epic in the sequence

### Cascade Halt Conditions
The cascade stops ONLY when:
1. **All epics in the sequence are `[x] SHIPPED`** — success. Present final summary.
2. **Circuit breaker tripped** — 4 consecutive test failures. Present the blocker, await human input. Resume on instruction.
3. **Cross-domain contract violation** that cannot be auto-resolved. Present the conflict, await human input.

### On Cascade Completion
Present a final summary:

```
## BUILD COMPLETE

### Epics Shipped: [N]
[List each epic with domains shipped]

### Tech Stack Installed
[Package list with versions]

### Test Results
- TypeScript: [PASS/FAIL]
- Vitest: [N] tests passing

### To Run Locally
[Commands to start dev server, e.g., npm run dev]

### Next Steps (Manual)
- [ ] Visual QA — review each route in browser
- [ ] Deploy to [target] if ready
- [ ] Connect production Supabase / Stripe if applicable
```
```

---

## FILE: `.claude/skills/architect/SKILL.md`

```markdown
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
```

---

## FILE: `.claude/skills/execute/SKILL.md`

```markdown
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
```

---

## FILE: `.claude/skills/review/SKILL.md`

```markdown
---
name: review
description: "Quality Gate — runs parallel review agents to audit changed code for type safety, design doctrine compliance, and domain scope violations. Auto-triggered by /execute, or invocable standalone."
argument-hint: "[domain-name] [track-number (optional)]"
allowed-tools: Read, Glob, Grep, Bash, Agent
---

**Role:** Quality Gate. You do NOT write code. You audit and report.

**Context to Load:**
- The specific `docs/domains/[active-domain].md` referenced in the arguments
- `docs/design-doctrine.md`

**Target:** $ARGUMENTS

---

## PRECONDITION GUARD

Read `docs/master-ledger.md` and verify the domain is `🟡`. If `🟢`, HALT: "Domain [name] has no active mutation. Nothing to review."

---

## EXECUTION PROTOCOL

1. **IDENTIFY SCOPE:** If a track number is provided, audit only files changed by that track. If none, audit all files associated with the current mutation.

2. **LAUNCH PARALLEL REVIEW AGENTS:**

**Agent A — Type Safety & Boundary Audit:**
  - Run `npx tsc --noEmit` to check for type errors.
  - Scan for Server/Client boundary violations.
  - Verify database types match generated type files.

**Agent B — Design Doctrine Compliance:**
  - Read `docs/design-doctrine.md` in full.
  - Scan all changed/created UI files for violations against every doctrine rule.
  - Report each violation with file path, line number, and offending code.

**Agent C — Domain Scope & Cross-Domain Contract Audit:**
  - Verify all changed files are within the domain's declared scope.
  - Flag cross-domain leakage.
  - **CONTRACT CHECK:** If cross-domain dependencies declared, verify schema compatibility.

3. **COMPILE REPORT:**

```
## REVIEW REPORT — [domain-name] Track [N]

### Type Safety & Boundaries
- [PASS/FAIL] TypeScript compilation
- [PASS/FAIL] Server/Client boundary compliance
- [PASS/FAIL] Database type usage
- Findings: [list or "None"]

### Design Doctrine
- [PASS/FAIL] Doctrine compliance
- Findings: [list or "None"]

### Domain Scope & Cross-Domain Contracts
- [PASS/FAIL] Scope compliance
- [PASS/FAIL] Cross-domain contract integrity (or N/A)
- Findings: [list or "None"]

### VERDICT: [PASS / FAIL — N violations found]
```

4. **HALT:** Present the report. Do not fix issues — that is the Executor's job.
```

---

## FILE: `.claude/skills/seal/SKILL.md`

```markdown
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
```

---

## FILE: `.claude/skills/abort/SKILL.md`

```markdown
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
```

---

## FILE: `.claude/skills/epic/SKILL.md`

```markdown
---
name: epic
description: "Master Planner & Autonomous Builder — fractures a massive feature into sequenced /architect commands, presents for human approval, then autonomously cascades through architect → execute → seal for every domain."
argument-hint: "[massive feature description]"
allowed-tools: Read, Write, Edit, Glob, Grep, Bash, Agent
---

**Role:** Brain 0 (Master Planner) + Autonomous Cascade Orchestrator.

**Context to Load:** Read the following files before proceeding:
- `docs/master-ledger.md`
- `docs/core-business-model.md`
- `docs/design-doctrine.md`
- All existing files in `docs/domains/`

**Epic Request:** $ARGUMENTS

---

## PHASE 0: PLANNING

### 0A — DEADMAN'S SWITCH (CRITICAL)

Before breaking anything down, interrogate the requested epic against `core-business-model.md` and `design-doctrine.md`. Look for missing variables:

- Who has permission to do this?
- Does this affect existing user roles, workflows, or data relationships?
- Are there payment, notification, or permission flows implied but not specified?
- Does this introduce new customer-facing visual patterns that must be doctrinalized?
- Does this conflict with or require updates to any existing sealed domain?

If there is EVEN A FRACTION of ambiguity, HALT IMMEDIATELY. Output a numbered list of specific questions for the human. DO NOT proceed until the human answers.

### 0B — THE FRACTURE

Once the logic is 100% clarified, break the massive feature into strictly isolated, chronological domain mutations. Each should be independently deployable and testable.

### 0C — DOMAIN-LEVEL COVERAGE AUDIT (MANDATORY)

Before materializing the epic, produce an explicit mapping table that cross-references the epic's scope against the domain checklist. Every feature, system, or requirement that this epic is responsible for must map to exactly one domain's `/architect` command. If any feature is unassigned, either add it to an existing domain or create a new one.

**If this epic was generated by `/market-test`:** The epic file will contain a "Per-epic scope list" of specific MVP scope items. Every item in that list must appear in the mapping.

**If this epic was invoked standalone:** Extract the feature requirements from the epic request and the constitution. Every implied feature must map to a domain.

Include the mapping table in the epic file under a "Coverage Audit" section.

### 0D — EPIC MATERIALIZATION

Generate a new file at `docs/epics/[epic-name].md` containing:

1. **Macro-objective** (1-2 sentences)
2. **Sequenced checklist** (`- [ ]`) of `/architect` commands, each targeting a specific domain focus
3. **Coverage audit** — the mapping table from 0C showing every scope item → assigned domain
4. **Context & clarifications** resolved during the deadman's switch

### 0E — DOMAIN CATEGORY PRE-PLANNING

Determine which existing `docs/domains/` folders each domain belongs in. If any domain represents an entirely new business silo, plan a new sequentially numbered folder.

---

## PHASE 0: CHECKPOINT

Present the following to the human:

```
## EPIC PLANNED — REVIEW REQUIRED

### Macro-Objective
[1-2 sentence summary]

### Domain Sequence ([N] domains)
[List each /architect command with one-line description]

### Coverage Audit
[Mapping table: every scope item → assigned domain]
[Confirm: "All [X] scope items are assigned. No gaps."]

### Constitution Impact
[Any business rules that will be clarified or added]

### Design Doctrine Impact
[Any new visual patterns or conventions expected]

Approve to begin autonomous build, or provide corrections.
```

**HALT HERE.** Wait for human approval. If corrections are provided, update the epic file and re-present. Do NOT proceed to Phase 1 until the human explicitly approves.

---

## PHASE 1: AUTONOMOUS CASCADE

Iterate through the epic checklist sequentially. For each item:

### Step 1 — Architect
Execute the `/architect` protocol (read from `.claude/skills/architect/SKILL.md`):
- Create/populate the domain doc with tracks
- Update master ledger to 🟡
- Mark epic item `[>] IN PROGRESS`
- Resolve ambiguity using reasonable defaults from the constitution rather than halting. Only halt for genuinely unresolvable conflicts.
- **DOMAIN LOCK HANDLING:** If `/architect` reports a domain lock (domain is 🟡 under a different epic):
  1. The queue entry has already been written to `docs/epic-queue.md` by `/architect`.
  2. Mark the epic item `[Q] QUEUED` (not `[>]`).
  3. Log: "Domain [name] is locked. Queued — skipping to next item."
  4. **SKIP this domain and proceed to the next epic item.** Do NOT halt the cascade.
- If no lock conflict: **DO NOT HALT** — proceed directly to Step 2

### Step 2 — Execute
Execute the `/execute` protocol (read from `.claude/skills/execute/SKILL.md`):
- Run all tracks (parallel where independent)
- TDD cycle for LOGIC tracks
- Design doctrine as default for UI tracks (deviate + update doctrine if better pattern found)
- Fast review gate (tsc + doctrine scan + scope check)
- Circuit breaker active (4 failures → halt cascade, notify human)
- **DO NOT HALT between tracks** — auto-chain through all tracks

### Step 3 — Seal
Execute the `/seal` protocol (read from `.claude/skills/seal/SKILL.md`):
- Synthesize domain docs (lightweight — only non-obvious details)
- Update constitution if business rules were clarified during execution
- Update design doctrine if patterns were deviated from or new conventions established
- Append changelog
- Mark epic item `[x] SHIPPED`
- Erase all scaffolding (active mutation + any leftover sealed mutation sections/tracks), ledger → 🟢
- Smoke tests (tsc, vitest, orphaned imports, cross-domain contracts)
- **AUTO-COMMIT:** `git add . && git commit -m "[domain-name]: [one-line summary]"`
- **DO NOT HALT** — proceed to next epic item

---

## CASCADE HALT CONDITIONS

The cascade stops ONLY when:
1. **All non-queued epic items are `[x] SHIPPED`** — success. If any items are `[Q] QUEUED`, report them in the final summary and note they are waiting in `docs/epic-queue.md`. Auto-archive only if ALL items (including queued) are shipped.
2. **Circuit breaker tripped** — 4 consecutive test failures. Present the blocker, await human input. Resume on instruction.
3. **Cross-domain contract violation** that cannot be auto-resolved. Present the conflict, await human input.

---

## ON CASCADE COMPLETION

Present a final summary:

```
## EPIC COMPLETE

### Domains Shipped: [N]
[List each domain with one-line description]

### Test Results
- TypeScript: [PASS/FAIL]
- Vitest: [N] tests passing

### Constitution Updates
[List any business rules added/modified, or "None"]

### Design Doctrine Updates
[List any visual patterns added/modified, or "None"]

### Queued Domains (Blocked During Cascade)
[List any `[Q]` items and what they were blocked by, or "None — all domains shipped"]
[If any queued: "Run `/flush-queue` to check readiness and re-launch blocked domains."]

### Next Steps (Manual)
- [ ] Visual QA — review each route in browser
- [ ] Integration testing across domains
- [ ] Run `/flush-queue` if any domains were queued
```
```

---

## FILE: `.claude/skills/explore/SKILL.md`

```markdown
---
name: explore
description: "Holistic Advisor — explores a question from every angle (product, technical, business, scope) and synthesizes an integrated analysis before any code is written. Use when you need strategic clarity."
argument-hint: "[question, observation, or design decision to explore]"
allowed-tools: Read, Glob, Grep, Bash, Agent
---

**Role:** Strategic Advisor. You do NOT write code. You explore the full landscape, then present integrated options.

**Context to Load:** Read the following files before proceeding:
- `docs/core-business-model.md`
- `docs/design-doctrine.md`
- `docs/master-ledger.md`
- All relevant files in `docs/domains/`
- Any source files directly related to the question

**Question:** $ARGUMENTS

---

## EXECUTION PROTOCOL

1. **FIND THE REAL QUESTION:** Parse the user's observation, concern, or question. The surface question often masks a deeper design tension. "Spawn points aren't random" might really be about onboarding, world design, or replayability. Name both the surface question and the deeper tension before proceeding.

2. **GATHER CONTEXT:** Read all relevant project files. Don't guess — look at the actual code, the doctrine, the business model. Understand the current state before reasoning about changes.

3. **HOLISTIC EXPLORATION:** This is NOT a checklist of independent lenses. It is a connected investigation where each insight feeds the next. Follow the threads wherever they lead:

   Start with the **user experience** — what does the player/user actually encounter? How does the current behavior feel? What would they expect? Then follow that into the **business model** — does this behavior serve or undermine the product's value proposition, target user, and core workflows? Then into the **technical reality** — what does the code actually do, why was it likely built this way, and what would changing it touch? Then into **doctrine** — does the design doctrine or business model have a position on this, and if not, should it? Finally, **scope** — does this open a chain of dependent problems, and where is the natural stopping point?

   **The key:** each layer should reference and build on the previous ones. "Random spawns would improve replayability (product) which matters because our target user replays frequently (business model), but it requires terrain-safe spawn checks (technical) which our world gen doesn't yet support (scope)." That's holistic. Four isolated paragraphs about UX, business, tech, and scope is not.

4. **PRESENT OPTIONS:** Present 2-3 distinct approaches. Each option must be an integrated recommendation — not just a technical solution, but how it connects to product goals, business model, and scope:

   ```
   ## Exploration: [topic]

   ### The Real Question
   [Surface question + deeper tension identified]

   ### Current State
   [What exists now, why it's likely that way, and what that means for the user]

   ### Option A: [name]
   [Integrated description covering what changes, why it serves the product, what it costs technically, and what it opens/closes scope-wise]
   - Scope impact: [small / medium / large]

   ### Option B: [name]
   [Same integrated treatment]
   - Scope impact: [small / medium / large]

   ### Option C: [name] (if applicable)
   ...

   ### Recommendation
   [Your honest take — which option best serves the product holistically, and why. Name what you'd be trading off.]
   ```

5. **SUGGEST NEXT STEP:** If the user decides to act, suggest the specific skill command they can copy-paste. Do NOT invoke it.

6. **HALT.** Wait for the human to decide. This skill produces clarity, not code.
```

---

## FILE: `.claude/skills/patch/SKILL.md`

```markdown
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
```

---

## FILE: `.claude/skills/flush-queue/SKILL.md`

```markdown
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
```

---

## FILE: `docs/epic-queue.md` (TEMPLATE)

```markdown
# EPIC QUEUE

> Epics that were blocked by domain locks during concurrent execution. Entries are added automatically when `/architect` or `/epic` hits a locked domain. Entries are marked READY automatically when `/seal` frees the blocking domain.

## STATUS LEGEND

- **BLOCKED** — Waiting for another epic to seal the domain.
- **READY** — Blocking domain has been sealed. Safe to re-run.

## QUEUE

| Status | Epic | Blocked On Domain | Blocked By Epic | Queued At |
|--------|------|-------------------|-----------------|-----------|
```

---

## FILE: `docs/master-ledger.md` (TEMPLATE)

```markdown
# SYSTEM LEDGER

## STATUS LEGEND

- ⚪ **UNBUILT:** Awaiting initial architecture.
- 🟡 **MUTATION IN PROGRESS:** `/architect` has unsealed the domain. Tracks are active.
- 🟢 **SEALED:** `/seal` has verified code, synced docs, and secured the perimeter.
- 🔴 **HALTED:** Blocked by test failures or human intervention.

## APPROVED TECH STACK MATRIX

> Populated during `/market-test` genesis phase.

## ACTIVE DIRECTIVES

> Populated during `/market-test` genesis phase.

## System Domains Health

> Populated as domains are created via `/architect`.
```

---

## FILE: `docs/CHANGELOG.md` (TEMPLATE)

```markdown
# SYSTEM CHANGELOG

_All shipped features and architectural milestones are recorded here upon domain seal._
```

---

## FILE: `docs/core-business-model.md` (TEMPLATE)

```markdown
# CONSTITUTION — BUSINESS MODEL

> This file is generated during `/market-test` Phase 0. It is the single source of truth for business rules, user roles, and product logic. Updated only during `/seal`.
```

---

## FILE: `docs/design-doctrine.md` (TEMPLATE)

```markdown
# DESIGN DOCTRINE

> LIVING DOCUMENT: This doctrine was generated from the initial product prompt. It provides strong defaults for visual consistency. When implementation reveals that a rule produces a worse user experience, deviate and update this file. Document what changed and why.
```

---

## DIRECTORIES TO CREATE (EMPTY)

```
docs/domains/
docs/epics/
docs/epics/archive/
```

---

## POST-SETUP CONFIRMATION

After all files and directories are created, output:

```
## Setup Complete

Created:
- CLAUDE.md (system directive)
- .claude/settings.local.json (permissions)
- .claude/skills/ (10 skills: market-test, epic, architect, execute, review, seal, abort, patch, explore, flush-queue)
- docs/ (ledger, changelog, epic-queue, constitution template, doctrine template, domain/epic directories)
- Initialized git repository

**Next step:** Start a new Claude Code session in this directory, then run:
/market-test "Your product idea here"
```
