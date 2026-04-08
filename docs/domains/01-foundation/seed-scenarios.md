# DOMAIN: seed-scenarios

## DOMAIN PURPOSE

Three complete pre-built exhibition scenarios with rich seed data: pavilions, rooms, artworks, artists, staff, events, tasks, budget items, visitor cohorts, incidents, and adjacency graphs. Each scenario has distinctive theming and pre-seeded problems.

## COMPONENTS

| File | Purpose |
|---|---|
| `src/data/scenarios/index.ts` | Scenario registry — exports all 3 scenarios by ID |
| `src/data/scenarios/midnight-bloom.ts` | Midnight Bloom scenario dataset |
| `src/data/scenarios/machine-cathedral.ts` | Machine Cathedral scenario dataset |
| `src/data/scenarios/salt-memory.ts` | Salt Memory scenario dataset |
| `src/data/scenarios/shared.ts` | Shared helper for building scenario data |

## CONTEXT & DECISIONS

- Each scenario targets the brief's minimums: 30+ artworks, 15+ rooms, 4-5 pavilions, 12+ events, 20+ staff, 10+ incidents
- Starting conflicts are hard-coded per the brief's specification for each scenario
- Adjacency edges are derived from room routeConnections
- Budget items include both healthy and overrunning line items
- Visitor cohorts cover: Critics, Families, Elder Visitors, VIP Guests, Neurodivergent-Sensitive

## DOWNSTREAM CONSUMERS

All domains from Epic 2 onwards consume this seed data via the store.
