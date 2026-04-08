# DOMAIN: data-layer

## DOMAIN PURPOSE

Core TypeScript type definitions for all 12 entity types, Zustand store architecture with sliced state, localStorage persistence middleware, and utility functions for reset/export/import. This is the foundation every other domain reads from and writes to.

## COMPONENTS

| File | Purpose |
|---|---|
| `src/types/entities.ts` | All entity type definitions (Pavilion, Room, Artwork, Artist, Event, Staff, Task, BudgetItem, VisitorCohort, Incident, Score) |
| `src/types/scenario.ts` | Scenario type (aggregates all entities), ScenarioMeta, ViewMode, Role enums |
| `src/types/enums.ts` | Shared enums/literals: artwork types, tone tags, chapter tags, severity levels, task status, incident types, role types, view modes |
| `src/store/index.ts` | Root Zustand store combining all slices, persistence middleware |
| `src/store/slices/scenario-slice.ts` | Active scenario state, scenario loading, scenario switching |
| `src/store/slices/ui-slice.ts` | Role, view mode, reduced motion, sidebar state, command palette state |
| `src/store/slices/simulation-slice.ts` | Simulation mode, time state, tick counter, incident queue (stub — populated in Epic 5) |
| `src/store/persistence.ts` | localStorage middleware, autosave, manual snapshot save/load, export/import JSON |
| `src/lib/utils.ts` | Utility helpers: ID generation, deep clone, date formatting |

## CONTEXT & DECISIONS

- **Single Zustand store with slices** rather than multiple stores. All entity data lives under `scenario` slice keyed by entity type. This keeps cross-entity operations (e.g., assigning artwork to room touches Room, Artwork, Score, Budget) atomic.
- **Persistence via Zustand `persist` middleware** with localStorage. Autosave on every state change with debounce. Manual snapshots stored as named entries. Export/import as full JSON blob.
- **Simulation slice is a stub** — just the type shape and initial state. Epic 5 fills in the tick loop and incident engine.
- **No IndexedDB for MVP** — localStorage is sufficient for 3 scenarios of seeded data. Can migrate later if size becomes an issue.

## DOWNSTREAM CONSUMERS

Every domain in Epics 2-5 reads from and writes to the store defined here. Type definitions are imported by all `src/` code.

