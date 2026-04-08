# EPIC 4: OPERATIONS & FINANCE

**Macro-objective:** Build the operations dashboard, finance view, compliance view, scoring system, and all cross-cutting logic for staffing, budget cascading, accessibility, and conservation.

## Scope Items Delivered
- #8 Operations dashboard (`/operations`)
- #9 Finance view (`/finance`)
- #10 Compliance view (`/compliance`)
- #14 Scoring system (9 master categories)
- #23 Budget cascading
- #24 Accessibility as first-class system
- #25 Conservation & compliance logic

## Domain Checklist

- [ ] `/architect scoring-engine` — 9 master score categories (Artistic Coherence, Narrative Flow, Visitor Satisfaction, Accessibility Quality, Operational Readiness, Budget Health, Safety & Compliance, Conservation Integrity, Opening Night Prestige), real-time computation from store state, score ribbon component, delta indicators, per-category breakdown views
- [ ] `/architect operations-dashboard` — Task dependency tracking (blocked/overdue/understaffed), pavilion readiness scoring, staff fatigue monitoring, equipment status, dependency chain visualization, task creation/assignment, critical path surfacing
- [ ] `/architect finance-view` — Budget planner with planned/committed/actual/contingency per line item, variance tracking, overrun risk indicators, cascading cost logic (room reassignment → install cost, seating → accessibility + cost, hour extensions → staffing cost, equipment → contingency), scenario budget comparison
- [ ] `/architect compliance-view` — Accessibility scoring (wheelchair routes, lift dependence, seating, captions, tactile alternatives, sensory overload, quiet escape proximity), parallel access route viewer, safety checks (egress capacity, fire lanes, crowd crush risk), conservation monitoring (climate mismatch, insurance, security, humidity/light violations, scent contamination, thermal stress)
