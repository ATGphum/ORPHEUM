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
