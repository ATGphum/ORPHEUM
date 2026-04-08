# DOMAIN: landing-experience

## DOMAIN PURPOSE

Cinematic opening flow: ambient intro screen, scenario selection cards, role picker, and transition into the main shell. First impression of the ORPHEUM visual identity.

## COMPONENTS

| File | Purpose |
|---|---|
| `src/app/page.tsx` | Three-phase landing: intro → scenario selection → role picker |

## CONTEXT & DECISIONS

- Landing is outside the shell route group — no sidebar/topbar visible
- Three phases animated with Framer Motion AnimatePresence
- Ambient background uses breathing gradients and grain overlay per design doctrine
- Scenario data loaded async on selection; gracefully handles missing data
- Reduced motion support: all animations collapse to instant transitions
