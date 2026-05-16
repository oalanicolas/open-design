# AIOX Brandbook

> Category: Digital Product
>
> Brand guidelines bento grid dashboard

## Palette

- **primary:** `#d1ff00`
- **secondary:** `#23241d`
- **tertiary:** `#0099ff`
- **neutral:** `#0f0f11`
- **surface:** `#0f0f11`
- **text:** `#f5f4e7`
- **text-muted:** `#f5f4e7`
- **border:** `#9c9c9c`
- **error:** `#ef4444`
- **success:** `#0099ff`
- **lime:** `#d1ff00`
- **dark:** `#050505`
- **cream:** `#f5f4e7`
- **cream-warm:** `#fdfbf2`
- **dim:** `#f5f4e7`
- **meta:** `#b0b0b0`
- **charcoal:** `#5c5c5c`
- **flare:** `#d96a3f`

## Overview

AIOX Brandbook is a **dark cockpit** identity system. The premise is operational: an AI-orchestration framework that should look like the bridge of a craft, not a marketing site. One radioactive accent — Kinetic Limon `#D1FF00` — sits on a near-black canvas (`#050505`), separated by hairline borders rather than fills. Components are **square by default** (`border-radius: 0`), padding is roomy, motion is restrained (200–700ms cubic-bezier eases). The voice is technical, premium, and uncluttered; whitespace is generous and the type hierarchy alternates between TASA Orbiter Display 800 for declarative headlines and Geist Sans for utility text. The design archetype scores 100/100 against Apple's glass-and-spacing language, but the palette is intentionally inverted — graphite instead of porcelain, lime instead of ocean blue.

## Colors

The palette is mono-with-accent. **Kinetic Limon (`#d1ff00`)** is the only saturated color in the system and carries every primary action: CTAs, focus rings, hover glows, accent borders, brand glyph fills. It is paired exclusively with **Void Dark (`#050505`)** as the foreground/background contract on lime surfaces (`--primary-foreground: var(--bb-dark)`).

The neutral spine runs from **Void Dark `#050505`** → **Surface `#0f0f11`** → **Surface Alt `#23241d`** → **Charcoal `#5c5c5c`** → **Meta `#b0b0b0`** → **Cream `#f5f4e7`** → **Warm White `#fdfbf2`**. Surfaces are differentiated by 1–6% lightness shifts, never by hue.

**Borders are alpha-blended hairlines, not solid lines.** The source CSS declares `--bb-border: #9c9c9c26` (≈15% alpha), `--bb-border-strong: #9c9c9c40` (≈25%), and a lime-tinted variant `--bb-border-strong: #d1ff0033` in `.dark`. Because the DESIGN.md spec accepts only 6-digit hex, the frontmatter exposes the base color `#9c9c9c` and consumers must apply the alpha at render time (`color-mix` or `rgba`).

**Dim text** is the same pattern: `--bb-dim: #f5f4e766` is cream rendered at ~40% alpha, used for secondary type, helper text, and disabled-state inheritance. The token name `dim` should be preserved in implementations because it is referenced by name in component CSS (`color: var(--dim)` in `.btn`, `.card`, `.badge`).

The accent ramp `--bb-accent-02` through `--bb-accent-90` (13 stops of `#d1ff00` at 2% → 90% alpha) is the engine of glow effects, hover rings, focus rings, and translucent panels. `--lime-glow: #d1ff0040` (25%) is the canonical hover shadow; `--bb-accent-15: #d1ff0026` is the canonical card-hover inset border.

**Status colors** are deliberately sparse: `--bb-error #ef4444`, `--bb-warning #f5b340`, `--bb-blue #0099ff`. The system has **no dedicated success green** — informational blue doubles as success/confirmation, consistent with the cockpit metaphor (blue = nominal, lime = active, red = alert).

`--bb-flare #d96a3f` is a warm-orange secondary accent used sparingly in editorial and section dividers.

## Typography

Three families do all the work:

- **TASA Orbiter Display 800** — declarative headlines (h1, h2, hero statements). All weights 400/500/600/700/900 are also self-hosted via cdnfonts but the brandbook uses 800 almost exclusively for display. Tight `-0.05em` letter-spacing reinforces the cockpit/HUD feeling. Reserve for h1/h2 only.
- **Geist Sans (variable 100–900)** — every other piece of text: subheadings, body, UI labels (when not mono), navigation. Default body weight is 400, semibold 600 for h3/h4, medium 500 for buttons.
- **Geist Mono (variable 100–900)** — HUD labels, badges, inline code, terminal-flavored UI. Buttons use `.65rem` mono with weight 500. Uppercase + tracking 0.08em for ALL-CAPS labels (status pills, section eyebrows).

`GeistSans Fallback` and `GeistMono Fallback` are local-only metric-matched fallbacks declared via `ascent-override`/`descent-override`/`size-adjust` to prevent CLS while the variable woff2 loads. Implementations should preserve the dual `@font-face` pattern.

`TASA Orbiter Deck` and `TASA Orbiter Text` are present in `@font-face` (weights 400/500/600/700) but unused on this page — they exist for editorial body in pitch decks (`.brandbook-root .slide-v2` scope). Treat them as optional and load only when slide surfaces render.

The hierarchy is **declarative-then-utilitarian**: TASA Display 800 carries h1/h2 with brutalist conviction, Geist takes over from h3 down with a softer semibold/regular cadence. There is no editorial serif and no decorative cursive — the system is intentionally narrow.

## Layout

The system uses **Tailwind v4** spacing primitive `--spacing: 0.25rem` (4px) as the base unit and overlays a brandbook-specific gutter:

```css
--bb-gutter: max(1.5rem, calc((100% - 1400px) / 2 + 1.5rem));
```

That gutter caps content at 1400px and falls back to 1.5rem padding on narrow viewports — a wide-canvas posture that suits the dashboard / cockpit metaphor.

**Radius philosophy is bimodal**: components that look like CLI affordances (buttons, inputs, badges) are **square (`border-radius: 0`)**. Containers that frame content (cards, panels, modals) use **`--radius-lg: 12px`**. The `--radius-2xl: 24px` token exists but is reserved for hero / brand panels. Pills (`--radius-full: 9999px`) appear only on legacy chip components and avatar masks.

**Padding scale** observed in components:

| Component | Padding |
|---|---|
| Button (md) | `0.65rem 1.5rem` (10.4px / 24px) |
| Button (sm) | `0.4rem 1rem` |
| Button (lg) | `0.85rem 2rem` |
| Card | `1.5rem` (24px) |
| Card header | `0.75rem 1.5rem` |
| Input | `0.65rem 1rem` |
| Badge | `0.25rem 0.75rem` |

**Motion** uses three eases:

- `--bb-ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1)` — overshoot for entries
- `--bb-ease-smooth: cubic-bezier(0.25, 0.1, 0.25, 1)` — default
- `--bb-ease-decel: cubic-bezier(0, 0, 0.2, 1)` — exits

Durations: `--bb-dur-fast: 0.2s`, `--bb-dur-medium: 0.4s`, `--bb-dur-slow: 0.7s`. Interactive transitions on buttons are `all 0.2s ease` (the most common pattern); cards use `box-shadow 0.3s ease` so the hover ring fades softly.

**Container queries** are used inside slide surfaces (`--slide-space-xs..xl: clamp(...)`) so deck content scales with its frame, not the viewport. This is rare outside the slide compositor.

## Components

**Buttons** (`.btn`) are **square, transparent-by-default, type-led**. The base shape carries `border-radius: 0`, `background: transparent`, `padding: 0.65rem 1.5rem`, font weight 500, font size `0.65rem` (Geist Mono uppercase). Color is inherited (`color: inherit`). On hover the button gets a lime glow (`box-shadow: 0 0 20px var(--lime-glow)`) and the text shifts to `var(--lime)`. Disabled state drops opacity to 0.4 with `cursor: not-allowed`. **Variants observed**:

- *Primary filled* — `background: var(--lime)`, `color: var(--dark)`, no border (the only solid-fill variant)
- *Outline* — `border: 1px solid var(--border)`, transparent fill, cream text
- *Ghost* — no border, no fill, cream/dim text, lime on hover
- *Destructive* — same shape, `box-shadow: 0 0 20px rgba(239,68,68,.3)` on hover, error-tinted text

There is no rounded button anywhere in the harvested CSS. Implementations that pull this DS into shadcn/ui must override the default `rounded-md` with `rounded-none`.

**Cards** (`.card.aiox`) use `border-radius: var(--radius-lg)` (12px) and `transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1)` — a gentle decel ease. Default padding `1.5rem`, body text `var(--dim)` at `0.85rem` weight 800 (the heavy weight is for KPI numerals, not paragraphs). Card hover applies an inset lime hairline: `box-shadow: inset 0 0 0 1px var(--bb-accent-15)`. Cards do NOT lift or shadow-bloom on hover — the cockpit aesthetic prefers ring-in to drop-shadow.

**Inputs** (`.input`) are **square** (`border-radius: 0`), transparent background, cream text, padding `0.65rem 1rem`, font size `0.5rem` (HUD-tight). On focus they gain a 1px lime ring: `box-shadow: 0 0 0 1px var(--focus-brand)` where `--focus-brand: var(--lime)`. Error state swaps the ring color to `var(--error)`. Outline is suppressed (`outline: none`) and the ring carries focus visibility — implementations must keep the ring or violate WCAG 2.4.7. Disabled inputs render at opacity 0.4 with `cursor: not-allowed`.

**Badges** carry `padding: 0.25rem 0.75rem`, font size `0.5rem`, weight 500, and one of five color tokens: `var(--lime)` (default), `var(--dim)`, `var(--error)`, `var(--blue)`, `var(--dark)`. Background is implicit (typically transparent or `--bb-accent-10`). Badges read like terminal status pills.

**Links** inherit color (`color: inherit`) and rely on underline-on-hover or accent-tint for affordance — no dedicated `--link` color exists in the harvested vars.

**Navigation** is implied but not extracted in the component summary; it follows the same hairline + transparent + lime-on-hover pattern as buttons. Implementations should preserve `--bb-gutter` for top-bar padding and use `font-bb-mono` uppercase for nav items at `0.75rem`.

**Surface hierarchy** for layout primitives:

- Canvas: `var(--bb-canvas)` = `var(--bb-dark)` = `#050505`
- Surface: `var(--bb-surface)` = `#0f0f11`
- Surface alt: `var(--bb-surface-alt)` = `#23241d` (warmer, used for ghost panels)
- Surface deep: `var(--bb-surface-deep)` (a touch deeper than surface, for nested wells)
- Surface overlay: `var(--bb-surface-overlay)` (for modals / floating panels)
- Surface console: `var(--bb-surface-console)` (warmer, for code/terminal panes)

The system is heavily token-driven — implementations should consume the `--bb-*` namespace directly rather than re-mapping to `--primary` / `--secondary` shadcn slots, because the shadcn bridge is already declared in `.brandbook-root` (e.g. `--primary: var(--bb-lime)`, `--accent: var(--bb-accent-10)`). Wrapping content in `.brandbook-root` activates the entire token cascade.

## Do's and Don'ts

**Do**

- Use `#d1ff00` as the single accent. One color, one job.
- Keep buttons and inputs square (`rounded-none` in Tailwind / shadcn).
- Pair TASA Orbiter Display 800 (h1/h2) with Geist Sans (everything else) — never blend display weights at body size.
- Reach for hairline borders (`--bb-border`) before reaching for fills.
- Use the lime accent as a **glow** (`--lime-glow`) for hover affordances, not as a solid CTA on every interactive element.
- Render `--bb-dim` and `--bb-border` tokens with their declared alpha — they are color × opacity by design.

**Don't**

- Don't introduce a second saturated color. The palette is mono-with-accent on purpose; warning amber and error red are status signals, not brand colors.
- Don't round buttons or inputs. Square is the cockpit signature.
- Don't drop shadows on cards. The system uses inset rings (`box-shadow: inset 0 0 0 1px ...`), never outset blooms.
- Don't use TASA Orbiter Display below `1.5rem` — it loses fidelity. Switch to Geist Sans 600.
- Don't swap `--primary` for the lime hex in `.dark` directly; consume `var(--bb-lime)` so theme variants (the `data-bb-theme=gold` palette `#ddd1bb` exists) keep working.

## Implementation

**Stack:** Next.js (Vercel) + Tailwind CSS v4.2 + shadcn/ui + Radix UI, with a proprietary `--bb-*` token layer (AIOX Brandbook) bridged to the shadcn `--primary` / `--secondary` / `--accent` slot system inside the `.brandbook-root` scope. Geist Sans + Geist Mono are loaded via Vercel's self-hosted woff2 (next/font) and TASA Orbiter Display is loaded via `local()` first, then cdnfonts woff fallback.

**Tailwind config:** Tailwind v4 inline `@theme` block (no `tailwind.config.ts` file in v4). Tokens are declared in `@layer theme` and `:root` / `.dark` / `.brandbook-root` selectors; consumed via `var(--name)` in utilities.

**shadcn `components.json` (inferred):**
- `style`: new-york (square radius + minimal blur)
- `baseColor`: neutral
- `cssVariables`: true
- `aliases`: `@/components/ui` (standard)

**Token → utility mapping:**

| Brandbook token | shadcn alias | Tailwind utility |
|---|---|---|
| `--bb-lime` | `--primary` | `bg-primary`, `text-primary` |
| `--bb-dark` | `--primary-foreground` | `text-primary-foreground` |
| `--bb-cream` | `--text-primary` | `text-foreground` |
| `--bb-dim` (alpha 0.4) | `--text-secondary` | `text-muted-foreground` |
| `--bb-canvas` | `--background` | `bg-background` |
| `--bb-surface` | `--secondary` (in dark scope) | `bg-card` |
| `--bb-border` (alpha 0.15) | `--border` | `border` |
| `--bb-accent-10` | `--accent` | `bg-accent` |
| `--lime-glow` | (custom) | `shadow-[0_0_20px_var(--lime-glow)]` |
| `--font-bb-display` | (custom) | `font-display` (TASA Orbiter 800) |
| `--font-bb-sans` | `--font-sans` | `font-sans` (Geist) |
| `--font-bb-mono` | `--font-mono` | `font-mono` (Geist Mono) |
| `--radius-lg` | `--radius` | `rounded-lg` (cards only) |
| `--bb-ease-smooth` | (custom) | `transition-[cubic-bezier(.25,.1,.25,1)]` |

**Component source root:** `/components/brandbook/` (inferred from `.brandbook-root` scope — components are wrapped in this class to activate the token cascade).

**Regenerate command:** N/A — tokens are hand-authored CSS, not a build step. Updating tokens means editing the `:root` / `.brandbook-root` blocks in the brandbook stylesheet (`/_next/static/css/359a677733689b8a.css` source; consumer-side likely `app/brandbook/styles/tokens.css`).

**Theme variants:** the system supports a `[data-bb-theme=gold]` variant that overrides `--bb-lime` to `#ddd1bb` (sandstone). Implementations should treat `--bb-lime` as themable and avoid hard-coding `#d1ff00` in components.

**Provenance:** harvested from `https://brand.aioxsquad.ai/brandbook/guidelines` (2026-04-28). Visual archetype scored 100/100 against `apple-glass`. CSS vars sourced from `:root`, `.dark`, and `.brandbook-root` scopes; component shapes sourced from compiled `.btn`, `.card`, `.input`, `.badge` rules.

## Agent Implementation Contract

**Primary goal.** Recreate the AIOX cockpit: near-black operational canvas, kinetic limon accent, monospaced labels, squared industrial controls, and a precise brandbook feel. Do not reinterpret it as a soft SaaS dark theme.

**Tailwind/shadcn conversion.** Map `--background` and `--card` to `#0f0f11`, `--foreground` to `#f5f4e7`, `--primary` to `#d1ff00`, `--primary-foreground` to `#231d05`, `--secondary` to `#23241d`, `--accent` to `#0099ff`, `--border` to `#9c9c9c` with reduced opacity, `--ring` to `#d1ff00`, and `--radius` to `0.5rem`. Override stock shadcn hover states so primary actions glow or brighten limon instead of simply darkening.

**Responsive behavior.** On mobile, keep the cockpit hierarchy but reduce grid density: one card per row, labels remain uppercase, and numeric/status panels stay compact. Never flip the system to light mode; AIOX is dark-default, not toggleable.

**Use.** Limon for action and score emphasis, blue as a secondary system signal, TASA/Geist typography pairing, angular cards, and visible technical metadata.

**Avoid.** Purple SaaS accents, gradient backgrounds, light theme variants, soft glassmorphism outside the declared brandbook surface, and default shadcn button hover.

**Known gaps for agents.** The exact AIOX logo asset and motion language are only partially captured. Use the favicon/brand asset when available and keep motion mechanical, not playful.

---
<!-- migrated from apps/design/src/data/designs/aioxsquad/DESIGN.md -->