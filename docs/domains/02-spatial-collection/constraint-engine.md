# DOMAIN: constraint-engine

## DOMAIN PURPOSE

Pure logic engine that validates room-work assignments against 16+ constraints and computes adjacency conflict analysis. No UI — consumed by room-planner and other domains.

## COMPONENTS

| File | Purpose |
|---|---|
| `src/lib/constraints/validate-assignment.ts` | Main validation function: room + artwork → ValidationResult |
| `src/lib/constraints/adjacency.ts` | Adjacency conflict detection between assigned works in connected rooms |
| `src/lib/constraints/checks.ts` | Individual constraint check functions |

## CONTEXT & DECISIONS

- Pure functions, no store dependency — takes entities as parameters for testability
- Returns ValidationResult with severity (valid/warning/blocked) and per-check details
- Warning messages are human-readable and contextual per the brief's examples
