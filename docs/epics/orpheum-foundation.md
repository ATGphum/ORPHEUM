# EPIC 1: FOUNDATION

**Macro-objective:** Build the app shell, data layer, seed scenarios, persistence system, and cinematic entry flow — everything the other epics depend on.

## Scope Items Delivered
- #1 Cinematic landing and scenario selection
- #2 Global shell (nav, command palette, role/scenario switcher, score ribbon, view modes, reset)
- #15 Role switching (5 roles with emphasis changes)
- #16 Seed data (3 complete scenarios with all entity types)
- #17 Local persistence (Zustand + localStorage, autosave, snapshot, reset, export/import)

## Domain Checklist

- [x] `/architect data-layer` — SHIPPED — TypeScript types for all 12 entity types, Zustand store architecture, seed data structure, localStorage persistence layer, reset/export/import utilities
- [>] `/architect seed-scenarios` — 3 complete scenario datasets (Midnight Bloom, Machine Cathedral, Salt Memory) with 30+ artworks, 15+ rooms, 4-5 pavilions, 12+ events, 20+ staff, 10+ incident templates, visitor cohorts, starting conflicts per scenario
- [x] `/architect app-shell` — SHIPPED — Next.js App Router layout, global shell (floating nav, sidebar, score ribbon, ambient status strip), command palette, scenario/role/view-mode switchers, theme setup, font loading, Tailwind config application
- [x] `/architect landing-experience` — SHIPPED — Cinematic opening sequence, scenario selection cards, role picker, entry transition into atlas, reduced motion support
