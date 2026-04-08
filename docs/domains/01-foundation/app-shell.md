# DOMAIN: app-shell

## DOMAIN PURPOSE

Global application shell: persistent layout with floating nav, collapsible sidebar, score ribbon, command palette, scenario/role/view-mode switchers, ambient status strip, and route structure for all pages.

## COMPONENTS

| File | Purpose |
|---|---|
| `src/app/layout.tsx` | Root layout — hydration, font loading, global providers |
| `src/app/(shell)/layout.tsx` | Shell layout — sidebar, topbar, score ribbon wrapping all app routes |
| `src/app/(shell)/atlas/page.tsx` | Atlas route placeholder |
| `src/app/(shell)/collection/page.tsx` | Collection route placeholder |
| `src/app/(shell)/spaces/page.tsx` | Spaces route placeholder |
| `src/app/(shell)/narrative/page.tsx` | Narrative route placeholder |
| `src/app/(shell)/program/page.tsx` | Program route placeholder |
| `src/app/(shell)/operations/page.tsx` | Operations route placeholder |
| `src/app/(shell)/finance/page.tsx` | Finance route placeholder |
| `src/app/(shell)/compliance/page.tsx` | Compliance route placeholder |
| `src/app/(shell)/simulate/page.tsx` | Simulate route placeholder |
| `src/app/(shell)/postmortem/page.tsx` | Postmortem route placeholder |
| `src/app/(shell)/settings/page.tsx` | Settings route placeholder |
| `src/components/shell/topbar.tsx` | Floating top navigation bar |
| `src/components/shell/sidebar.tsx` | Collapsible sidebar with role-aware nav ordering |
| `src/components/shell/score-ribbon.tsx` | Live score display strip |
| `src/components/shell/command-palette.tsx` | Command palette modal (Cmd+K) |
| `src/components/shell/role-switcher.tsx` | Role switcher dropdown |
| `src/components/shell/scenario-switcher.tsx` | Scenario switcher |
| `src/components/shell/view-mode-switcher.tsx` | Curate/Operate/Simulate toggle |
| `src/components/shell/status-strip.tsx` | Ambient status strip (time, warnings count) |
| `src/components/providers.tsx` | Client-side providers (store hydration, motion config) |
