# AIOX

> Category: AI & LLM
>
> Brutalist-technical AI orchestration system. Lime signature, dark cockpit, warm cream typography, HUD overlays.

## Palette

- **primary:** `#D1FF00`
- **primary-foreground:** `#050505`
- **secondary:** `#1D1F19`
- **secondary-foreground:** `#F4F4E8`
- **tertiary:** `#3D3D3D`
- **neutral:** `#9C9C9C`
- **background:** `#050505`
- **foreground:** `#F4F4E8`
- **surface:** `#050505`
- **surface-foreground:** `#F4F4E8`
- **card:** `#0F0F11`
- **card-foreground:** `#F4F4E8`
- **popover:** `#1A1A1C`
- **popover-foreground:** `#F4F4E8`
- **muted:** `#1A1A1C`
- **muted-foreground:** `#9C9C9C`
- **accent-foreground:** `#D1FF00`
- **destructive:** `#ED4609`

## 1. Visual Theme & Atmosphere

AIOX reads as **dark cockpit with neon signature** — a brutalist-technical operating system, not a generic AI SaaS. The surface is closer to a terminal HUD than a marketing landing page: near-black canvas (`#050505`), warm cream type (`#F4F4E8` — paper-under-lamp, slightly analog), and a single electric accent (neon lime `#D1FF00`) reserved for focus rings, primary actions, and the AIOX logo accent.

The fundamental brand decision: **one accent, one canvas, one type color — everything else is structural**. Lime is the signature, never decorative. Borders carry separation, not shadows. Surface tiers carry depth, not elevation. The system wears its own wiring as ornament — bracket prefixes (`[00]`, `[AIOX]`, `[ESC]`), blinking cursors, mono-typed CSS variable refs surfaced as decoration, unicode structural dividers (`·`, `/`, `_`).

The brand line — *"A IA é só a seta. O X é seu."* — is the tone in one sentence: declarative, second-person, direct, technical. PT-BR by default; addresses the reader as `você`, never passive voice. Manifesto-grade rhetoric. Anti-hype. Pro-operator.

Dark mode is the *primary* product context. Most screens are dark. Light mode (`.brandbook-root` scoped variant or top-level `.light`) is reserved for docs/blog and light-tenant overlays. Both modes share the same lime signature and the same component library — only the semantic token bindings flip.

## 2. Color Palette & Roles

**Lime** `#D1FF00` — the signature. Neon lime from OKLCH `0.934 0.2264 121.95` — a single chroma point that cannot be substituted. Reserved for focus rings, primary CTAs, glow halos, the AIOX logo accent, and the *only* non-neutral fill in most compositions. Never used decoratively. Never tiled. Never gradient-filled. The lime carries depth through its **15-step pre-computed alpha scale** (2%, 3%, 4%, 5%, 6%, 8%, 10%, 12%, 15%, 20%, 25%, 40%, 50%, 75%, 90%) — the system never darkens or lightens the base hex.

**Cream** `#F4F4E8` (rgb 244/244/232) — warm cream on dark, the canonical paper color. Default foreground type on near-black. Slightly off-white on purpose: the warmth prevents clinical reading. **Warm-white** `#FFFFED` is the brand lockup ceiling. **Cream-alt** `#F5F4E7` and **cream-ui** `#F5F5ED` are the lighter UI cream variants.

**Ink** `#1D1F19` — near-black body type on light surfaces. OKLCH `0.235 0.0116 122.3` — a greenish-warm ink, not pure black, that pairs with cream without reading clinical.

**Surface tier ladder (dark cockpit):** `void` `#000000` (overlay anchor only) → `surface-deep` `#0A0A0C` (sunk surface) → `dark` `#050505` (canvas) → `surface-panel` `#111113` (default panel) → `surface-dark` `#0F0F11` (elevated card) → `surface-hover` `#151518` (hover) → `surface-overlay` `#1A1A1C` (popover/dialog) → `surface-console` `#12130F` (terminal panel, faint lime tint, OKLCH h=118) → `surface-alt` `#1C1E19` (alt panel, lime-tinted) → `surface-hover-strong` `#181635` (pressed — violet-lime mix, brandbook signature). Components gain weight by surface shift, never by shadow.

**Foreground ramp on dark:** `cream` `#F4F4E8` (default) → `fg-meta` `#9C9C9C` (metadata) → `fg-muted` `#BCBCBC` (muted) → `fg-muted-legacy` `#686868`.

**Borders are alpha-based, not solid:** `--border` is `rgba(156, 156, 156, 0.15)` (1px hairline). `--border-strong` brightens to `0.45` for emphasis. `--border-subtle` softens to `0.10`. Hairline borders are *the* primary separator mechanism — adapt naturally to every surface tier.

**Secondary accents — sparing.** **Blue** `#0099FF` for informational and data viz; never mixed with lime on the same surface element. **Flare** `#ED4609` — warm orange-red. Destructive states and critical alerts. Replaces "medical red" — the brand posture is too technical for pure red, flare carries more editorial weight.

**Semantic feedback (two tiers).** Tier 1 button-ready: `success` `#22C55E`, `warning` `#F59E0B`, `error` `#EF4444`. Tier 2 status-ready (lighter, badge/dot scale): `status-success` `#4ADE80`, `status-warning` `#FBBF24`, `status-error` `#F87171`, `status-info` `#60A5FA`.

**Gold alt-theme.** A single parallel theme exists: `gold` `#DDD1BB` replaces lime in alternate-tenant contexts (`gold-dark` `#A89768`, `gold-wash` `#F1E9D6`). Never render lime and gold on the same surface — they are alternate themes, not siblings.

## 3. Typography Rules

**Three faces, strict roles, no exceptions.**

**TASA Orbiter Display** (`--font-bb-display`) — self-hosted OTF, variable weight 700–900. Used ALL CAPS with `-0.05em` tracking for hero, section titles, and the word *AIOX* itself. A single display moment per page. Never mixed with display variants within the same section. Without the OTF, display falls back to Geist Bold and loses identity (do not block shipment, but document the substitution).

**Geist 300–900** (`--font-bb-sans`) — body, UI, labels, forms. Reads as precise and slightly technical. Pairs cleanly with the display face without competing. Weight hierarchy: 400 body, 500 meta/nav, 600 h5/labels, 800 bold emphasis. Variable font.

**Geist Mono 400–500** (`--font-bb-mono`) — HUD overlays, nav tickers, bracket annotations, timestamps, code, CSS variable refs surfaced as decoration. Roboto Mono is the OSS fallback. Mono is the *primary* structural label face, not a code-block afterthought.

**Scale.** Hero fluid clamp `clamp(3rem, 8vw, 6.5rem)` maxing at 104px. Display-1 fixed at 64px. Display-2 clamp `clamp(2rem, 4vw, 2.5rem)` maxing at 40px. Line-height 1–1.05, tight negative tracking `-0.05em` to `-0.03em`. Headings: h1 40px · h2 32px · h3 24px · h4 20px (TASA Orbiter 800). h5 shifts to Geist 600 at 18px — the register changes from editorial display to UI heading. Body: `body-lg` 18px/1.6 (marketing prose); `body` 16px/1.65 (default); `body-sm` 14px/1.5 (dense UI). Meta/HUD (Geist Mono): `caption` 12px/1.4 Geist sans; `label` 12px/1.3 mono +0.15em; `eyebrow` 10px/1.2 mono +0.20em; `bracket` 10px/1 mono +0.12em; `micro` 9px/1.2 mono +0.14em; `mono` 14px/1.5 mono (code blocks).

**Case discipline.** Display ALL CAPS with -0.05em tracking. Headings UPPERCASE. Body sentence case. Nav/labels UPPERCASE mono. Inline emphasis in `[BRACKETS]`. Never mix cases on the same surface without intent. Eyebrows always pair with bracket prefixes in the HUD register: `[00] MANIFESTO // CORE BELIEF`, `[AIOX] — SINGLE SOURCE OF TRUTH`, `[ULT] LATEST OPERATION`.

Never use more than two type weights on a single screen. Never stack two display-sized headings on the same vertical axis.

## 4. Components

**Buttons.** The primary button is **lime fill on dark canvas** (`#D1FF00` background, `#050505` text), 0px radius, 44px height. No shadow by default. On hover, gains a lime glow halo: `0 0 24px rgba(209, 255, 0, 0.25)` — the *only* non-border elevation idiom. Secondary: transparent background, cream text, hairline border (`rgba(156, 156, 156, 0.45)`). On hover, fills with `--lime-10` and shifts text to lime. Ghost: text only, no border, zero radius. Destructive uses flare (`#ED4609`) — never red. Site CTA is hero-scale: 60px height, 0px radius, generous mono label.

**Cards.** Dark surface (`#0F0F11`), 0px radius, 24px padding, 1px hairline border (`rgba(156, 156, 156, 0.15)`). **No shadow.** On hover, background shifts to `#151518` (surface-hover) and border brightens to `rgba(156, 156, 156, 0.24)`. The flat-with-tier-shift pattern is the brand's signature interaction — depth through surface, not shadow.

**Inputs.** Surface-dark background, 0px radius, 1px alpha hairline border. Lime focus ring at 50% alpha + 3px offset. Invalid state swaps text and border to flare (never red). Disabled at 0.5 opacity.

**Navigation.** 72px height, near-black background with `backdrop-filter: blur(10px)` (`--glass-blur`), hairline bottom border. Nav links in Geist Mono 500 +0.10em UPPERCASE at 12px. CTA button uses the same lime primary pattern at 44px height and 0px radius. Navigation states use hard rectangular slabs, never pills.

**HUD components — the brand's content idioms.** `mono-label`: lime text in Geist Mono 12px +0.15em UPPERCASE. `section-label` (eyebrow with bracket prefix): `[00] MANIFESTO` rendered in lime Geist Mono 10px +0.20em UPPERCASE. `bracket` annotation: 10px +0.12em UPPERCASE inline marker. These are *content components*, not utility styles — they carry the HUD register.

**Surfaces & cards.** `article-card`, `author-card`, `job-listing-card`, `team-card`, `office-card`, `device-mockup-frame`. All flat, 1px hairline border, no shadow. Border brightens on hover. Block-accent variants use a 3px left border in semantic color (lime/blue/flare).

**Data & feedback.** Badges use bracket typography (Geist Mono 10px +0.12em UPPERCASE). Alerts use flat strip with left 3px border (no full-bleed fill). Progress: lime fill on surface-panel track. Skeleton: surface-hover background with subtle pulse. Charts: surface-dark background, lime/blue/flare data series.

**Product-specific.** `ontology-explorer` (node-graph UI on `surface-console` `#12130F`), `org-chart-node` (team hierarchy), `pricing-benefit` and `post-benefit` (feature row).

## 5. Layout Principles

**Architectural grid. Editorial spreads. Quartered viewports.**

Max content width **1400px**, with a `--bb-gutter` formula — `max(1.5rem, calc((100% - 1400px) / 2 + 1.5rem))` — that provides automatic edge padding. **Reading column** caps at 640px. **Inline media** at 880px.

**Grid systems:** 4-column for hero/editorial/manifesto spreads; 12-column fluid for dashboards; 8-column for condensed operational UI. **Quartered viewport** — the signature AIOX background technique. Four vertical border lines divide the viewport into quarters as structural decoration. Never interrupted by content; content sits *above* the grid. **Oversized word** — the brand word *AIOX* set at 20% opacity sits behind hero content at display-1 scale. Reserved for landing and manifesto sections.

**Spacing scale** — 4/8px rhythm: 0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96, 128. Most component-internal spacing uses 16px (`--sp-4`) and 24px (`--sp-6`); section gutters use 48–96px; page-level gaps use 96–128px.

**Z-layers — canonical stack, never use arbitrary z-index.** `base: 0` → `elevated: 1` → `sticky: 10` → `nav: 100` → `dropdown: 200` → `overlay: 300` → `modal: 400` → `toast: 500`. Sticky nav at top. Ticker strip may run *above* the nav as a secondary channel (mono, scrolling, low-contrast metadata).

## 6. Depth & Elevation

**No elevation shadows by default.** This is a brutalist system. Depth is conveyed through:

1. **Surface tiers** — canvas → surface-panel → surface-dark → surface-alt → surface-hover → surface-overlay. A component gains weight by surface shift, never by shadow.
2. **1px hairline borders** — `rgba(156, 156, 156, 0.15)` hairline; brightens to `0.24` on hover. Strong border `0.45` available for emphasis.
3. **Lime glow** — the *only* non-border elevation idiom. `--lime-glow` (`rgba(209, 255, 0, 0.25)`) used as focus ring halo and on primary CTAs on hover. No multi-stop shadow stacks.
4. **Glassmorphism is rare.** `--glass-blur: 10px` exists but is reserved for sticky nav overlays and rectangular tab nav. Never used for cards or modals.
5. **Modal overlay dim** — `rgba(61, 61, 61, 0.5)`. Warm gray overlay, not pure black — keeps the warm palette consistent.
6. **Gradients are rare.** One canonical gradient exists: `--gradient-dark-deep` (dark → surface → elevated → surface → dark at 135deg). Reserved for pitch deck slides and hero backgrounds. Never animated.

The brand shadow vocabulary, used sparingly: `elevation.overlay` (16px 40px — popovers/dropdowns over dark surfaces), `elevation.modal` (24px 64px — dialogs), `elevation.glow` (lime halo — interactive focus). Card shadows are `none`.

## 7. Do's and Don'ts

**Do:**

- Reserve lime (#D1FF00) for exactly one action per screen — primary CTA, focus ring, or lockup accent
- Use warm cream (#F4F4E8) for body text on dark — never pure white (#FFFFFF)
- Use ink (#1D1F19) for body text on light — never pure black (#000000)
- Stack short manifesto-grade sentences as rhetoric; use em-dashes and single-line paragraphs
- Prefer hairline borders (`rgba(156, 156, 156, 0.15)`) over shadows for separation
- Use mono + bracket prefixes (`[00]`, `[AIOX]`) as structural eyebrow labels
- Cap max content width at 1400px; use 4-column grid for hero / 12-column for dashboard
- Use unicode glyphs (`·`, `/`, `_`) as structural dividers
- Address the reader in second person (PT-BR `você`), never passive voice
- Use the 15-step lime alpha scale to adjust depth — never darken or lighten the base hex
- Ship the TASA Orbiter OTF with the CSS; without it, display falls back to Geist Bold and loses the brand
- Use the canonical z-layer stack (base 0 → toast 500); arbitrary z-index is forbidden

**Don't:**

- Use emoji — anywhere, ever. This brand is brutalist-technical
- Use photographic imagery as background — grid, dot, circuit, hazard patterns only
- Gradient-fill the lime — signature means solid
- Use more than one display moment per page
- Stack lime and gold on the same surface — they are alternate themes, not siblings
- Soften hero or headline containers past 0 radius
- Use elevation shadows on cards — use surface tier shift + hairline border
- Use red (#EF4444) as destructive in product UI — use flare (#ED4609); red reads medical
- Use pure white (#FFFFFF) for foreground type; use cream (#F4F4E8) or warm-white (#FFFFED) for brand lockups
- Break the HUD register — once you introduce bracket eyebrows, commit to them throughout the surface
- Darken/lighten the lime hex — adjust via alpha scale only
- Stack two display-sized headings on the same vertical axis

## 8. Responsive Behavior

Fluid section spacing: collapses from 128px → 96px → 64px → 40px as viewport shrinks. Container max 1400px with `--bb-gutter` margin formula. On mobile, single column with `clamp(1rem, 3vw, 2rem)` side padding. Type scale holds — do not reduce body size below 14px. Hero scales fluidly via `clamp(3rem, 8vw, 6.5rem)` — the brutalist negative tracking holds at every breakpoint. Nav collapses to hamburger; CTA button stays visible. The quartered grid borders adapt to 2-column at <768px and disappear at <480px (replaced by horizontal hairlines). Bracket prefixes shrink to 9px micro at small breakpoints but never disappear — the HUD register is always present.

## 9. Accessibility & Interaction

Use **WCAG AA** contrast as a release gate. Cream `#F4F4E8` on near-black `#050505` and ink `#1D1F19` on cream-alt `#F5F4E7` are the default accessible pairs. Lime `#D1FF00` is reserved as accent and focus color; avoid using lime as the *only* carrier of meaning (always pair with text label or icon).

All interactive elements must be keyboard reachable, visibly focused (lime ring with 3px offset), and at least 44px tall when used as primary tap targets. Focus rings use `rgba(209, 255, 0, 0.50)` with offset to remain visible on dark, light, and lime surfaces.

Respect reduced-motion preferences. Do not use `scale()` press effects, parallax, autoplay motion, decorative gradients, or motion that changes layout. Preferred transitions are color, border, background, opacity, and lime-glow halo around 150–200ms with `cubic-bezier(0.33, 0, 0.67, 1)` (easy-ease).

Cursor blink animations and ticker strips are decorative HUD signatures — they MUST be paused under `prefers-reduced-motion: reduce`.

## 10. Agent Prompt Guide

### Quick Color Reference

- **Primary CTA:** Lime `#D1FF00` on near-black `#050505` (44–60px height, 0px radius)
- **Brand accent:** Lime `#D1FF00` (focus rings, glow halos, logo accent — never decorative)
- **Page background (dark):** `#050505` near-black canvas
- **Page background (light):** `#F5F4E7` warm cream-alt
- **Card background (dark):** `#0F0F11` surface-dark (0px radius, 1px hairline)
- **Border:** `rgba(156, 156, 156, 0.15)` — alpha hairline, not solid
- **Body text on dark:** Cream `#F4F4E8` — never pure white
- **Body text on light:** Ink `#1D1F19` — never pure black
- **Muted text:** `#9C9C9C` (fg-meta) for HUD labels and metadata
- **Destructive:** Flare `#ED4609` (warm orange-red — replaces medical red)
- **Focus ring:** `rgba(209, 255, 0, 0.50)` lime at 50% alpha

### Example Component Prompts

```
Build an AIOX-style hero: near-black #050505 background, TASA Orbiter Display 104px
800 weight ALL CAPS with -0.05em tracking, Geist body at 18px/1.6 cream #F4F4E8,
lime #D1FF00 primary CTA at 44px height with 0px radius, ghost secondary button
with rgba(156,156,156,0.45) hairline border. Bracket eyebrow [00] AI ORCHESTRATION
SYSTEM in lime Geist Mono 10px +0.20em UPPERCASE above the hero.
```

```
Build an AIOX research card: surface-dark #0F0F11 background, 0px border-radius,
1px hairline border rgba(156,156,156,0.15), no shadow. On hover: background shifts
to #151518 (surface-hover) and border brightens to rgba(156,156,156,0.24). Card
title in TASA Orbiter Display 24px 800. Body in Geist 16px/1.65 cream. Bracket
eyebrow [ULT] LATEST OPERATION in lime mono +0.20em above title.
```

```
Build an AIOX navigation bar: 72px height, near-black background with backdrop-filter
blur(10px), hairline border-bottom. Brand AIOX logo on left in cream/lime variant.
Nav links in Geist Mono 500 +0.10em UPPERCASE at 12px. CTA button in lime #D1FF00
with #050505 text, 44px height, 0px radius. Sticky at top with z-index 100.
```

```
Build an AIOX dark editorial closing section: cream #F4F4E8 background, ink #1D1F19
text (the inverse — light section closes the dark page), lime CTA button #D1FF00,
no gradient, 96px vertical padding. The light section is the *contrast* moment —
all surrounding sections are dark. Bracket eyebrow remains lime even on cream.
```

```
Build an AIOX HUD overlay: bracket prefix [AIOX] in lime Geist Mono 10px +0.12em
UPPERCASE, mono label "// SINGLE SOURCE OF TRUTH" in cream Geist Mono +0.15em,
unicode dividers (· / _) between segments. Optional blinking cursor at line end.
This is the brand's signature decoration — wear the wiring as ornament, not cover.
```

### Iteration Guide

1. **Lime is the signature, not the body color.** If lime appears more than once per screen as a fill, reduce to one instance. Use the 15-step alpha scale for everything else.
2. **Body is Geist, headlines are TASA Orbiter.** Never reverse — TASA Orbiter at 16px reads heavy and brutalist (correct register only at 20px+); Geist at 64px reads thin and weak.
3. **Hairline borders, not solid.** `rgba(156, 156, 156, 0.15)` adapts to every surface tier. Never use solid `#3D3D3D` as the system border.
4. **Cards are surface-dark, not canvas.** `#0F0F11` background with 0px radius. Canvas (`#050505`) is the page, not the surface.
5. **Zero radius everywhere.** Buttons, inputs, cards, badges, nav states and hero containers all use 0px radius. Do not mix rounded UI into AIOX surfaces.
6. **Cards have no shadow.** Surface tier shift on hover (`#0F0F11` → `#151518`) carries the depth. Reserve shadow for popovers, modals, and the lime glow halo.
7. **Lime stays solid on every surface.** `#D1FF00` on `#050505`, on cream, on light — same hex. The alpha scale is the only legitimate variation.
8. **HUD register is binary.** Once you introduce a bracket eyebrow, the entire surface commits to the HUD vocabulary. No mixing with neutral marketing copy.
9. **PT-BR voice.** Address the reader as `você`. Manifesto-grade sentences. Em-dashes liberal. Never passive voice.
10. **Whitespace is architectural.** Section padding 96–128px, max width 1400px, reading column 640px. The grid is generous on purpose — brutalism is *not* density.

## 11. Implementation

Use this file as the portable source of truth for AIOX-style UI generation. It should work in any modern Next.js / React / Tailwind v4 / shadcn project without requiring repository-specific files.

**Stack origin:** Next.js 15 + React 19 + Tailwind CSS v4 + shadcn/ui + Radix Primitives + Lucide Icons + Framer Motion + Geist (Vercel) + TASA Orbiter Display (self-hosted OTF). Source of truth: `apps/aiox-brandbook/src/app/globals.css` (365 tokens) + `apps/aiox-brandbook/brandbook/styles/*.css`.

Recommended setup: publish the frontmatter tokens as CSS custom properties, map semantic slots to Tailwind/shadcn theme tokens, ship the TASA Orbiter OTF via `@font-face`, and keep component behavior aligned with the rules above.

**Key shadcn/Tailwind mappings:**

| DESIGN.MD token | Tailwind utility | Value |
|-----------------|-----------------|-------|
| `colors.primary` | `bg-primary` | `#D1FF00` (lime) |
| `colors.foreground` | `text-foreground` | `#F4F4E8` (cream on dark) |
| `colors.background` | `bg-background` | `#050505` (near-black, dark default) |
| `colors.card` | `bg-card` | `#0F0F11` (surface-dark) |
| `colors.border` | `border-border` | `rgba(156, 156, 156, 0.15)` |
| `colors.destructive` | `bg-destructive` | `#ED4609` (flare — NOT red) |
| `rounded.lg` | `rounded-none` | `0px` (cards) |
| `rounded.sm` | `rounded-none` | `0px` (buttons, inputs) |
| `rounded.none` | `rounded-none` | `0px` (hero, display) |
| `shadows.glow` | `shadow-[0_0_24px_rgba(209,255,0,0.25)]` | lime halo |

**Critical CSS snippet (dark mode default):**

```css
@font-face {
  font-family: "TASAOrbiterDisplay";
  src: url("/fonts/TASAOrbiterDisplay-Bold.otf") format("opentype");
  font-weight: 700 900;
  font-style: normal;
  font-display: swap;
}

:root {
  /* AIOX defaults to DARK */
  --background: #050505;
  --foreground: #F4F4E8;
  --primary: #D1FF00;
  --primary-foreground: #050505;
  --card: #0F0F11;
  --card-foreground: #F4F4E8;
  --border: rgba(156, 156, 156, 0.15);
  --ring: rgba(209, 255, 0, 0.50);
  --destructive: #ED4609;
  --radius: 0px;                        /* square by default */
  --radius-sm: 0px;                     /* button / input */
  --radius-none: 0px;                   /* hero / display */
  --lime-glow: rgba(209, 255, 0, 0.25);
  --font-display: 'TASAOrbiterDisplay', 'Geist', system-ui, sans-serif;
  --font-body: 'Geist', system-ui, sans-serif;
  --font-mono: 'Geist Mono', 'Roboto Mono', ui-monospace, monospace;
  --hairline: 1px solid var(--border);
  --bb-gutter: max(1.5rem, calc((100% - 1400px) / 2 + 1.5rem));
}

.light {
  /* Light overlay (docs / blog / light-tenant) */
  --background: #F5F4E7;
  --foreground: #1D1F19;
  --card: #FFFFFF;
  --card-foreground: #1D1F19;
  --border: rgba(156, 156, 156, 0.24);
}

/* Lime alpha scale — the depth mechanism */
:root {
  --lime-2: rgba(209, 255, 0, 0.02);
  --lime-10: rgba(209, 255, 0, 0.10);
  --lime-15: rgba(209, 255, 0, 0.15);
  --lime-25: rgba(209, 255, 0, 0.25);
  --lime-50: rgba(209, 255, 0, 0.50);
}

/* Z-layer governance */
:root {
  --layer-base: 0;
  --layer-elevated: 1;
  --layer-sticky: 10;
  --layer-nav: 100;
  --layer-dropdown: 200;
  --layer-overlay: 300;
  --layer-modal: 400;
  --layer-toast: 500;
}
```

**Component source root:** `apps/aiox-brandbook/src/components/`. **Regenerate command:** none required — tokens are hand-curated in `globals.css`. **Drift detection:** run `npx @google/design.md diff apps/aiox-brandbook/DESIGN.MD apps/design/src/data/designs/aiox/DESIGN.MD` to surface token-level divergence between business DS and gallery export.

---
<!-- migrated from apps/design/src/data/designs/aiox/DESIGN.md -->