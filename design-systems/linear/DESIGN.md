# Linear

> Category: Dev Tools
>
> Product development system for issues, projects, roadmaps, and agent workflows.

## Palette

- **primary:** `#5e6ad2`
- **secondary:** `#7170ff`
- **tertiary:** `#828fff`
- **neutral:** `#8a8f98`
- **surface:** `#08090a`
- **text:** `#f7f8f8`
- **text-muted:** `#d0d6e0`
- **border:** `#23252a`
- **error:** `#eb5757`
- **success:** `#27a644`
- **brand-bg:** `#5e6ad2`
- **brand-text:** `#ffffff`
- **accent:** `#7170ff`
- **accent-hover:** `#828fff`
- **accent-tint:** `#18182f`
- **bg-primary:** `#08090a`
- **bg-secondary:** `#1c1c1f`
- **bg-tertiary:** `#232326`

## Overview

Linear treats the screen as a single, low-luminance canvas (`#08090a`) and stacks
near-identical neutrals on top of it to create depth without elevation. The brand
voice is technical-but-quiet: an indigo-violet (`#5e6ad2`) is the only chromatic
note in the default chrome, and even that is reserved for primary action surfaces.
The hierarchy is built almost entirely from typographic weight and spacing — the
type scale runs from 12px micro labels to 72px hero titles, all set in Inter
Variable with negative letter-spacing that tightens at every step up. The result
is a workspace UI that reads as instrument-precision when miniaturized and as
editorial when scaled to marketing surfaces.

## Colors

The palette has three layers, and they are not interchangeable.

The **surface stack** is a five-rung neutral ladder anchored at `#08090a`
(`--color-bg-primary`), climbing through `#0f1011` (`level-1`), `#141516`
(`level-2`), `#1c1c1f` (`secondary`), `#232326` (`tertiary`), to `#28282c`
(`quaternary`). These are not background colors in the conventional sense —
they are *altitudes*. A modal sits at `level-1`, a popover sits at `tertiary`,
and a toast sits at `quaternary`, with no shadows in between. Linear has
disabled the entire shadow system (`--shadow-tiny`, `--shadow-low`,
`--shadow-medium`, `--shadow-high` all alias to `--shadow-none`) and renders
elevation as luminance alone.

The **text stack** is similarly tiered: `#f7f8f8` for primary, `#d0d6e0` for
secondary, `#8a8f98` for tertiary (UI metadata, captions), and `#62666d` for
quaternary (placeholders, disabled). Tertiary is the most-referenced text
token in the entire system (93+ references) — Linear's chrome is dominated
by quiet, recessive labels.

The **brand layer** is monochromatic-indigo. `#5e6ad2` (`--color-brand-bg`)
is the primary CTA fill. `#7170ff` (`--color-accent`) is reserved for
hyperlinks and tertiary actions. `#828fff` (`--color-accent-hover`) is the
hover state. The white-on-indigo contrast (#fff on #5e6ad2) is the only
high-saturation moment in the default chrome.

Status colors (`#eb5757` red, `#27a644` green, `#fc7840` orange, `#f0bf00`
yellow, `#4ea7fc` blue) live exclusively in semantic contexts (issue
priorities, system messages) and never bleed into general UI.

Two translucent tokens — `--color-border-translucent`
(`rgba(255,255,255,0.05)`) and `--color-border-translucent-strong`
(`rgba(255,255,255,0.08)`) — are heavily referenced (82 + 48 references) for
hairline divisions on glass surfaces. Their alpha is intentional and lossy
in 6-digit hex; consumers needing fidelity should reference the CSS vars
directly rather than the `border` slot in this frontmatter.

## Typography

A single typeface, Inter Variable, carries the entire interface. The variable
font allows the system to ship five distinct weights (300, 400, 510, 590, 680)
without additional payload, and Linear leans on the unconventional 510/590
midweights for body emphasis and titles respectively — these are slightly
heavier than the off-the-shelf 500/600, giving on-screen text a deliberate
optical correction.

Berkeley Mono is the secondary face, used for code fragments, ticket IDs,
keyboard shortcuts (`<kbd>`), and instrumentation labels. Tiempos Headline is
declared as the serif display fallback (`--font-serif-display`) but appears
sparingly in the marketing surface.

Negative letter-spacing is applied at every level: -0.011em for body, -0.012em
for medium titles, -0.022em for hero titles. This compresses optical width and
keeps the dense type comfortable at the small sizes Linear's app uses.

The type scale doubles roughly every two steps:
- **Micro / 12px**: metadata labels, badges
- **Mini / 13px**: small button text, dense lists
- **Small / 14px**: card descriptions, secondary copy
- **Regular / 15px**: canonical body
- **Title-1 / 17px**: lead paragraph weight
- **Title-3 / 24px → Title-9 / 72px**: section headings climbing to hero

Use `body-md` (15px) for default copy, `label` (12px, weight 510) for UI chrome,
and reserve `h1`–`h2` for marketing landing surfaces only.

## Layout

The geometric system is built around a **single radius scale** —
`--radius-4`, `--radius-6`, `--radius-8`, `--radius-12`, `--radius-16`,
`--radius-24`, `--radius-32`, plus `--radius-rounded` (`9999px`) and
`--radius-circle` (`50%`). Components pick from this set rather than declaring
custom values:

- **Buttons**: pill (`9999px`) by default; `radius-4` for `shape-square`
- **Cards**: `12px` (component-properties most_common — `.Card_card__xDf6H`)
- **Inputs**: `8px` (component-properties most_common — `.Input_input___hsm1`)
- **Badges**: `4px` (most_common, with `7px` and `12px` for larger sizes)
- **Drawers / sheets**: asymmetric `30px 30px 0 0`

The page layout uses a fluid container model: `--page-padding-inline: 24px`
escalating to `--homepage-padding-inset: 32px` on marketing surfaces. The
prose column is capped at `--prose-max-width: 624px`, the page at
`--page-max-width: 1024px`, and homepage hero blocks at `1344px + 92px outer
padding`. The grid is 12 columns (`--grid-columns: 12`).

The header is fixed at `72px` with a `20px` backdrop-filter blur
(`--header-blur: 20px`) — the only place glassmorphism is applied in the
default chrome. A 27-rung z-index system (`--layer-1` through `--layer-max`
at 10000) gates every interactive surface, with `--layer-popover: 600`,
`--layer-dialog: 700`, `--layer-toasts: 800`, and `--layer-tooltip: 1100`
as the most-used tiers.

Spacing notes for the preview frontmatter: tokens marked `inferred from`
reflect that Linear does not expose a public T-shirt spacing scale — the
visible scale is reconstructed from button padding (`0 10px` mini → `0 20px`
large), page padding (`24px`/`32px`), and the radius ladder. For new
components, prefer the radius ladder values as spacing anchors.

## Components

**Buttons** are the most expressive component in the system. The base class
`.Button_variant__1FJO9` declares `--button-corner-radius: var(--radius-rounded)`
— buttons are pills by default. Five sizes are predefined as token bundles:

- **mini** — height 24px, font 12px, padding 0 10px
- **small** — height 32px, font 13px, padding 0 12px
- **medium** — height 40px, font 13px, padding 0 14px
- **default** — height 40px, font 15px, padding 0 16px
- **large** — height 44px, font 16px, padding 0 20px

Five variants modulate fill:

- **primary** — `bg: var(--color-brand-bg)` (`#5e6ad2`), `color:
  var(--color-brand-text)` (`#fff`), no border. The single high-contrast CTA.
- **secondary** — `bg: var(--color-bg-translucent)`, `color:
  var(--color-text-primary)`, plus a layered inset box-shadow that simulates
  a hairline border on glass surfaces.
- **tertiary** — borderless on dark theme; gains
  `border: 1px solid var(--color-border-translucent)` on `[data-theme=light]`.
- **invert** — `bg: var(--color-button-invert-bg)` (`#e5e5e6` light, `#282a30`
  dark), used for inverted contexts like dark cards on light pages.
- Two shape modifiers: `shape-circle` (`9999px`) and `shape-square`
  (`radius-4`).

**Cards** use a single visual recipe: `border-radius: 12px`, `padding: 20px`,
title in `font-weight: 510` at `16px` color `text-primary`, description at
`14px` color `text-tertiary`. There is no card border or shadow declared at
the base level — depth comes from the surface ladder (cards usually sit at
`bg-level-1` against the `bg-primary` page).

**Inputs** are `8px` radius, `0 10px` horizontal padding, `14px` font size,
and use `text-tertiary` (`#8a8f98`) for placeholders. There is no declared
height token — height is inherited from the form-control reset.

**Badges** are the most varied component, scaling across five sizes with
their own padding ladder (`0 4px` → `0 12px`) and font sizes (12px → 24px).
Variants `regular`, `secondary`, `tertiary`, `basic` map to the text-color
ladder; `business` (`#a1a7c1`) and `enterprise` (`#a771ff`) use bespoke hex
literals — these are the only two component-level color literals in the
system that bypass the var registry.

**Navigation** chrome (header, sidebar) sits at `--layer-header: 100` with a
`20px` backdrop-blur over `--color-bg-translucent`. The header height
(`72px`) is the only fixed dimension declared at the root.

**Focus rings** are governed by `--focus-ring-width` (5 declarations across
themes) — Linear emits a deliberate, accessibility-first focus state on every
interactive surface, never relying on the default browser outline.

## Do's and Don'ts

**Do** treat the surface ladder (`bg-primary` → `bg-level-1` → `bg-level-2` →
`bg-secondary` → `bg-tertiary` → `bg-quaternary`) as the canonical elevation
system. Do not introduce shadows.

**Do** use the brand indigo (`#5e6ad2`) for exactly one action per view —
the primary CTA. Use the accent indigo (`#7170ff`) for inline links.

**Do** pin component radii to the named registry: pill buttons, 12px cards,
8px inputs, 4px badges. New components should pick from the `--radius-*`
ladder before declaring custom values.

**Don't** mix font weights below 510 with weights above 590 in the same
heading — Linear's variable axis is tuned to step in increments of 80 units,
not 100.

**Don't** apply chromatic status colors (red/green/orange/yellow/blue) outside
their semantic context. They are not decorative.

**Don't** rely on the shadow tokens — they are aliased to `--shadow-none`
intentionally. Elevation is luminance.

## Implementation

**Stack**
- Frontend framework: React (Next.js — inferred from `_next/static` chunks
  observed in CSS metadata and bundler-style hashed class names like
  `Button_variant-primary__K5Ty_`)
- CSS strategy: CSS Modules + custom-property design tokens; Tailwind not
  detected
- Self-hosted typography: `Inter Variable` + `Berkeley Mono` (woff2,
  weight range 100–900) served from `static.linear.app/fonts/`
- Tiempos Headline declared as `--font-serif-display` fallback (license-bound,
  not self-hosted)

**Token system**
- Source of truth: `:root` CSS variables declared in the global stylesheet
  served from `linear.app`
- Theme switching: `[data-theme=light]` overrides — light theme redeclares
  `--color-bg-primary: #fff`, `--color-bg-secondary: #f9f8f9`, with text
  tokens flipped accordingly
- Translucent layer: `--color-border-translucent`,
  `--color-border-translucent-strong`, and `--color-bg-translucent` carry
  alpha — preserve them as literal `rgba()` in production, not 6-digit hex

**Component anatomy**
- Component class names follow the pattern `[Component]_[modifier]__[hash]`
  (CSS Modules with stable hash suffixes), e.g. `Button_variant-primary__K5Ty_`
- Token-bundle approach: each size variant redeclares scoped vars
  (`--button-height`, `--button-padding`, `--button-font-size`,
  `--button-gap`) so the base `.Button_variant__1FJO9` rule reads them once
- Reproducing the system in a fresh codebase: emit the `:root` token set
  verbatim, then declare component classes that consume the scoped vars

**Token → utility mapping**

| Intent | Token | Resolved (dark) |
|---|---|---|
| Page background | `--color-bg-primary` | `#08090a` |
| Card surface | `--color-bg-level-1` | `#0f1011` |
| Modal surface | `--color-bg-level-2` | `#141516` |
| Primary CTA fill | `--color-brand-bg` | `#5e6ad2` |
| Inline link | `--color-accent` | `#7170ff` |
| Body text | `--color-text-primary` | `#f7f8f8` |
| Muted text | `--color-text-tertiary` | `#8a8f98` |
| Hairline border | `--color-border-primary` | `#23252a` |
| Glass border | `--color-border-translucent` | `rgba(255,255,255,0.05)` |
| Pill radius | `--radius-rounded` | `9999px` |
| Card radius | `--radius-12` | `12px` |
| Input radius | `--radius-8` | `8px` |
| Body font | `--font-regular` | Inter Variable |
| Mono font | `--font-monospace` | Berkeley Mono |
| Body weight | `--font-weight-normal` | 400 |
| Title weight | `--font-weight-semibold` | 590 |

**Regenerate command**
- N/A — Linear ships its design tokens as static CSS. Reconstruction in a
  Sinkra-Hub consumer project should mirror the `:root` declaration set as a
  single CSS file, then layer `[data-theme=light]` overrides.

## Agent Implementation Contract

**Primary goal.** Recreate Linear as a dark-default product development system: near-black canvas, cool indigo accent, Apple-glass restraint, compact controls, and precise typography. It is not a generic dark SaaS theme and should not expose a light/dark toggle unless the product explicitly needs it.

**Tailwind/shadcn conversion.** Map `--background` to `#08090a`, `--foreground` to `#f7f8f8`, `--card` to `#141516`, `--primary` to `#5e6ad2`, `--primary-foreground` to `#ffffff`, `--secondary` to `#1c1c1f`, `--accent` to `#7170ff`, `--muted-foreground` to `#8a8f98`, `--border` to `#23252a`, `--ring` to `#7170ff`, and `--radius` to `0.5rem`. Override shadcn focus and hover states to feel subtle: faint border lift, low alpha fills, no neon glow.

**Responsive behavior.** Collapse panels into a single-column command-center layout on mobile, but keep density high and labels compact. Preserve dark-default surfaces and avoid large marketing whitespace.

**Use.** Indigo CTAs, muted metadata, minimal line dividers, compact cards, Berkeley Mono for code-like details, and low-contrast dark surface layering.

**Avoid.** Bright gradients, thick borders, white cards, oversized pills, default shadcn hover darkening, and decorative icons.

**Known gaps for agents.** Linear's best fidelity comes from micro-interactions and exact opacity steps. When uncertain, choose less contrast and less motion rather than more.

---
<!-- migrated from apps/design/src/data/designs/linear/DESIGN.md -->