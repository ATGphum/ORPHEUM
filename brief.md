Here’s a brief built specifically to stress-test a one-shot app builder.

## App concept

**ORPHEUM** — a local-first **immersive exhibition operating system** for a fictional avant-garde art biennale.

The user is not just browsing a dashboard. They are **curating, spatially designing, programming, staffing, budgeting, stress-testing, and live-operating** a surreal multi-building exhibition campus filled with installations, performances, visitor cohorts, loaned artworks, environmental constraints, and unfolding incidents.

It should feel like:

**fashion-house show control software × sci-fi museum atlas × cinematic art installation**

This is a perfect fit for design-first execution because the subject matter naturally supports:

- spatial maps
- glowing atmospheric UI
- narrative transitions
- kinetic typography
- timeline choreography
- emotional heatmaps
- layered ambient motion
- dreamlike visual identity

And it is perfect for complex logic because exhibitions have naturally rich dependencies:

- room constraints
- power, climate, and acoustic limits
- staffing and setup dependencies
- accessibility requirements
- narrative sequencing
- crowd-flow modeling
- budget tradeoffs
- live incident management

---

> Build a **Next.js app** called **ORPHEUM**. It is a **local-only, no-integrations, no-auth-required immersive exhibition operating system** for a fictional multi-venue art biennale. The app must run beautifully on localhost with seeded data and fully testable user flows.
>
> The design should be **design-first and visually extraordinary**: cinematic dark luxury, immersive gradients, layered glass, liquid motion, parallax depth, oversized typography, atmospheric particles/noise, shared-layout transitions, scroll choreography, motion-rich modals, and tactile controls. It should feel like a world-class experimental brand experience rather than a SaaS dashboard.
>
> The app must include **very deep business logic** across curation, room planning, environmental constraints, narrative flow design, scheduling, staffing, budgeting, compliance, crowd simulation, and live incident response.
>
> There must be **no external integrations**. Use seeded local JSON/TS data and persist user actions in localStorage or IndexedDB. Include a reset-to-seed button and 3 prebuilt demo scenarios.
>
> Use **Next.js App Router + TypeScript + Tailwind + Framer Motion**. Use charts/maps/timelines built in-app. No external APIs.
>
> The app must include a highly polished shell, command palette, immersive landing flow, multiple complex routes, role switching, scenario switching, simulation mode, and post-event scoring.
>
> Prioritize **beautiful design first**, but ensure all interactions are real and stateful, not fake static screens.

---

# Product vision

ORPHEUM is a fictional operating system used by a cultural institution to design and operate a high-concept exhibition across several pavilions.

The user can:

- choose a scenario
- inspect the campus atlas
- assign artworks/installations to rooms
- build the intended emotional narrative arc
- schedule performances and timed activations
- manage crew and installation dependencies
- monitor budget and compliance
- simulate visitor flow and operational risk
- respond to incidents during “live opening night”
- review the outcome with detailed scoring and postmortem insights

Everything is local and simulated. The point is not realism to industry standards. The point is **dense interlocking logic with visually ambitious UX**.

---

# Core design direction

## Mood

Dark, luminous, elegant, speculative, sensorial.

Not corporate. Not generic glassmorphism. Not startup dashboard.

Think:

- obsidian backgrounds
- milky translucent surfaces
- deep violets, cold silver, ember orange accents
- subtle grain/noise
- slow breathing gradients
- thin glowing connector lines
- giant editorial typography
- layered depth and masked reveals

## Animation language

The app should push motion hard.

Use:

- shared element transitions between cards, rooms, works, and timelines
- spring physics with weight
- route transitions that feel cinematic, not utilitarian
- hover magnetism
- cursor-reactive glows
- panel reveals with blur-to-focus
- constellation lines that animate between related entities
- timeline scrubber motion
- morphing chips and segmented controls
- staggered data reveals
- environmental overlays that “pulse” when risk rises
- opening sequence that feels like entering an art machine

Also include:

- **reduced motion toggle**
- motion never blocks usability
- all core flows remain fast and readable

## Visual centerpiece

The home experience should be a **living campus atlas**.

Imagine 4–5 pavilions floating in a dreamlike field, connected by glowing paths. Clicking a pavilion zooms into a room map. Clicking a room opens its constraints, assigned work, traffic forecast, and issues.

This one screen alone can show off:

- spatial navigation
- transitions
- overlays
- status density
- high-end art direction

---

# Technical constraints

- **Next.js App Router**
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- local state with Zustand or Context
- persistence in **localStorage or IndexedDB**
- all data seeded locally
- no auth provider
- no database required
- no APIs
- no email, payments, maps, or third-party services

Optional but allowed:

- lightweight SVG-based diagrams
- canvas/SVG background effects
- dnd-kit for drag/drop room assignment
- recharts or custom charts
- a minimal command palette

---

# App structure

## Global shell

Persistent shell with:

- floating top nav
- left-side mini atlas toggle
- command palette
- scenario switcher
- role switcher
- score widget
- ambient time/status strip
- reset demo data button
- view mode switch: `Curate / Operate / Simulate`

## Suggested routes

### `/`

Cinematic landing / scenario selection

### `/atlas`

Interactive exhibition campus map

### `/collection`

All artworks, artists, installations, loans, and media requirements

### `/spaces`

Room planner with drag/drop assignment and constraint inspector

### `/narrative`

Narrative arc builder for visitor journeys and emotional sequencing

### `/program`

Timeline scheduler for performances, activations, talks, and timed lighting/sound events

### `/operations`

Crew, setup tasks, dependencies, equipment, incidents, service readiness

### `/finance`

Budget planner, line items, overruns, scenario tradeoffs

### `/compliance`

Accessibility, safety, climate, insurance, crowd-risk, egress issues

### `/simulate`

Run opening night / public day simulations and respond to incidents

### `/postmortem`

Outcome scoring, cohort satisfaction, operational summary, recommendations

### `/settings`

Motion toggle, seed reset, import/export local state, theme options

---

# Roles

No real auth needed. Just allow switching roles from the UI. Role switching changes emphasis, controls, and recommended actions.

## Roles

### Creative Director

Sees narrative, emotion, aesthetics, signature moments first.

### Head Curator

Sees works, artists, room fit, interpretive sequencing.

### Operations Producer

Sees logistics, staffing, install dependencies, incident readiness.

### Accessibility Lead

Sees access pathways, sensory safety, seating, captions, route inclusivity.

### Executive Director

Sees score summary, budget, risk exposure, opening-readiness.

The same app state is shared, but role switching changes:

- default landing route
- sidebar order
- pinned widgets
- highlighted warnings
- recommended actions

---

# Seed scenarios

Include 3 polished scenarios.

## 1. Midnight Bloom

A soft, dreamlike exhibition with scent works, projection, quiet performances, and delicate paper installations.

Interesting constraints:

- scent contamination
- humidity control
- low-light wayfinding
- fragile wall works
- quiet acoustic bleed

## 2. Machine Cathedral

A brutalist, high-energy show with kinetic sculptures, loud sound pieces, heavy rigging, and timed lighting programs.

Interesting constraints:

- floor load
- power circuits
- sound bleed
- queue congestion
- heat generation
- safety perimeter needs

## 3. Salt Memory

A reflective, archival, oceanic exhibition blending oral histories, video rooms, salt-sensitive materials, and meditative pacing.

Interesting constraints:

- humidity conflicts
- seating demand
- captioning requirements
- emotional pacing
- long dwell-time traffic jams

Each scenario should feel visually distinct and come preloaded with:

- pavilions
- rooms
- artworks
- artists
- staff
- timed events
- starting conflicts
- optional “perfect score” possibilities

---

# Data model

Use rich seeded data so the app feels alive.

## Entities

### Pavilion

- id
- name
- theme
- visual motif
- opening hours
- connected pavilion ids

### Room

- id
- pavilionId
- name
- dimensions
- maxCapacity
- idealCapacity
- wallSpace
- floorLoad
- ceilingHeight
- riggingPoints
- availablePowerKw
- ambientLightMinMax
- humidityRange
- temperatureRange
- soundIsolation
- scentContainment
- seatingCapacity
- accessibleEntry
- elevatorAccess
- routeConnections
- evacuationPriority
- currentCondition
- assignedWorkIds
- issueIds

### Artwork / Installation

- id
- title
- artistId
- type (`wall`, `projection`, `sculpture`, `performance`, `sound`, `scent`, `archive`, `interactive`)
- theme tags
- emotional tone tags
- energyLevel (1–5)
- popularityForecast
- runtimeMinutes
- installHours
- deinstallHours
- crewRequired
- floorAreaRequired
- wallSpaceRequired
- minCeilingHeight
- riggingRequired
- powerRequiredKw
- preferredLightLevel
- maxNoiseTolerance
- emitsNoiseLevel
- emitsScentLevel
- humidityTolerance
- temperatureTolerance
- securityLevelNeeded
- insuranceValue
- accessibilityAssets (`captions`, `transcript`, `audioDescription`, `tactileModel`, `lowStimVersion`)
- prohibitedAdjacencies
- preferredAdjacencies
- chapterTag
- setupDependencies
- status

### Artist

- id
- name
- nationality
- bio
- contract notes
- blackout periods
- performance rest requirements
- exclusivity clauses
- sensitivity flags
- required approvals

### Event / Activation

- id
- title
- type
- roomId
- linkedWorkIds
- start
- end
- setupStart
- teardownEnd
- staffNeeded
- audienceExpected
- priority
- accessibilityNeeds
- noiseLevel
- specialEquipment
- riskLevel

### Staff

- id
- name
- role
- skills
- maxShiftHours
- fatigueScore
- certifications
- assignedTasks
- availability windows

### Task

- id
- category
- assignedStaffIds
- linkedRoomId
- linkedWorkId
- dependencyTaskIds
- earliestStart
- latestFinish
- estimatedHours
- status
- blockers

### Budget Item

- id
- category
- planned
- actual
- committed
- variance
- linkedEntityType
- linkedEntityId
- criticality

### Visitor Cohort

- id
- name
- preferences
- dwellTimeBias
- accessibilityNeeds
- routeBias
- toleranceForQueues
- sensitivityToNoise
- spendWeight
- satisfactionWeights

### Incident

- id
- type
- severity
- triggerConditions
- affectedRoomIds
- affectedWorkIds
- options
- downstreamEffects

---

# Primary business logic

This is where the app becomes a real stress test.

## 1. Room assignment logic

Users can drag works into rooms, but assignment must be validated.

A room-work assignment should check:

- floor area fit
- wall space fit
- floor load limit
- ceiling height sufficiency
- rigging availability
- power capacity
- light compatibility
- humidity compatibility
- temperature compatibility
- sound tolerance
- scent conflict
- security level
- seating needs
- accessibility adequacy
- prohibited adjacency conflicts
- narrative chapter mismatch
- install dependency readiness

Possible outcomes:

- valid
- valid with warnings
- blocked with reasons

Warnings should feel meaningful, like:

- “Accepted, but this increases queue spill risk by 18% during peak entry.”
- “Accepted, but nearby scent work degrades conservation score.”
- “Blocked: this installation exceeds Room A3’s available rigging points.”

## 2. Adjacency logic

Every room is connected in a graph.

Adjacency affects:

- narrative sequence
- sound bleed
- scent bleed
- visitor route continuity
- emotional pacing
- staff travel time
- evacuation complexity

Two loud works in adjacent low-isolation rooms should produce a conflict.
A contemplative archive room directly after a high-chaos kinetic chamber may reduce narrative coherence unless intentionally marked as “rupture”.

## 3. Narrative arc logic

The exhibition is not just a set of assigned works. It needs an emotional journey.

Each work has:

- tone
- intensity
- chapter tag
- thematic links

The user defines a target emotional arc across 5 chapters:

1. Invitation
2. Drift
3. Escalation
4. Fracture
5. Release

The system scores how well each visitor route matches that arc.

Factors:

- chapter order
- intensity curve
- theme continuity
- tonal repetition penalties
- abruptness penalties
- intentional rupture bonus if explicitly designed

## 4. Visitor flow simulation

Each cohort behaves differently.

Examples:

- Critics seek signature works and skip long queues
- Families prefer interactive rooms and shorter routes
- Elder visitors prefer seating, lower noise, clearer loops
- VIP guests prioritize premiere performances
- Neurodivergent-sensitive visitors avoid sensory overload

Simulation should estimate:

- room-by-room occupancy over time
- wait times
- congestion hotspots
- abandoned routes
- missed signature works
- satisfaction by cohort

Inputs:

- popularity of works
- event schedule spikes
- route graph
- dwell times
- room capacity
- queue tolerance
- accessibility constraints

## 5. Scheduling logic

Events and activations should have real conflicts.

Check:

- overlapping room bookings
- artist blackout periods
- performer rest windows
- shared equipment conflicts
- staff double-bookings
- setup/teardown overlap
- sound conflict with nearby rooms
- capacity spikes causing unsafe congestion
- VIP route collision with public peak

Allow:

- soft conflict warning
- hard block
- auto-suggest alternatives

## 6. Operations logic

Setup tasks depend on each other.

Examples:

- wall painting before hanging
- rigging before suspended sculpture load-in
- projector calibration before video install
- conservation check before loan sign-off
- accessibility signage before opening approval

Operations dashboard should surface:

- blocked tasks
- overdue tasks
- under-staffed tasks
- fatigue risks
- readiness score by pavilion

## 7. Budget logic

Budgets should not be cosmetic.

Track:

- planned
- committed
- actual
- contingency
- overrun risk

Actions should cascade:

- moving a work to a room with higher rigging needs increases install cost
- adding extra seating improves accessibility but costs money and floor area
- extending opening hours improves public reach but increases staffing cost
- adding a backup projector reduces risk but affects contingency

## 8. Accessibility logic

This should be a first-class system, not a checkbox.

Score:

- wheelchair route continuity
- lift/elevator dependence
- seating availability
- caption/transcript coverage
- tactile or low-stim alternatives
- sensory overload exposure
- quiet escape proximity
- queue accessibility
- lighting adequacy for wayfinding

A beautiful twist: show accessibility not only as compliance, but as a **parallel route experience**. Let the user inspect what the exhibition feels like for different access profiles.

## 9. Compliance and conservation logic

Track:

- climate mismatch
- insurance coverage adequacy
- high-value work security exposure
- emergency egress capacity
- fire lane obstruction
- crowd crush likelihood
- humidity/light violations
- scent contamination risk
- thermal stress on media equipment

## 10. Live incident engine

The simulation should generate incidents from existing conditions, not random nonsense.

Examples:

- queue spill blocks egress
- power circuit overload
- performer delay
- humidity spike threatens paper work
- projector failure
- accessibility complaint
- scent-trigger complaint
- lost child
- VIP route bottleneck
- broken seating
- artist approval revoked for wall text
- sound bleed ruins meditative piece
- lift outage affects accessible route

Each incident should offer 2–4 response choices.
Each choice changes multiple systems:

- budget
- satisfaction
- readiness
- compliance
- staff fatigue
- narrative integrity

---

# Scoring system

Have a live score ribbon visible throughout the app.

## Master score categories

- Artistic Coherence
- Narrative Flow
- Visitor Satisfaction
- Accessibility Quality
- Operational Readiness
- Budget Health
- Safety & Compliance
- Conservation Integrity
- Opening Night Prestige

## Example scoring logic

### Artistic Coherence

Increase when:

- adjacent works share intentional thematic bridges
- chapter sequence reads well
- signature works anchor pavilions well

Decrease when:

- repeated tones create monotony
- prohibited adjacencies occur
- important works are buried in dead-end routes

### Narrative Flow

Increase when:

- routes follow target chapter progression
- intensity curve feels deliberate
- transition spaces soften extremes

Decrease when:

- chaotic pacing
- abrupt thematic jumps without intent
- signature moments are missed

### Visitor Satisfaction

Weighted by cohort:

- queue length
- route completion
- comfort
- number of high-interest works seen
- event punctuality

### Accessibility Quality

Weighted by:

- barrier-free route completeness
- sensory alternatives
- seating/rest
- captions/transcripts
- low-stim options
- queue design

### Operational Readiness

Weighted by:

- completed tasks
- sufficient staffing
- low blocker count
- low fatigue
- equipment readiness

### Budget Health

Weighted by:

- remaining contingency
- variance
- critical overrun count

---

# Key user flows

## Flow 1: Enter the world

- User opens localhost app
- cinematic intro
- chooses one of 3 scenarios
- chooses a role
- lands in atlas view with a live status summary

## Flow 2: Fix a broken exhibition

The seeded scenario should already contain problems.
The user sees warnings like:

- one room over capacity
- one performance double-booked
- one key work placed in an invalid climate zone
- one access route broken
- one budget line overrunning

The user starts fixing issues immediately.

## Flow 3: Rebuild the curation

- open a work card
- inspect artist notes and constraints
- drag it to a different room
- see live impact on narrative, crowd flow, and cost
- commit the move
- watch scores update

## Flow 4: Build a better route for a cohort

- open “Elder Visitors” or “VIP Guests”
- inspect their route map
- re-sequence rooms or add soft guidance
- add rest points / quiet room access
- improve satisfaction and accessibility

## Flow 5: Schedule opening night

- place performances on the timeline
- see conflicts
- resolve shared crew and sound collisions
- review resulting crowd spikes

## Flow 6: Handle a live incident

- enter simulation mode
- time advances
- incident panel opens
- pick a response
- scores, budget, and staffing all shift
- continue until end-of-night summary

## Flow 7: Postmortem

- receive final score
- heatmaps
- route outcomes
- incident log
- what helped / what hurt
- option to reset or try again

---

# UI surfaces that should feel exceptional

## 1. Campus atlas

Hero surface. Spatial, dreamy, interactive.

## 2. Room inspector

A side panel with gorgeous density:

- constraints
- assigned works
- environment profile
- capacity forecast
- access profile
- issues
- quick actions

## 3. Work detail modal

Shared element transition from collection grid into a cinematic full-screen panel with:

- artwork metadata
- emotional tone
- conservation requirements
- adjacency preferences
- event tie-ins
- impact preview if moved

## 4. Narrative route composer

A path/flow editor that shows chapter sequencing across rooms like a glowing route diagram.

## 5. Program timeline

Dense but elegant. Layer events, setup, teardown, crew conflicts, crowd spikes.

## 6. Live control room

Feels like mission control for opening night:

- clock
- incident queue
- room statuses
- heatmap
- staff load
- active risk alerts

## 7. Postmortem

Beautiful editorial analytics. More art-book than dashboard.

---

# Seeded issues to guarantee complexity

Build in these starting conflicts so the user immediately sees depth:

### Midnight Bloom

- scent work placed next to archival paper room
- quiet chamber adjacent to loud projection corridor
- one accessible route depends entirely on a lift under maintenance
- one artist note forbids adjacency to commercial sponsor signage
- public queue blocks meditation room entrance

### Machine Cathedral

- one kinetic sculpture exceeds floor load in assigned room
- two headline performances need the same audio crew
- power draw exceeds pavilion circuit capacity at 8:00 PM
- VIP preview overlaps with unsafe crowd density peak
- one emergency egress narrows below threshold if queue barriers remain deployed

### Salt Memory

- humidity-sensitive salt works near warm projection wall
- transcript coverage incomplete for oral history room
- seating insufficient for long-dwell video piece
- emotional route is too flat and repetitive
- budget contingency nearly exhausted before public opening

---

# Simulation mechanics

Simulation should be deterministic enough to test.

## Modes

### Planning mode

Static editing and validation.

### Preview mode

Run a forecast without consequences.

### Live mode

Timed simulation with incidents and score shifts.

## Time controls

- pause
- 1x
- 4x
- jump to next event
- replay last 15 minutes in event log view

## Outputs

- live occupancy
- incident feed
- budget shifts
- staff fatigue changes
- room health state
- final score

---

# Recommended local persistence features

Since there are no integrations, make localhost feel rich.

Include:

- autosave
- manual “save snapshot”
- duplicate scenario
- reset to original seed
- export state as JSON
- import state from JSON
- recent decisions log

This makes the app feel like a real tool, not a toy.

---

# Interaction details that matter

- Every action should produce visible system consequences.
- Moving a work should update at least 3 downstream surfaces.
- Scheduling an event should ripple into staffing, crowd flow, and budget.
- Fixing accessibility should sometimes reduce capacity or cost more.
- Cutting budget should sometimes worsen narrative or satisfaction.
- Responding to incidents should never be purely cosmetic.

---

# Components to include

- cinematic loader
- command palette
- floating dock
- room graph / node map
- drag-and-drop assignment board
- timeline scheduler
- score ribbon
- issue stack
- split-view inspector
- heatmap overlay
- cohort filter chips
- scenario comparison cards
- version history drawer
- incident decision cards
- postmortem story cards

---

# Acceptance criteria

A good one-shot build should satisfy all of this:

## Design

- visually memorable from first screen
- route transitions feel premium
- consistent motion language
- dense but legible information
- beautiful dark mode polish
- no generic admin-template feeling

## Functionality

- all routes work
- seed scenarios load
- role switch changes emphasis
- room assignment validates correctly
- scheduling creates real conflicts
- simulation produces incidents
- scores update from decisions
- local persistence works
- reset works

## Logic

- at least 30+ seeded works
- at least 15+ rooms
- at least 12+ timed events
- at least 20+ staff/tasks
- at least 10+ incident types
- visible dependency logic
- clear tradeoffs between aesthetics, operations, access, and budget

---

# Nice extra touches

These would make it even better:

- ambient audio toggle with generated local soundscapes
- “curator notes” mode with editorial annotations on rooms
- compare two snapshots side by side
- hidden easter eggs in art detail views
- “director review” mode that critiques the plan in elegant prose
- stylized print/export preview for the final exhibition book

---

# What makes this a strong stress test

This app is ideal for a one-shot workflow because it combines:

- **brand-level visual ambition**
- **many surfaces and page types**
- **interdependent local state**
- **nontrivial validation logic**
- **simulation**
- **branching decision consequences**
- **rich seeded content**
- **multiple user lenses**
- **high demo value on localhost**
