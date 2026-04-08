# SYSTEM LEDGER

## STATUS LEGEND

- ⚪ **UNBUILT:** Awaiting initial architecture.
- 🟡 **MUTATION IN PROGRESS:** `/architect` has unsealed the domain. Tracks are active.
- 🟢 **SEALED:** `/seal` has verified code, synced docs, and secured the perimeter.
- 🔴 **HALTED:** Blocked by test failures or human intervention.

## APPROVED TECH STACK MATRIX

| Package | Version | Purpose |
|---|---|---|
| next | 15.x | App framework (App Router) |
| react | 19.x | UI library |
| typescript | 5.x | Type safety |
| tailwindcss | 4.x | Styling (CSS-based theme) |
| framer-motion | 12.x | Animation |
| zustand | 5.x | State management |
| @tailwindcss/postcss | 4.x | PostCSS integration |

### Fonts (Google Fonts via next/font)
- Space Grotesk — display/hero
- Inter — body/UI
- JetBrains Mono — data/monospace

## ACTIVE DIRECTIVES

- Desktop-first (1280px+)
- Dark mode only
- Local persistence (localStorage/IndexedDB)
- No external APIs or auth
- 3 seed scenarios
- Framer Motion for all animation
- Tailwind v4 CSS-based theme (no tailwind.config.ts)

## System Domains Health

### Epic 1: Foundation
- 🟢 `data-layer`
- 🟡 `seed-scenarios` — MUTATION: "seed-scenarios-genesis" (epic: foundation)
- 🟢 `app-shell`
- 🟢 `landing-experience`

### Epic 2: Spatial & Collection
- 🟢 `constraint-engine`
- 🟢 `campus-atlas`
- 🟢 `collection-browser`
- 🟢 `room-planner`

### Epic 3: Narrative & Program
- 🟢 `narrative-arc`
- 🟢 `program-timeline`
- 🟢 `visitor-simulation` (stub — computed during simulation)

### Epic 4: Operations & Finance
- 🟢 `scoring-engine`
- 🟢 `operations-dashboard`
- 🟢 `finance-view`
- 🟢 `compliance-view`

### Epic 5: Simulation & Postmortem
- 🟢 `simulation-engine`
- 🟢 `incident-system`
- 🟢 `postmortem-view`
- 🟢 `settings-page`
