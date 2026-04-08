# EPIC 3: NARRATIVE & PROGRAM

**Macro-objective:** Build the narrative arc composer, program timeline scheduler, scheduling conflict engine, and visitor flow simulation — the creative and temporal planning tools.

## Scope Items Delivered
- #6 Narrative arc builder (`/narrative`)
- #7 Program timeline (`/program`)
- #19 Visitor flow simulation (cohort-based crowd modeling)
- #22 Scheduling conflict detection

## Domain Checklist

- [ ] `/architect narrative-arc` — 5-chapter emotional arc editor (Invitation → Drift → Escalation → Fracture → Release), work-to-chapter assignment, route sequencing across rooms, narrative coherence scoring (chapter order, intensity curve, theme continuity, tonal repetition penalties, abruptness penalties, intentional rupture bonus), visual route diagram with glowing chapter paths
- [ ] `/architect program-timeline` — Timeline scheduler for events/activations, drag-to-schedule, setup/teardown block visualization, conflict detection (room overlaps, artist blackouts, performer rest, shared equipment, staff double-booking, setup/teardown overlap, sound conflicts, capacity spikes), soft warning vs hard block display, auto-suggest alternative slots
- [ ] `/architect visitor-simulation` — Cohort behavior modeling (critics, families, elders, VIPs, neurodivergent-sensitive), per-room occupancy over time, wait times, congestion hotspots, abandoned routes, missed signature works, satisfaction by cohort, route graph traversal with dwell time + queue tolerance + accessibility constraints
