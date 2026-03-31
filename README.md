# MONOLITH NOIR v1.0

## Design System Specification

> **"In the absence of color, form speaks."**
>
> The Brutalist Gallery — Void-and-Form Philosophy

**Live Demo**: [https://suzuki-junya108.github.io/monolith-noir/](https://suzuki-junya108.github.io/monolith-noir/)

[Japanese / 日本語](README.ja.md)

---

## Table of Contents

1. [Concept](#1-concept)
2. [Pages](#2-pages)
3. [Color System](#3-color-system)
4. [Typography](#4-typography)
5. [Spacing](#5-spacing)
6. [Motion](#6-motion)
7. [Layout](#7-layout)
8. [Elevation & Shadows](#8-elevation--shadows)
9. [Components](#9-components)
10. [DO / DON'T](#10-do--dont)
11. [File Structure & Implementation](#11-implementation)

---

## 1. Concept

### Name Origin

```
MONOLITH  ×  NOIR
   |           |
 Massive      Dark
 Singular     Absolute
```

- **MONOLITH** — A single, massive, architectural slab. Rejecting the fluidity of modern mobile aesthetics in favor of rigidity, weight, and permanence.
- **NOIR** — Pure darkness. Strictly monochromatic. No accent colors, no palette switching. Only the interplay of black, grey, and white.

### The Brutalist Gallery (subtitle)

| Word | Meaning |
|---|---|
| **Brutalist** | Raw structure, exposed geometry, undecorated mass |
| **Gallery** | Curated space, intentional emptiness, each element exhibited |

The interface is treated as a physical gallery space — heavy black masses (`primary`) set against airy, expansive whites (`surface`). This is the **Void-and-Form** philosophy.

### Creative North Star

The system rejects the "app-like" fluidity of modern mobile OS standards in favor of:

- **Architectural rigidity** — sharp 90° corners, no rounded edges
- **Intentional asymmetry** — 1-column vs 2-column grid spans
- **Extreme typographic hierarchy** — 36px headlines alternating with 10px labels
- **Density as decoration** — Bento-style layouts where mass and space create rhythm

Designed for curators, executives, and minimalists who value **precision over playfulness**.

---

## 2. Pages

| # | Page | Description |
|---|------|-------------|
| 01 | `index.html` | Landing — gallery entrance: void block, statement, principle bento, palette wall, exhibition |
| 02 | `dashboard.html` | Dashboard — frosted glass topbar, stat monoliths, vertical bar chart, activity feed |
| 03 | `gallery.html` | Gallery — filterable 4-column grid of 100 monochromatic pattern studies |
| 04 | `gallery-detail.html` | Item Detail — sticky artwork with metadata sidebar |
| 05 | `icons.html` | Icon System — 43 bold/filled icon showcase |
| 06 | `docs.html` | Design Docs — colors, typography, spacing, motion, components |
| 07 | `settings.html` | Settings — system configuration with live preview |
| 08 | `product.html` | Product — product landing page |
| 09 | `login.html` | Login — centered auth card |
| 10 | `register.html` | Register — step-based registration form |
| 11 | `contact.html` | Contact — two-column form + info layout |
| 12 | `pricing.html` | Pricing — three-tier pricing (VOID / FORM / MONOLITH) |
| 13 | `profile.html` | Profile — user profile with stats and activity |
| 14 | `blog.html` | Blog — long-form article with sticky TOC |
| 15 | `analytics.html` | Analytics — KPI dashboard with charts |
| 16 | `inbox.html` | Inbox — message list with preview |
| 17 | `errors.html` | Error States — 404, empty, toast, skeleton demos |
|    | `generator.html` | Pattern Generator — interactive monochrome pattern tool |
|    | `404.html` | 404 — full-void error page |

---

## 3. Color System

### Strictly Monochromatic

No accent colors. No palette switching. All visual hierarchy is achieved through the interplay of black, grey, and white.

### Primary

| Name | HEX | CSS Variable | Role |
|---|---|---|---|
| Primary | `#1B1B1B` | `--primary` | The monolith. Buttons, active states, void blocks. |
| On Primary | `#FFFFFF` | `--on-primary` | Text on primary surfaces |

### Surface Hierarchy — "The Gallery Floor"

Visual sectioning is achieved through the transition of surface tones, not borders.

```
Deep  <──────────────────────────────────────>  Light
#0A0A0A   #E0E0E0   #EEEEEE   #F3F3F3   #F9F9F9   #FFFFFF
 DARK     HIGHEST    HIGH       LOW       SURFACE   LOWEST
Inverted  Contrast   Panels    Secondary   Floor    Focus
```

| Variable | HEX | Usage |
|---|---|---|
| `--surface` | `#F9F9F9` | Gallery floor — base background |
| `--surface-container-low` | `#F3F3F3` | Secondary information blocks |
| `--surface-container-lowest` | `#FFFFFF` | Pure white — graphs, active forms, high-focus areas |
| `--surface-container-high` | `#EEEEEE` | Elevated panels |
| `--surface-container-highest` | `#E0E0E0` | Chart tracks, progress bar backgrounds |
| `--surface-dark` | `#0A0A0A` | Inverted / void sections |
| `--surface-glass` | `rgba(249,249,249,0.80)` | Frosted glass — floating headers |

### The "No-Line Rule"

> 1px solid borders are **forbidden** for layout separation.

Visual sectioning is achieved exclusively through surface tone transitions (e.g., from `#F9F9F9` to `#EEEEEE`) or extreme high-contrast blocks. Hairline accents are allowed only for specific interactive components at 5-10% opacity.

```css
--hairline: rgba(27, 27, 27, 0.05);
```

### Text Hierarchy

| Variable | HEX | Usage |
|---|---|---|
| `--on-surface` | `#1B1B1B` | Primary text |
| `--on-surface-variant` | `#4A4A4A` | Secondary text |
| `--on-surface-subtle` | `#8A8A8A` | Metadata, tertiary |
| `--on-surface-disabled` | `#C0C0C0` | Disabled, placeholder |
| `--on-surface-inv` | `#FFFFFF` | Text on dark backgrounds |

---

## 4. Typography

### Font

```
All levels: Inter (Google Fonts)
            weights: 300, 400, 500, 600, 700

Data / Code: JetBrains Mono (Google Fonts)
             weights: 400, 700
```

One font for all UI. Weight and tracking differentiate roles.

### Type Scale — "Staccato" Rhythm

The typographic rhythm alternates between very large, bold headlines and tiny, wide-tracked labels — creating a sophisticated, magazine-like feel.

| Variable | Size | Weight | Tracking | Usage |
|---|---|---|---|---|
| `--t-display` | `2.25rem` (36px) | 700 | `-0.02em` | Display / Large Headline |
| `--t-metric` | `1.875rem` (30px) | 700 | — | Metric / Title (large) |
| `--t-metric-sm` | `1.5rem` (24px) | 700 | — | Metric / Title (small) |
| `--t-body` | `0.875rem` (14px) | 400 | — | Body text |
| `--t-label` | `10px` | 700 | `0.05em` | **Editorial Label** (always UPPERCASE) |
| `--t-micro` | `8px` | — | — | Graph axes, tertiary timestamps |

### Editorial Label (signature element)

The most distinctive typographic unit of this system.

```
- Size: 10px
- Weight: 700 (Bold)
- Tracking: 5% (0.05em)
- Display: Always UPPERCASE
- Color: --on-surface-subtle by default
```

### Monospace Rules

All numeric data, IDs, timestamps, and code use JetBrains Mono.

---

## 5. Spacing

8px base grid. All multiples of 8. No fractional values.

| Variable | Value | Primary Usage |
|---|---|---|
| `--sp-1` | `8px` | Icon-text gap, tag padding |
| `--sp-2` | `16px` | Standard element gap, button padding |
| `--sp-3` | `24px` | "Generous whitespace" — card padding, section gap |
| `--sp-4` | `32px` | Card gap, page header padding |
| `--sp-5` | `48px` | Section horizontal padding |
| `--sp-6` | `64px` | Section vertical padding |
| `--sp-7` | `96px` | Large sections (Manifesto, hero) |
| `--sp-8` | `128px` | Maximum spacing |

---

## 6. Motion

Motion is deliberate and architectural, not kinetic.

### Easing Curves

| Name | CSS Value | Usage |
|---|---|---|
| **Default** | `cubic-bezier(0.4, 0, 0.2, 1)` | Standard transitions |
| **Enter** | `cubic-bezier(0, 0, 0.2, 1)` | Elements entering view |
| **Exit** | `cubic-bezier(0.4, 0, 1, 1)` | Elements leaving view |

### Duration

| Variable | Value | Usage |
|---|---|---|
| `--dur-fast` | `120ms` | Hover feedback, instant state changes |
| `--dur-normal` | `250ms` | Standard transitions |
| `--dur-slow` | `400ms` | Panel open/close, layout changes |

---

## 7. Layout

### Shell Structure

```
+──────────────────────────────────────────+
│  .mn-nav (260px, fixed, frosted glass)   │
│  ┌──────────────────────────────────────┐│
│  │ Header: Logo Mark (40x40) + Brand    ││
│  │ Section: PAGES (01-05)               ││
│  │ Section: SAMPLES (08-17)             ││
│  │ Section: SYSTEM (06-07)              ││
│  │ Language: JA / EN                    ││
│  │ Footer: "THE BRUTALIST GALLERY"      ││
│  └──────────────────────────────────────┘│
│                                          │
│  .mn-main (margin-left: 260px, flex: 1)  │
+──────────────────────────────────────────+
```

The navigation uses **frosted glass** (`backdrop-filter: blur(24px)`) with 80% opacity — maintaining the "brutalist" volume while feeling modern and lightweight.

### Bento Grid

```css
.mn-bento--2col { grid-template-columns: repeat(2, 1fr); }
.mn-bento--3col { grid-template-columns: repeat(3, 1fr); }
.mn-bento--4col { grid-template-columns: repeat(4, 1fr); }
.mn-cell--wide  { grid-column: span 2; }
.mn-cell--full  { grid-column: 1 / -1; }
.mn-cell--void  { background: var(--primary); color: var(--on-primary); }
```

Asymmetric grid spans (1-column vs 2-column) create visual interest. Density is decorative.

### Responsive Breakpoints

| Breakpoint | Behavior |
|---|---|
| 1200px | Gallery grid 3-col |
| 900px | Dashboard single column |
| 768px | Navigation collapses to hamburger menu |
| 600px | Gallery grid single column |
| 480px | Compact layout |

---

## 8. Elevation & Shadows

### Tonal Layering Principle

> Instead of shadows, stack darker containers onto lighter surfaces.

No drop shadows on standard cards. Shadows reserved **only** for floating navigation elements.

| Variable | Value | Usage |
|---|---|---|
| `--shadow-float` | `0 20px 40px rgba(27,27,27,0.04)` | Floating topbar only — soft glow, not hard lift |

### Glassmorphism

Navigation and floating headers use `backdrop-filter: blur(24px)` with high transparency to maintain the brutalist volume while feeling modern.

```css
background: var(--surface-glass);       /* rgba(249,249,249,0.80) */
backdrop-filter: blur(24px);
box-shadow: var(--shadow-float);
```

---

## 9. Components

### Buttons (2 variants)

```
Primary:   bg --primary / color --on-primary
           No rounded corners (radius: 0 or 2px)

Text-only: Underline style. No background.
           color: --on-surface / border-bottom: 2px solid
```

No outline/ghost buttons. No kinetic hover. Opacity change on hover.

### Activity Items

Per DESIGN.md: **48px square icon container** with a hairline border (`primary/5%`) that fills with black on hover/active state.

### Bento Metrics

- Square or double-width blocks
- High-priority metrics use **black backgrounds** (void)
- Standard metrics use `--surface-container-low`

### Progress / Charts

- High-contrast bars: solid `--primary` vs `--surface-container-highest`
- No gradients within data

### Status Indicators

- **No vibrant colors for status** — use numeric percentages (e.g., "ACTIVE 100%") instead of colored dots
- When dots are necessary: 6×6px square dots in greyscale

---

## 10. DO / DON'T

### DO

- Use uppercase labels with 5% tracking for all category headers
- Allow for generous whitespace (spacing level 3)
- Use asymmetric grid spans (1-column vs 2-column) for visual interest
- Stick to sharp 90-degree corners for architectural aesthetic
- Use surface tone transitions for section separation

### DON'T

- Use vibrant colors for status (use numeric percentages instead)
- Use drop shadows on standard cards (reserve for floating navigation only)
- Add decorative rounded corners beyond 2px
- Use standard icons at thin weights — **Bold/Filled** icons only
- Use 1px solid borders for layout separation
- Mix in other display fonts besides Inter

---

## 11. Implementation

### File Structure

```
monolith-noir/
├── index.html              Landing — gallery entrance
├── dashboard.html          Dashboard — curator's control room
├── gallery.html            Gallery — 100 pattern studies
├── gallery-detail.html     Item detail with metadata
├── icons.html              Icon system showcase
├── docs.html               Design documentation
├── settings.html           Settings
├── product.html            Product landing
├── login.html              Login form
├── register.html           Registration form
├── contact.html            Contact form
├── pricing.html            Pricing tiers
├── profile.html            User profile
├── blog.html               Blog article
├── analytics.html          Analytics dashboard
├── inbox.html              Message inbox
├── errors.html             Error state demos
├── generator.html          Pattern generator
├── 404.html                404 error page
├── .nojekyll
├── DESIGN.md               Design philosophy
├── css/
│   ├── tokens.css          Design tokens (all variables)
│   ├── base.css            Reset + Layout Shell + Nav
│   └── components.css      All UI components + 100 art patterns
├── js/
│   ├── nav.js              Navigation injection + mobile menu
│   ├── i18n.js             Internationalization (JA/EN)
│   └── icons.js            SVG sprite loader
├── icons/
│   └── mn-icons.svg        43 bold/filled icon sprites
└── lang/
    ├── en.json             English translations
    └── ja.json             Japanese translations
```

### CSS Load Order

```html
<link rel="stylesheet" href="css/tokens.css">      <!-- 1st: Variables -->
<link rel="stylesheet" href="css/base.css">         <!-- 2nd: Structure -->
<link rel="stylesheet" href="css/components.css">   <!-- 3rd: UI -->
```

### CSS Variable Naming

```
--primary, --on-primary               : The monolith
--surface, --surface-container-*      : Gallery floor hierarchy
--on-surface, --on-surface-*          : Text hierarchy
--sp-{1-8}                            : Spacing (8px grid)
--t-{display,metric,metric-sm,body,label,micro} : Staccato type scale
--font-body, --font-mono              : Fonts
--ease-{default,enter,exit}           : Easing
--dur-{fast,normal,slow}              : Duration
--shadow-float                        : Floating elements only
--hairline                            : 5% opacity interactive accent
```

### JavaScript API

```javascript
window.MonolithNoir.setLang('ja')   // 'en' | 'ja'
window.MonolithNoir.getLang()       // returns current language
window.MonolithNoir.t('key.path')  // get translation value
```

### Deploy

Published on GitHub Pages: [https://suzuki-junya108.github.io/monolith-noir/](https://suzuki-junya108.github.io/monolith-noir/)

---

*Monolith Noir v1.0 — The Brutalist Gallery*
*In the absence of color, form speaks.*
