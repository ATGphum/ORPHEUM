# EPIC 2: SPATIAL & COLLECTION

**Macro-objective:** Build the campus atlas, collection browser, room planner with drag-drop assignment, and the core constraint validation engine that governs all room-work relationships.

## Scope Items Delivered
- #3 Campus atlas (`/atlas`)
- #4 Collection browser (`/collection`)
- #5 Room planner (`/spaces`)
- #18 Adjacency logic (room graph, sound/scent bleed, narrative sequence, evacuation)
- #21 Room-work constraint validation (16 checks)

## Domain Checklist

- [ ] `/architect constraint-engine` — Room-work validation engine (16+ checks: floor area, wall space, floor load, ceiling, rigging, power, light, humidity, temperature, sound, scent, security, seating, accessibility, prohibited adjacency, narrative chapter), adjacency graph logic (sound bleed, scent bleed, visitor route continuity), validation result types (valid / warning / blocked with reasons)
- [ ] `/architect campus-atlas` — Interactive pavilion map (SVG-based), zoom-to-pavilion, zoom-to-room, status overlays (occupancy, issues, health), room connection paths, atmospheric visual treatment, pavilion detail panels
- [ ] `/architect collection-browser` — Artwork/artist grid with filtering (type, theme, tone, energy, status), artwork detail modal with full metadata (constraints, emotional tone, adjacency rules, conservation requirements), artist profile view, assignment status indicators
- [ ] `/architect room-planner` — Room cards with constraint profiles, drag-drop artwork assignment (dnd-kit), live constraint validation on drop, warning/blocked feedback, room inspector side panel (constraints, assigned works, environment profile, capacity forecast, access profile, issues, quick actions)
