# CONSTITUTION — ORPHEUM BUSINESS MODEL

> This file is the single source of truth for business rules, user roles, and product logic. Updated only during `/seal` when business rules are clarified during execution.

---

## 1. CORE VALUE PROPOSITION

ORPHEUM is a local-first immersive exhibition operating system for designing, curating, and live-operating a fictional avant-garde art biennale across a multi-building campus.

**Problem:** Designing a large-scale exhibition involves dozens of interlocking constraints — spatial, environmental, logistical, narrative, budgetary, and accessibility-related — that are impossible to hold in one's head. Traditional tools (spreadsheets, floor plans, schedules) fragment the picture and hide cascading consequences.

**Unique angle:** ORPHEUM treats exhibition design as a *system simulation* with real constraint validation, narrative scoring, crowd-flow modeling, and live incident response — wrapped in a cinematic, world-class visual experience that feels like entering an art machine, not opening a spreadsheet.

**Why it matters:** This is a showcase/demo product — a stress test of dense interlocking logic with visually ambitious UX. The value is in the experience: seeing how decisions cascade across curation, operations, budget, accessibility, and visitor satisfaction in real time.

---

## 2. TARGET USER

**Primary user:** A creative/operational professional (or curious explorer) who wants to experience the complexity of curating and operating a large-scale exhibition through an immersive simulation.

**Context:** The user opens localhost, selects a scenario, picks a role, and immediately enters a world full of pre-seeded problems to solve — rooms over capacity, double-booked performances, broken accessibility routes, budget overruns.

**Pain point (simulated):** The exhibition has problems. The user must fix, optimize, and operate it — making tradeoffs between artistic vision, visitor experience, accessibility, safety, and budget.

**Desired outcome:** A high-scoring exhibition where narrative coherence, visitor satisfaction, operational readiness, and accessibility quality are all balanced — demonstrated through a comprehensive postmortem.

---

## 3. UNIT ECONOMICS

**Not applicable for MVP.** This is a local-only demo product with no monetization, payments, or subscription model. All data is seeded and persisted locally.

---

## 4. USER ROLES & PERMISSIONS

No authentication. Roles are switched via UI toggle. All roles share the same app state. Role switching changes: default landing route, sidebar order, pinned widgets, highlighted warnings, and recommended actions.

### Creative Director
- **Sees first:** Narrative arc, emotional pacing, aesthetic coherence, signature moments
- **Default route:** `/narrative`
- **Pinned:** Artistic Coherence score, Narrative Flow score
- **Highlighted warnings:** Tonal clashes, narrative dead ends, monotony penalties

### Head Curator
- **Sees first:** Artworks, artists, room fit, interpretive sequencing, loan conditions
- **Default route:** `/collection`
- **Pinned:** Collection assignment coverage, adjacency conflicts
- **Highlighted warnings:** Unassigned works, constraint violations, prohibited adjacencies

### Operations Producer
- **Sees first:** Logistics, staffing, install dependencies, equipment, incident readiness
- **Default route:** `/operations`
- **Pinned:** Operational Readiness score, blocked tasks, fatigue risks
- **Highlighted warnings:** Overdue tasks, understaffed tasks, dependency chains

### Accessibility Lead
- **Sees first:** Access pathways, sensory safety, seating, captions, route inclusivity
- **Default route:** `/compliance`
- **Pinned:** Accessibility Quality score, barrier-free route completeness
- **Highlighted warnings:** Broken accessible routes, missing captions/transcripts, sensory overload zones

### Executive Director
- **Sees first:** Master score summary, budget health, risk exposure, opening readiness
- **Default route:** `/atlas`
- **Pinned:** All master score categories, budget variance, contingency remaining
- **Highlighted warnings:** Critical overruns, safety violations, low overall readiness

---

## 5. CORE WORKFLOWS

### Workflow 1: Enter the World
1. User opens localhost → cinematic intro sequence plays
2. User selects one of 3 scenarios (Midnight Bloom / Machine Cathedral / Salt Memory)
3. User selects a role (Creative Director / Head Curator / Operations Producer / Accessibility Lead / Executive Director)
4. App loads seeded scenario data into state
5. User lands on their role's default route with live status summary and pre-seeded problems visible

### Workflow 2: Fix a Broken Exhibition
1. User sees dashboard warnings: rooms over capacity, double-booked performances, invalid climate assignments, broken access routes, budget overruns
2. User clicks a warning to navigate to the affected entity
3. User inspects the constraint violation details
4. User makes an adjustment (reassign work, reschedule event, reallocate budget)
5. System validates the change and shows cascading impacts across 3+ downstream surfaces
6. Scores update in real time on the score ribbon

### Workflow 3: Curate and Assign
1. User opens `/collection` → browses artworks with metadata, constraints, emotional tone
2. User opens `/spaces` → sees room planner with constraint profiles
3. User drags a work into a room (or assigns via detail panel)
4. System runs room-work assignment validation (16+ constraint checks)
5. Result: Valid / Valid with warnings / Blocked with reasons
6. On commit: scores, narrative, crowd flow, and budget all update

### Workflow 4: Build Narrative Arc
1. User opens `/narrative` → sees 5-chapter emotional arc target (Invitation → Drift → Escalation → Fracture → Release)
2. User assigns works to chapters and sequences rooms along visitor routes
3. System scores narrative coherence: chapter order, intensity curve, theme continuity, tonal repetition penalties, abruptness penalties, intentional rupture bonuses
4. User iterates until narrative flow score improves

### Workflow 5: Schedule Opening Night
1. User opens `/program` → timeline view with events, setup, teardown blocks
2. User places performances and activations on the timeline
3. System checks: room overlaps, artist blackouts, performer rest, shared equipment, staff double-bookings, setup/teardown overlap, sound conflicts, capacity spikes
4. Conflicts shown as soft warnings or hard blocks
5. System auto-suggests alternatives where possible
6. User resolves conflicts → crowd flow and staffing update

### Workflow 6: Simulate and Respond to Incidents
1. User enters `/simulate` → selects Live mode
2. Time advances (1x / 4x / jump to next event)
3. System generates incidents from existing conditions (not random): queue spills, power overloads, performer delays, humidity spikes, accessibility complaints, etc.
4. Incident panel presents 2-4 response choices per incident
5. Each choice cascades: budget, satisfaction, readiness, compliance, staff fatigue, narrative integrity all shift
6. Simulation runs until end-of-night

### Workflow 7: Postmortem Review
1. User opens `/postmortem` after simulation completes
2. Sees: final master scores across all 9 categories, heatmaps, route outcomes, incident log, cohort satisfaction breakdown
3. Editorial-style analysis: what helped, what hurt, recommendations
4. Option to reset scenario and try again, or export state

---

## 6. DATA MODEL SKETCH

- A **Scenario** contains Pavilions, Artworks, Artists, Staff, Events, Budget Items, Visitor Cohorts, and Incident Templates
- A **Pavilion** has many Rooms and connects to other Pavilions via paths
- A **Room** belongs to a Pavilion and has environmental constraints (power, humidity, temperature, sound isolation, floor load, rigging, etc.)
- A **Room** has many assigned Artworks/Installations
- An **Artwork/Installation** belongs to an Artist and has physical requirements, environmental tolerances, emotional metadata, and adjacency rules
- An **Artist** has many Artworks and has contract constraints (blackout periods, rest requirements, exclusivity clauses)
- An **Event/Activation** is scheduled in a Room, linked to Artworks, and has time windows (setup → live → teardown)
- A **Staff** member has skills, certifications, availability, and fatigue tracking; is assigned to Tasks
- A **Task** has dependencies on other Tasks, is linked to a Room and/or Artwork, has time constraints and status
- A **Budget Item** tracks planned/committed/actual spend, links to any entity, has criticality rating
- A **Visitor Cohort** has behavioral preferences (dwell time, queue tolerance, noise sensitivity, route bias, accessibility needs) and satisfaction weights
- An **Incident** has trigger conditions derived from system state, affects Rooms and Artworks, offers response options with downstream effects across multiple systems
- **Scores** are computed from system state across 9 categories, updated in real time

### Key Relationships
- Room ↔ Room: adjacency graph (affects sound bleed, scent bleed, narrative sequence, evacuation)
- Artwork → Room: assignment with 16+ constraint validations
- Artwork ↔ Artwork: prohibited/preferred adjacencies
- Event → Room + Staff + Artwork: scheduling with conflict detection
- Task → Task: dependency chains
- Incident → trigger conditions from Room state, Event state, Crowd state
- Visitor Cohort → Route through Room graph, scored against Narrative arc

---

## 7. NON-FUNCTIONAL REQUIREMENTS

- **Performance:** App must feel responsive on localhost. Route transitions < 300ms perceived. Score recalculations should not block UI. Simulation tick processing should not drop frames.
- **Accessibility:** Reduced motion toggle. Keyboard navigable. Focus indicators. WCAG AA contrast on all text. Screen-reader friendly score summaries.
- **SEO:** Not applicable (local-only app).
- **Desktop-first:** Designed for desktop viewports (1280px+). No mobile layout required for MVP.
- **Browser support:** Modern Chrome/Firefox/Safari. No IE/Edge legacy.
- **Data volume:** 30+ artworks, 15+ rooms, 12+ events, 20+ staff/tasks, 10+ incident types per scenario. 3 full scenarios.

---

## 8. MVP SCOPE BOUNDARY

### IN SCOPE

1. **Cinematic landing and scenario selection** — opening sequence, 3 scenario cards, role picker
2. **Global shell** — floating nav, command palette, scenario/role switcher, score ribbon, view mode switch (Curate/Operate/Simulate), reset button, ambient status strip
3. **Campus atlas** (`/atlas`) — interactive spatial map of pavilions and rooms, zoom-to-room, status overlays
4. **Collection browser** (`/collection`) — artwork/artist grid with filtering, detail modals with full metadata
5. **Room planner** (`/spaces`) — room cards with constraint profiles, drag-drop artwork assignment, 16-point constraint validation (valid / warning / blocked)
6. **Narrative arc builder** (`/narrative`) — 5-chapter emotional arc, work-to-chapter assignment, route sequencing, narrative coherence scoring
7. **Program timeline** (`/program`) — event scheduling, conflict detection (room overlaps, artist blackouts, crew conflicts, sound conflicts, capacity spikes), auto-suggest alternatives
8. **Operations dashboard** (`/operations`) — task dependency tracking, blocked/overdue/understaffed surfacing, readiness scoring by pavilion, staff fatigue monitoring
9. **Finance view** (`/finance`) — budget planner with planned/committed/actual/contingency, cascading cost impacts from operational decisions
10. **Compliance view** (`/compliance`) — accessibility scoring, safety checks, climate/conservation monitoring, egress capacity, crowd-risk assessment
11. **Simulation engine** (`/simulate`) — planning/preview/live modes, time controls (pause/1x/4x/jump), deterministic incident generation from system state, incident response with cascading consequences
12. **Postmortem** (`/postmortem`) — final scores across 9 categories, heatmaps, route outcomes, incident log, editorial analysis
13. **Settings** (`/settings`) — reduced motion toggle, seed reset, export/import state as JSON, theme options
14. **Scoring system** — 9 master score categories computed from live state: Artistic Coherence, Narrative Flow, Visitor Satisfaction, Accessibility Quality, Operational Readiness, Budget Health, Safety & Compliance, Conservation Integrity, Opening Night Prestige
15. **Role switching** — 5 roles that change default route, sidebar order, pinned widgets, highlighted warnings, recommended actions
16. **Seed data** — 3 complete scenarios (Midnight Bloom, Machine Cathedral, Salt Memory) each with pavilions, rooms, artworks, artists, staff, events, starting conflicts, visitor cohorts, incident templates
17. **Local persistence** — Zustand + localStorage/IndexedDB, autosave, manual snapshot, reset to seed, export/import JSON
18. **Adjacency logic** — room graph with sound bleed, scent bleed, narrative sequence, visitor route continuity, evacuation complexity calculations
19. **Visitor flow simulation** — cohort-based crowd modeling with per-room occupancy over time, wait times, congestion hotspots, satisfaction by cohort
20. **Live incident engine** — condition-driven incident generation (not random), 2-4 response choices per incident, multi-system consequence cascading
21. **Room-work constraint validation** — 16+ checks: floor area, wall space, floor load, ceiling height, rigging, power, light, humidity, temperature, sound, scent, security, seating, accessibility, prohibited adjacency, narrative chapter
22. **Scheduling conflict detection** — overlapping rooms, artist blackouts, performer rest, shared equipment, staff double-booking, setup/teardown overlap, sound conflict, capacity spikes
23. **Budget cascading** — room reassignment affects install cost, seating changes affect accessibility + cost, hour extensions affect staffing cost, equipment additions affect contingency
24. **Accessibility as first-class system** — wheelchair route continuity, lift dependence, seating, captions/transcripts, tactile alternatives, sensory overload, quiet escape proximity, parallel access route experience viewer
25. **Conservation & compliance logic** — climate mismatch, insurance adequacy, security exposure, egress capacity, fire lanes, crowd crush risk, humidity/light violations, scent contamination, thermal stress

### OUT OF SCOPE (deferred beyond MVP)

- Authentication / user accounts
- External API integrations (Supabase, Stripe, email, maps)
- Mobile-responsive layouts
- Dark/light theme toggle (dark only for MVP)
- Ambient audio / soundscapes
- Curator notes / editorial annotations
- Snapshot comparison (side-by-side)
- Easter eggs in art detail views
- "Director review" AI prose critique mode
- Print/export exhibition book
- Multi-user collaboration
- Real-time data sync
- Undo/redo history (beyond reset-to-seed)
- Drag-and-drop on the atlas map itself (room inspector opens via click)
- Custom scenario creation (only 3 pre-built)

---

## INTERNAL CONSISTENCY AUDIT

Cross-referencing MVP Scope (Section 8) against Workflows (Section 5) and Data Model (Section 6):

| Entity/Concept | Referenced In | Scope Status |
|---|---|---|
| Scenario | Workflow 1, Data Model | IN SCOPE (#16) |
| Pavilion | Workflow 1, Data Model | IN SCOPE (#3, #16) |
| Room | Workflows 2-5, Data Model | IN SCOPE (#3, #5, #18) |
| Artwork/Installation | Workflows 2-4, Data Model | IN SCOPE (#4, #5, #21) |
| Artist | Workflow 3, Data Model | IN SCOPE (#4, #16) |
| Event/Activation | Workflow 5, Data Model | IN SCOPE (#7, #22) |
| Staff | Workflow 5, Data Model | IN SCOPE (#8, #16) |
| Task | Data Model | IN SCOPE (#8) |
| Budget Item | Workflow 2, Data Model | IN SCOPE (#9, #23) |
| Visitor Cohort | Workflow 6, Data Model | IN SCOPE (#19) |
| Incident | Workflow 6, Data Model | IN SCOPE (#11, #20) |
| Scores (9 categories) | Workflows 2-7 | IN SCOPE (#14) |
| Role switching | Workflow 1 | IN SCOPE (#15) |
| Command palette | Shell | IN SCOPE (#2) |
| View modes (Curate/Operate/Simulate) | Shell | IN SCOPE (#2) |
| Local persistence | Workflow 7 | IN SCOPE (#17) |
| Adjacency graph | Workflows 3-4, Data Model | IN SCOPE (#18) |
| Constraint validation (16 checks) | Workflow 3, Data Model | IN SCOPE (#21) |
| Narrative arc (5 chapters) | Workflow 4 | IN SCOPE (#6) |
| Crowd simulation | Workflow 6 | IN SCOPE (#19) |
| Postmortem analytics | Workflow 7 | IN SCOPE (#12) |

**Result: All entities, actions, and systems referenced in workflows and data model are mapped to IN SCOPE items. No gaps detected.**
