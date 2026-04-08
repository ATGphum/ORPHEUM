# EPIC 5: SIMULATION & POSTMORTEM

**Macro-objective:** Build the live simulation engine with time controls, deterministic incident generation, incident response system, postmortem analytics, and settings page — the culmination that ties all systems together.

## Scope Items Delivered
- #11 Simulation engine (`/simulate`) with planning/preview/live modes and time controls
- #12 Postmortem (`/postmortem`) with final scores, heatmaps, editorial analysis
- #13 Settings (`/settings`) with motion toggle, reset, export/import
- #20 Live incident engine (condition-driven, 2-4 response choices, multi-system cascading)

## Domain Checklist

- [ ] `/architect simulation-engine` — Three modes (Planning/Preview/Live), time controls (pause/1x/4x/jump to next event), simulation tick loop, state snapshot per tick, deterministic incident generation from system conditions (not random), live occupancy tracking, room health state updates, staff fatigue progression, budget shift tracking
- [ ] `/architect incident-system` — Incident templates per scenario (10+ types: queue spill, power overload, performer delay, humidity spike, projector failure, accessibility complaint, scent trigger, lost child, VIP bottleneck, broken seating, artist approval revoked, sound bleed, lift outage), trigger condition evaluation against current state, 2-4 response options per incident, multi-system consequence cascading (budget, satisfaction, readiness, compliance, fatigue, narrative integrity), incident feed UI
- [ ] `/architect postmortem-view` — Final master scores across 9 categories, per-room heatmaps (occupancy, satisfaction, incidents), route outcome visualization, incident log with decision audit trail, cohort satisfaction breakdown, editorial-style analysis (what helped / what hurt / recommendations), reset-or-retry flow
- [ ] `/architect settings-page` — Reduced motion toggle, seed reset confirmation, manual save/load snapshots, export/import state as JSON, scenario duplicate, recent decisions log, theme options placeholder
