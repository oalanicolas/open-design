# Anthropic

> Category: Commerce & Retail
>
> AI research company. Slate CTA, clay accent, ivory editorial canvas.

## Palette

- **primary:** `#141413`
- **primary-foreground:** `#faf9f5`
- **secondary:** `#f0eee6`
- **secondary-foreground:** `#141413`
- **tertiary:** `#788c5d`
- **neutral:** `#5e5d59`
- **background:** `#faf9f5`
- **foreground:** `#141413`
- **surface:** `#faf9f5`
- **surface-foreground:** `#141413`
- **card:** `#ffffff`
- **card-foreground:** `#141413`
- **popover:** `#ffffff`
- **popover-foreground:** `#141413`
- **muted:** `#f0eee6`
- **muted-foreground:** `#5e5d59`
- **accent:** `#d97757`
- **accent-foreground:** `#faf9f5`

## 1. Visual Theme & Atmosphere

Anthropic.com reads as a calm research institution, not generic AI SaaS. The surface is closer to a considered publication than a software landing page — warm ivory paper, deep slate ink, one clay brand color, generous whitespace, and restrained elevation. The page feels composed and literary.

The fundamental brand decision: **slate-dark is the action color, clay is the identity accent**. Primary CTAs are near-black buttons on an ivory canvas. Clay appears on the brand mark, focus rings, input checked states, and hover links — but never as the primary button fill. This keeps the ivory field from feeling warm-aggressive.

## 2. Color Palette & Roles

**Slate** (`#141413` → `#3d3d3a` → `#5e5d59`) is the foreground stack. Slate-dark is body text, primary CTA background, borders, and the default link color. Slate-medium is the hover state of the primary CTA. Slate-light is muted/secondary text.

**Ivory** (`#faf9f5` → `#f0eee6` → `#e8e6dc`) is the surface stack. Ivory-light is the canonical page background. Ivory-medium is elevated surfaces (secondary backgrounds, muted areas). Ivory-dark is used for input borders and hairlines where a solid fallback is needed.

**Clay** `#d97757` — the single warm accent. Focus rings, checked inputs, brand marks, editorial accent panels. Clay-deep `#c6613f` is the hover state. Clay is never the primary CTA background on the marketing site.

**Borders are alpha-based**: `--border: #1414131a` (slate at 10% opacity). This is not ivory-dark — it is a slate overlay that adapts naturally to any background surface. Hover border bumps to `#14141333` (20% opacity).

**Cards use white** (`#ffffff`), not ivory-medium. On hover, the card background shifts to `--card-faded: #1414131a` (slate 10%), which reads as a warm gray overtone on the white surface.

**Olive** `#788c5d` — affirmative/informational lozenges. Not success green. **Sky** `#6a9bcc` — rare informational accent. **Fig, coral, heather, cactus** — palette extras for editorial richness.

**Semantic feedback:** `success: #2f7613` (green), `warning: #865a07` (amber), `destructive: #b43232` (red). Do not repurpose clay for errors.

## 3. Typography Rules

The system codes a clear dual-voice split: **Anthropic Serif for body and editorial prose, Anthropic Sans for display headings, UI labels, and navigation.**

**Anthropic Serif** — body prose, editorial leads, long-form reading. Variable font (300–800), roman and italic. Weight 400 in prose. Weight 400 also for large display moments (marketing hero) — Serif at 72px+ is the brand's most distinctive typographic move. Line-height 1.4–1.55, tracking 0em for body; `-0.02em` for large display sizes.

**Anthropic Sans** — headings (h2 and below), UI labels, eyebrows, navigation, buttons. Variable font. Primary weights: 400 (body-adjacent contexts), 500 (labels, eyebrow, buttons), 600 (subtitles, subheadings), 700 (h1-style headings). Line-height 1.1 for display, 1.2 for subheadings. Tracking `-0.02em` at heading scale, `-0.005em` at label scale, `0em` for body.

**Anthropic Mono** — code, URLs, model names, technical strings. Weight 400. JetBrains Mono fallback. Line-height 1.5.

**Case discipline:** sentence case everywhere. No uppercase transformations on any typographic role — buttons, eyebrows, nav, headings all use `text-transform: none`.

## 4. Components

**Buttons.** The primary button is near-black (`#141413`) with ivory text, 4px radius, 48px height. It carries Anthropic's signature inset highlight shadow: `inset 0 6px 12px rgba(255,255,255,0.12), inset 0 1px 1px rgba(255,255,255,0.19)` — this gives the flat dark button a subtle glass-like depth without looking glossy. Hover shifts to slate-medium (`#3d3d3a`). No press scale transform.

Secondary button: transparent background, slate-dark text and border. On hover, inverts to slate-dark fill with ivory text (same as primary). Ghost/tertiary: transparent with alpha hairline border, inherits text color.

**Cards.** White background (`#ffffff`), 8px radius, 24px padding. Default shadow: `0 1px 6px rgba(0,0,0,0.10)`. On hover: background shifts to `#1414131a` (warm gray overtone) and shadow lifts with a soft three-stop cascade. The card-faded hover pattern is the brand's signature interaction — it's not a shadow elevation, it's a surface tint.

**Inputs.** Ivory background, 4px radius, 1px alpha hairline border (`#1414131a`). Clay focus ring. Checked state fills with clay. Disabled: 0.5 opacity.

**Navigation.** 64px height, ivory-light background, alpha hairline bottom border. Nav links: Anthropic Sans 500 at detail scale. CTA button uses the same dark slate primary pattern at reduced height (44px).

## 5. Layout Principles

Spacing base: `0.25rem` (4px). Common rhythm: 16/24/32px local, 96/128px editorial sections. Container max: 1400px (wider than typical — gives editorial content room to breathe). Reading column: 640px. Inline media: 880px. Full text measures at ~75ch.

Section spacing uses fluid clamps. Collapse gracefully without jarring jumps. On mobile, reduce section padding before reducing font size.

Radius system: `4px` (small: buttons, chips, inputs) → `8px` (main: cards, avatars, panels) → `16px` (large: alerts, featured blocks) → `9999px` (pill). Do not use 16px for standard cards.

## 6. Depth & Elevation

Depth is shallow. The primary depth signals are surface tints (card-faded hover) and alpha borders, not shadows. Shadows appear only on interactive hover states and floating elements.

The brand shadow vocabulary: `elevation.raised` (1px 6px — card default), `elevation.floating` (soft three-stop — card hover), `elevation.overlay` (16px 40px — popovers), `elevation.modal` (24px 64px — dialogs). The brand-specific `--shadow-clay` (16px 40px with clay color) is used for primary CTA elevation moments.

## 7. Do's and Don'ts

Do: ivory canvas, slate-dark CTA, clay accent (focus/links/brand), Serif body and large hero, Sans headings and UI, sentence case, 8px card radius, alpha borders, 4px button radius, inset-highlight button shadow.

Do not: use clay as the primary button fill, use 16px radius on standard cards, use solid `#e8e6dc` as border (it should be `#1414131a` alpha), uppercase any text, add `scale()` press transforms, use Serif for compact UI labels, make cards have `none` shadow by default (they have `0 1px 6px`).

## 8. Responsive Behavior

Fluid section spacing: collapses from 128px → 96px → 64px as viewport shrinks. Container max 1400px with generous margin. On mobile, single column with `clamp(2rem, 3vw, 5rem)` side padding. Type scale holds — do not reduce body size below 16px. Nav collapses to hamburger; CTA button stays visible.

## 9. Accessibility & Interaction

Use WCAG AA contrast as a release gate. Slate text on ivory and ivory text on slate are the default accessible pairs. Clay is an accent/focus color; avoid using clay as the only carrier of meaning.

All interactive elements must be keyboard reachable, visibly focused, and at least 44px tall when used as primary tap targets. Focus rings use clay `#d97757` with enough offset to remain visible on ivory, white, and slate surfaces.

Respect reduced-motion preferences. Do not use scale press effects, parallax, autoplay motion, decorative gradients, or motion that changes layout. Preferred transitions are color, border, background, opacity, and shallow shadow changes around 150–200ms.

## 10. Agent Prompt Guide

### Quick Color Reference

- **Primary CTA:** Slate dark `#141413` (buttons, heavy emphasis)
- **Brand accent:** Clay `#d97757` (focus rings, links hover, checked inputs, brand mark)
- **Page background:** Ivory light `#faf9f5`
- **Card background:** White `#ffffff` (hover: `rgba(20,20,19,0.10)`)
- **Border:** `rgba(20,20,19,0.10)` — alpha, not solid
- **Body text:** Slate dark `#141413`
- **Muted text:** Slate light `#5e5d59`
- **CTA hover:** Slate medium `#3d3d3a`

### Example Component Prompts

```
Build an Anthropic-style hero: ivory-light background, large Anthropic Serif 72px 400
heading with -0.02em tracking, Anthropic Serif body at 20px/1.4, slate-dark primary
CTA with inset-highlight shadow, ghost secondary button with alpha hairline border.
```

```
Build a research card: white background, 8px border-radius, alpha border
rgba(20,20,19,0.10), soft shadow 0 1px 6px rgba(0,0,0,0.10). On hover: card background
shifts to rgba(20,20,19,0.10) and shadow lifts to the three-stop cascade.
```

```
Build a navigation bar: 64px height, ivory-light background, alpha hairline border-bottom.
Brand name in Anthropic Sans Semibold 600. Nav links in Anthropic Sans 500 at 15px.
CTA button in slate-dark #141413, 44px height, 4px radius, ivory text.
```

```
Build a dark editorial closing section: slate-dark #141413 background, ivory-light
text, clay CTA button (#d97757), no gradient, 96px vertical padding. Clay holds its
warmth on the dark surface — do not neutralize to gray.
```

### Iteration Guide

1. **Slate is the light-mode action color, clay is the identity.** If a light-mode primary CTA is clay-colored, correct it to slate-dark. Use clay for focus, links, brand marks, checked inputs, and dark/inverse CTA moments.
2. **Body is Serif, headings are Sans.** Anthropic Serif at 18–20px for prose. Sans for anything interactive or compact.
3. **Alpha borders, not solid.** `rgba(20,20,19,0.10)` adapts to every surface. Never `#e8e6dc` sólido as the system border.
4. **Cards are white, not ivory.** `#ffffff` background. Ivory surfaces are the page background (`#faf9f5`) and secondary areas (`#f0eee6`).
5. **8px card radius, 4px button radius.** Do not use 16px for standard cards.
6. **Button shadow has inset highlight.** The signature: `inset 0 6px 12px rgba(255,255,255,0.12)` gives the dark button depth without gloss.
7. **Clay on dark backgrounds stays clay.** `#d97757` on `#141413` is the intended dark-mode CTA combination.
8. **Whitespace is generous.** Section padding 96–128px, max width 1400px, reading column 640px.

## 11. Implementation

Use this file as the portable source of truth for Anthropic-style UI generation. It should work in any modern React/Tailwind/shadcn project without requiring repository-specific files.

Recommended setup: publish the frontmatter tokens as CSS custom properties, map semantic slots to Tailwind/shadcn theme tokens, and keep component behavior aligned with the rules above.

**Key shadcn/Tailwind mappings:**

| DESIGN.md token | Tailwind utility | Value |
|-----------------|-----------------|-------|
| `colors.primary` | `bg-primary` | `#141413` (slate) |
| `colors.accent` | — | `#d97757` (clay — use via CSS var) |
| `colors.background` | `bg-background` | `#faf9f5` |
| `colors.card` | `bg-card` | `#ffffff` |
| `colors.border` | `border-border` | `rgba(20,20,19,0.10)` |
| `rounded.lg` | `rounded-lg` | `8px` |
| `rounded.sm` | `rounded-sm` | `4px` |

**Critical CSS snippet:**

```css
:root {
  --background: #faf9f5;
  --foreground: #141413;
  --primary: #141413;
  --primary-foreground: #faf9f5;
  --card: #ffffff;
  --border: rgba(20, 20, 19, 0.10);   /* alpha — not solid ivory-dark */
  --ring: #d97757;                     /* clay focus ring */
  --radius: 0.5rem;                    /* 8px */
  --surface-inverse: #141413;
  --surface-inverse-foreground: #faf9f5;
}
```

---
<!-- migrated from apps/design/src/data/designs/anthropic/DESIGN.md -->