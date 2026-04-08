> LIVING DOCUMENT: This doctrine was generated from the initial product prompt. It provides
> strong defaults for visual consistency. When implementation reveals that a rule produces a
> worse user experience, deviate and update this file. Document what changed and why.

# DESIGN DOCTRINE — ORPHEUM

---

## Brand Inference

- **Market positioning:** Luxury experiential / avant-garde cultural institution
- **Emotional register:** Dark, luminous, speculative, sensorial — cinematic gravitas with controlled warmth
- **Density:** Mixed — atmospheric landing experiences + dense operational dashboards + editorial analytics

## Archetype: Luxury/Craft + Dashboard/Utility Hybrid

Primary archetype is **Luxury/Craft** — muted dark palette, generous whitespace, restrained typography, textured surfaces. Secondary influence from **Dashboard/Utility** for operational views — dense data grids, sidebar navigation, functional density. The two modes coexist: the shell and atlas feel like entering a museum; the operations and finance views feel like mission control.

---

## 1. BRAND AESTHETIC

ORPHEUM is obsidian and luminescence. The visual identity draws from the liminal space between a museum after hours and a spacecraft control room — dark, vast, precise, with information emerging from darkness like light through frosted glass. Surfaces are layered with subtle translucency and grain. Typography is oversized and editorial where space allows, compact and clinical where data demands. Color is used sparingly but with intent — cold silvers for structure, deep violets for atmosphere, ember orange for urgency and interaction. The overall feeling should be: you have entered a serious, beautiful machine.

---

## 2. COLOR PALETTE

| Name | Hex | Tailwind Alias | Usage |
|---|---|---|---|
| Obsidian | `#0A0A0F` | `obsidian` | Primary background, app shell |
| Void | `#12121A` | `void` | Card backgrounds, panels, elevated surfaces |
| Slate Glass | `#1A1A2E` | `slate-glass` | Secondary surfaces, sidebar, hover states |
| Ash | `#2A2A3A` | `ash` | Borders, dividers, subtle separators |
| Smoke | `#6B6B80` | `smoke` | Muted text, secondary labels, disabled states |
| Silver | `#B8B8CC` | `silver` | Body text, descriptions |
| Frost | `#E8E8F0` | `frost` | Primary text, headings, high-emphasis content |
| Ember | `#F97316` | `ember` | Primary accent — interactive elements, CTAs, active states, urgent warnings |
| Violet Haze | `#7C3AED` | `violet-haze` | Secondary accent — atmospheric highlights, narrative elements, selected states |
| Deep Violet | `#4C1D95` | `deep-violet` | Background washes, gradients, atmospheric depth |
| Success | `#22C55E` | `success` | Positive states, valid assignments, healthy scores |
| Danger | `#EF4444` | `danger` | Errors, blocked states, critical issues |
| Caution | `#EAB308` | `caution` | Warnings, soft conflicts, at-risk indicators |
| Info | `#3B82F6` | `info` | Informational badges, neutral highlights |

### Usage Rules
- Backgrounds use `obsidian` → `void` → `slate-glass` layering (darkest = deepest)
- Text hierarchy: `frost` (primary) → `silver` (secondary) → `smoke` (muted/disabled)
- `ember` is the ONLY warm color — use it for interaction targets, active states, and urgency. Never as decoration.
- `violet-haze` for atmospheric/ambient elements — glowing paths, narrative highlights, selected chips. Never for error states.
- Gradients: allowed ONLY as subtle background washes (`deep-violet` → `obsidian`) or ambient atmospheric effects. Never on buttons or cards.
- Translucency: panels use `bg-void/80 backdrop-blur-xl` for glass effect. Never fully opaque cards over atmospheric backgrounds.

---

## 3. TYPOGRAPHY

### Font Stack

| Role | Font | Weight Range | Tailwind Class |
|---|---|---|---|
| Display / Hero | **Space Grotesk** | 500–700 | `font-display` |
| Body / UI | **Inter** | 400–600 | `font-body` |
| Data / Mono | **JetBrains Mono** | 400–500 | `font-mono` |

All fonts available on Google Fonts.

### Scale

| Token | Size | Use |
|---|---|---|
| `text-hero` | `4rem / 64px` | Landing titles, scenario names |
| `text-display` | `2.5rem / 40px` | Page titles, pavilion names |
| `text-heading` | `1.5rem / 24px` | Section headings, card titles |
| `text-subhead` | `1.125rem / 18px` | Sub-sections, panel headers |
| `text-body` | `0.9375rem / 15px` | Body text, descriptions |
| `text-caption` | `0.8125rem / 13px` | Labels, metadata, timestamps |
| `text-micro` | `0.6875rem / 11px` | Badges, tiny indicators |

### Rules
- Display type uses `Space Grotesk` with generous letter-spacing (`tracking-wide` or `tracking-wider`)
- Body text uses `Inter` at `text-body` as default
- Data tables, scores, and code use `JetBrains Mono`
- Hero text may be uppercase with `tracking-[0.2em]` for cinematic feel
- Line height: `leading-tight` (1.25) for display, `leading-relaxed` (1.625) for body

---

## 4. SPACING & LAYOUT

### Density Philosophy
- **Atmospheric views** (landing, atlas, narrative): generous whitespace, breathing room, elements float
- **Operational views** (operations, finance, compliance): compact, dense, information-forward
- **Hybrid views** (spaces, program, simulate): medium density with expandable detail panels

### Grid
- Desktop shell: 12-column grid, `max-w-screen-2xl` (1536px), `px-6` page padding
- Sidebar: `w-64` (256px) collapsible to `w-16` (64px) icon rail
- Content area: fluid within remaining space
- Cards: `gap-4` (16px) standard, `gap-6` (24px) for atmospheric layouts

### Spacing Scale
Use Tailwind's default 4px base. Key values:
- `p-3` (12px) — compact card padding
- `p-4` (16px) — standard card padding
- `p-6` (24px) — section padding
- `p-8` (32px) — page section spacing
- `gap-2` (8px) — tight inline groups
- `gap-4` (16px) — card grids, form fields
- `gap-8` (32px) — major sections

---

## 5. COMPONENT CONVENTIONS

### Border Radius
- `rounded-lg` (8px) — cards, panels, modals
- `rounded-md` (6px) — buttons, inputs, chips
- `rounded-full` — avatars, circular indicators, pill badges
- No sharp corners (`rounded-none`) except for full-bleed sections

### Shadows
- No traditional box shadows. Depth is achieved through:
  - Background color layering (`obsidian` → `void` → `slate-glass`)
  - Subtle border (`border border-ash/30`)
  - Backdrop blur on translucent panels
- Exception: floating elements (command palette, dropdowns) use `shadow-2xl shadow-black/50`

### Buttons
- **Primary:** `bg-ember text-obsidian font-semibold rounded-md px-4 py-2` — ember background, dark text
- **Secondary:** `bg-transparent border border-ash text-silver hover:border-frost hover:text-frost rounded-md px-4 py-2`
- **Ghost:** `bg-transparent text-smoke hover:text-frost hover:bg-slate-glass/50 rounded-md px-3 py-1.5`
- **Danger:** `bg-danger/10 text-danger border border-danger/30 hover:bg-danger/20 rounded-md px-4 py-2`
- All buttons: `transition-colors duration-150`

### Inputs
- `bg-void border border-ash/50 text-frost placeholder:text-smoke rounded-md px-3 py-2 focus:border-ember focus:ring-1 focus:ring-ember/30`
- No visible labels floating inside inputs. Labels above, `text-caption text-smoke`

### Cards
- `bg-void/80 backdrop-blur-xl border border-ash/20 rounded-lg p-4`
- Hover state: `hover:border-ash/50 transition-colors duration-200`
- Active/selected: `border-ember/50 bg-void`

### Chips / Tags
- `bg-slate-glass text-silver text-micro px-2 py-0.5 rounded-md`
- Active: `bg-violet-haze/20 text-violet-haze border border-violet-haze/30`
- Warning: `bg-caution/10 text-caution`
- Danger: `bg-danger/10 text-danger`

---

## 6. INTERACTION & MOTION

### Framer Motion Defaults
```typescript
// Standard transition
const EASE_OUT = { duration: 0.3, ease: [0.16, 1, 0.3, 1] }

// Spring for interactive elements
const SPRING = { type: "spring", stiffness: 300, damping: 30 }

// Heavy spring for dramatic transitions
const SPRING_HEAVY = { type: "spring", stiffness: 200, damping: 25, mass: 1.2 }

// Subtle fade
const FADE = { duration: 0.2, ease: "easeOut" }
```

### Motion Vocabulary
- **Route transitions:** Fade + subtle vertical shift (8-12px). Stagger child elements.
- **Panel open/close:** Scale from 0.96 + fade. Blur-to-focus on background.
- **Cards entering viewport:** Staggered fade-up, 50ms between siblings.
- **Score changes:** Number morphing with spring physics. Color flash on delta.
- **Hover states:** Scale 1.01-1.02 on cards. Glow intensification on interactive elements.
- **Drag operations:** Shadow elevation increase + slight scale up. Drop target highlighting.
- **Loading:** Subtle pulse on skeleton shapes. Never spinners — use shimmering gradient sweeps.
- **Atmospheric:** Slow-breathing gradients (8-12s cycles). Floating particles. Glow pulsing on connections.

### Rules
- Motion must never block interaction. All animations are interruptible.
- Stagger delays cap at 300ms total for any group.
- Reduced motion: all transforms and opacity transitions collapse to `duration: 0`. Layout animations remain.
- No motion on scroll unless explicitly choreographed (atlas parallax, narrative route).

---

## 7. ACCESSIBILITY BASELINE

- **Focus indicators:** `ring-2 ring-ember ring-offset-2 ring-offset-obsidian` on all interactive elements
- **Contrast:** All text meets WCAG AA. `frost` on `obsidian` = 15.4:1. `silver` on `obsidian` = 9.2:1. `smoke` on `obsidian` = 4.6:1 (AA for large text only — use sparingly).
- **Keyboard navigation:** All routes, modals, command palette, and interactive elements reachable via keyboard. Tab order follows visual flow.
- **Reduced motion:** Global toggle in `/settings`. Stored in localStorage. Disables all transform/opacity animations. Layout changes remain instant.
- **Screen readers:** Score summaries include descriptive `aria-label`. Status changes announced via `aria-live` regions.
- **Skip links:** Hidden "Skip to content" link on every page.

---

## 8. NON-NEGOTIABLE BANS

1. **No light mode / light theme** — dark only for MVP
2. **No traditional box shadows on cards** — use color layering and borders for depth
3. **No loading spinners** — use shimmer/skeleton/pulse states
4. **No icon libraries (Lucide, Heroicons, etc.)** — use inline SVGs or text symbols where needed. Keep icon usage minimal.
5. **No stock photography or placeholder images** — artwork is represented through color fields, metadata, and typographic treatments
6. **No rounded-full cards or panels** — `rounded-lg` max
7. **No horizontal scroll layouts** — grid and wrap only
8. **No toast notifications** — use inline feedback and status changes
9. **No dropdown menus for primary navigation** — use visible nav items
10. **No serif fonts** — even though "Editorial" archetype uses them, ORPHEUM's speculative aesthetic demands geometric sans
11. **No opacity below 0.3 on any text** — readability is non-negotiable
12. **No auto-playing sound or video**
13. **No gradients on interactive elements (buttons, inputs)** — gradients are atmospheric only

---

## 9. TAILWIND CONFIGURATION

```typescript
// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#0A0A0F",
        void: "#12121A",
        "slate-glass": "#1A1A2E",
        ash: "#2A2A3A",
        smoke: "#6B6B80",
        silver: "#B8B8CC",
        frost: "#E8E8F0",
        ember: "#F97316",
        "violet-haze": "#7C3AED",
        "deep-violet": "#4C1D95",
        success: "#22C55E",
        danger: "#EF4444",
        caution: "#EAB308",
        info: "#3B82F6",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      fontSize: {
        hero: ["4rem", { lineHeight: "1.1", letterSpacing: "0.02em" }],
        display: ["2.5rem", { lineHeight: "1.15", letterSpacing: "0.01em" }],
        heading: ["1.5rem", { lineHeight: "1.25" }],
        subhead: ["1.125rem", { lineHeight: "1.35" }],
        body: ["0.9375rem", { lineHeight: "1.625" }],
        caption: ["0.8125rem", { lineHeight: "1.5" }],
        micro: ["0.6875rem", { lineHeight: "1.4" }],
      },
      animation: {
        "breathe": "breathe 8s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
      },
      keyframes: {
        breathe: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px 0 rgba(124, 58, 237, 0.1)" },
          "50%": { boxShadow: "0 0 40px 10px rgba(124, 58, 237, 0.2)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
```
