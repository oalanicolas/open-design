# Redpine

> Category: Dev Tools
>
> Brand and design system for Redpine's systems engineering and AI positioning.

## Palette

- **primary:** `#ab2832`
- **secondary:** `#f4f1f1`
- **tertiary:** `#6e1a20`
- **neutral:** `#bfb6b6`
- **surface:** `#faf8f8`
- **text:** `#11090a`
- **text-muted:** `#5a4f52`
- **border:** `#e8e3e3`
- **error:** `#ab2832`
- **success:** `#2e6f55`
- **warning:** `#a66a1f`
- **info:** `#2a4e6e`
- **accent:** `#e8e3e3`
- **white:** `#ffffff`
- **snow:** `#faf8f8`
- **paper:** `#f4f1f1`
- **bone:** `#e8e3e3`
- **mauve:** `#bfb6b6`

## Overview

Redpine is an engineering-excellence brand guide rendered as a live Next.js + shadcn/ui design system. The visual language is editorial and disciplined: a near-black ink layered over warm bone-and-paper surfaces, anchored by a single signature red. Corners are square, rules are hairline, motion is restrained — the system communicates precision through restraint, not ornament.

## Colors

Redpine ships a **four-token core palette** — White, Mauve, Ink, Red — extended into a calibrated 8-step warm-grey ramp (`snow → paper → bone → mauve-3 → mauve-2 → mauve → stone → graphite → char → ink-3 → ink-2 → ink`) and a 5-step red ramp (`red-wash → red-soft → red-1/red → red-2 → red-ink → heritage-red`).

- **`primary` (`#ab2832`, Pantone 187 C, `--rp-red`)** is the signature accent. It carries CTAs, focus rings, destructive intent, and the brand mark — the system intentionally collapses `primary`, `accent`, `ring`, and `destructive` into the same hue. Emphasis is conveyed by surface contrast, not hue diversity.
- **`text` (`#11090a`, Pantone 419 C, `--rp-ink`)** is a warm near-black, never `#000`. The 0xa green-tilt avoids the cool digital flatness of a pure black.
- **`surface` (`#faf8f8`, `--rp-snow`)** is a low-saturation off-white that lets the ink read as ink, not as black-on-white poster contrast. Cards lift to `#ffffff` (`--rp-white`); panels recede to `#f4f1f1` (`--rp-paper`); insets and borders share `#e8e3e3` (`--rp-bone`) so hairlines and recessed surfaces feel of-a-piece.
- **`text-muted` (`#5a4f52`, `--rp-graphite`)** carries supporting copy. The `--rp-stone` (`#8f8688`) step exists for finer-still de-emphasis (`--fg-muted`).
- **`border` (`#e8e3e3`, `--rp-bone`)** is the universal hairline. Stronger separators escalate to `--rp-mauve` via `--border-strong`.
- **Semantic tokens** — `success` (`#2e6f55`), `warning` (`#a66a1f`), `info` (`#2a4e6e`) — are deliberately desaturated so they sit alongside the editorial palette without screaming. **`error`/`destructive` collapses back to `--rp-red`** by design.
- **Alpha shadows** — the elevation tokens `--shadow-1/2/3` use `#11090a` with alphas `0a / 0f / 14 / 2e` (4 % – 18 %). The 6-digit base hex `#11090a` is canonical; alpha is applied at the shadow layer, not the color slot, because the spec accepts only 6-digit hex.

The system also defines a **dark-theme override** (`html.dark`, `[data-rp-theme="dark"]`) that flips `--background → --rp-ink`, `--card → --rp-ink-2`, `--popover → --rp-ink-2`, `--foreground → --rp-white`. The page renders in `light` by default (`<meta name="theme-color" content="#FFFFFF">`); the canonical values above reflect that default.

## Typography

Two self-hosted Adobe Fonts deliveries do all the work:

- **`neue-haas-grotesk-display`** (500 / 600 / 600 italic / 700) — display + headings. Tight tracking (`-0.022em`), tight leading (`0.96` for display, `1.08` for h1–h3).
- **`neue-haas-grotesk-text`** (400 / 400 italic / 700 / 700 italic) — body, labels, supporting text. Generous body leading (`1.5`), subtle negative tracking (`-0.005em`).

A monospace stack (`SFMono-Regular, Menlo, Monaco, Consolas, …, monospace`) is reserved for technical surfaces (token names, code, ID strings) at `1.4rem` / 14 px. Two web fonts (`Inter Tight 300–700` and `JetBrains Mono 400–600`) are also self-hosted as Google-Fonts fallbacks for environments where the Adobe deliveries fail to load.

The scale is rooted on `html { font-size: 62.5% }` so `1rem = 10px`. Display tokens are fluid (`clamp(5.6rem, 7.2vw, 11.2rem)` and `clamp(4.4rem, 5.4vw, 8rem)` — fluid clamp is preserved in prose because YAML dimensions can't carry function values cleanly). Body is `1.6rem / 16px / 400 / line-height 1.5`. Eyebrow labels use `0.12em` letter-spacing (the only positive-tracking token in the system) and weight `600` to mark them as taxonomy.

## Layout

- **Spacing** is a 12-step `--sp-*` ramp on a 4 px base: `0, 4, 8, 12, 16, 20, 24, 32, 40, 56, 72, 96, 128`. The five published frontmatter slots map `xs–xl` to `sp-1, sp-2, sp-4, sp-6, sp-7`. Section padding uses `--section-py-{sm,md,lg,xl}` and gap tokens (`--gap-{sm,md,lg,xl}`) for grid composition.
- **Radii** are intentionally restrained: `0 / 2 / 4 / 8 / 999`. The `0px` step is the dominant choice — buttons, inputs, and cards all resolve to `border-radius: 0` per the component-properties most-common values. The `999px` pill is reserved for badges and avatars when explicitly requested. **Default to square.**
- **Container grid** uses a `.container-ds` clamp ladder: `540 / 768 / 1080 / 1240 / 1480 px`, with horizontal padding stepping from `2rem` to `4rem` at the `1080 px` breakpoint. The shell is sidebar-on-desktop (`--sidebar-width`) / topbar-on-mobile (`--mobile-topbar-h`).
- **Motion** uses two easing functions (`--ease-standard: cubic-bezier(.2,0,0,1)` and `--ease-emphasized: cubic-bezier(.2,0,.1,1)`) and three durations (`--dur-quick .12s`, `--dur-base .2s`, `--dur-slow .36s`). The system honors `prefers-reduced-motion: reduce` and clamps animation to `0.01ms`.

## Elevation & Depth

The system is **intentionally low-elevation**. Three shadow tokens exist (`--shadow-1` through `--shadow-3`) using `#11090a` with `4–18 %` alpha, but the dominant pattern is `--shadow-0: none`. Depth is communicated through **surface stacking** (`--bg → --bg-elevated → --bg-panel → --bg-inset`) and **hairline borders** (`--border = rp-bone`, `--border-strong = rp-mauve`), not through layered shadows. There is no `backdrop-filter` use anywhere in the CSS — the visual language relies on solid surfaces and editorial contrast, not glassmorphism or blur.

## Components

### Button

- **Single shape, square corners.** `border-radius: 0` is canonical for buttons (`button.border-radius.most_common = "0"`). The `--r-pill: 999px` token exists but is reserved for badges/avatars, not CTAs.
- **Three semantic variants** are available via the shadcn slot grammar even though component-properties did not surface BEM/`data-variant` modifiers in the rendered overview page:
  - `primary` — `bg: --primary (#ab2832)` / `text: --primary-foreground (#ffffff)` / no border. Hover steps to `--primary-hover → --accent-hover → --rp-red-2 (#8e2129)`; pressed to `--primary-pressed → --accent-pressed → --rp-red-ink (#6e1a20)`.
  - `secondary` — `bg: --secondary (#f4f1f1, rp-paper)` / `text: --secondary-foreground (#11090a, rp-ink)` / `border: --border (#e8e3e3)`. Used for adjacent emphasis without competing with the signature red.
  - `tertiary / link` — text-only red on the body surface. Color steps `--rp-red → --rp-red-2 → --rp-red-ink` for hover/pressed.
- **Focus state.** Buttons receive `border-radius: var(--r-1) (2px)` and `outline: 2px solid var(--focus) (#ab2832); outline-offset: 2px` on `:focus-visible`. The 2 px focus radius is the only place a button shows curvature — it's a focus affordance, not a default shape.
- **Destructive** collapses to `primary` because `--destructive = --rp-red`. Differentiate by copy and placement, not hue.

### Card

- `bg: --card`, `text: --card-foreground`. In light theme that resolves to `#ffffff` on `#11090a`. No explicit radius token for cards; system inherits the squared baseline (`0px`).
- Elevated cards use `--bg-elevated` (`#ffffff`) over the page `--bg` (`#faf8f8`) — separation comes from the **surface step**, not from a shadow.
- For elevated overlays (popover, dropdown, sheet) the system uses `--popover = --rp-white` over a `0.5–18 %` ink wash via the shadow ramp.

### Input

- Inputs are **flush, square, transparent by default**: `border-radius: 0`, `background: transparent (#0000)`, `color: inherit` (3 declarations confirmed). Borders are drawn via `--input → --rp-bone (#e8e3e3)`.
- `:focus-visible` flips to `border-radius: var(--r-1) (2px)` and `outline: 2px solid var(--focus)` with `2px outline-offset` — identical to button focus to keep focus discipline consistent across the system.
- Field foreground uses `--foreground` and placeholder defers to `--muted-foreground` (`#5a4f52`).

### Badge / Tag

- `font-size: 1.2rem (12px)` (`--text-eyebrow`), `font-weight: 600`, `color: --fg-3 → --rp-graphite (#5a4f52)`, `letter-spacing: 0.12em`. The eyebrow tracking is what distinguishes a badge label from generic small text — it is a deliberate brand-voice cue, not noise.

### Link

- Default `color: inherit` (8/9 declarations) — links inherit text color until they hover.
- Hover `color: --rp-red (#ab2832)` — the only state where a link reveals brand red.
- `:focus-visible` matches button/input: `r-1` corner + `2px solid --focus` outline + `2px` offset.

### Tooltip / Popover

- `bg: --popover (#ffffff in light, #1c1315 in dark)` / `text: --popover-foreground (#11090a in light, #ffffff in dark)`. Popovers and tooltips share the same slot — the surface flips with theme, the radius stays `0`.

### Table

- `border-width: 0` per component-properties. Tabular structure is communicated by typography rhythm and `--rule (rp-bone)` row dividers, not by box-borders. This is why `--border-strong` exists — for the cases where a table needs an emphasized header rule.

### Coverage Notes

This brand guide is a **branded surface, not a generic shadcn theme**. A few things to note for downstream consumers:

- **Avatars / Tabs / Pagination / Accordion / Sheet / Separator** are listed in the page navigation but no dedicated component-properties were detected for them. Derive from primitives: square (`r-0`) corners, hairline borders (`--rp-bone`), warm-grey muted text (`--rp-graphite`), red focus ring (`--focus`).
- **Form labels and helper text** are not explicitly tokenized as `--label` / `--helper`. Use `body-sm` for labels and `caption` for helper/error text; semantic color comes from `--rp-graphite` (default) or `--destructive` (error).
- **Charts** declare 5 slots (`--chart-1` through `--chart-5`) but each has `references: 0` in the usage graph — they are scaffolded for future data visualization, not currently rendered. Treat them as a forward contract, not as a live palette.

## Don'ts

- **Don't introduce a second accent hue.** The signature red owns CTAs, focus, destructive, and the wordmark. Diversity comes from surface stacking, not from a second brand color.
- **Don't round buttons, inputs, or cards.** The `0` radius is a brand decision. The `r-pill` token exists only for badges and avatars.
- **Don't add layered shadows.** Depth is surface-based. `--shadow-0: none` is the dominant elevation; `--shadow-1/2/3` are escape hatches, not defaults.
- **Don't add `backdrop-filter` / glassmorphism.** No `backdrop-blur` is used anywhere. Solid surfaces with editorial contrast carry the depth language.
- **Don't recolor the wordmark outside the four approved lockups** (Black on White, White on Ink, Black on Mauve, White on Red).
- **Don't use `#000` or `#fff` directly when a brand neutral exists** — reach for `--rp-ink` / `--rp-white` / `--rp-snow` so the warm temperature carries through.
- **Don't typeset 'Redpine' in body copy as a wordmark substitute** — the wordmark is an asset, not a typesetting recipe.

## Agent Implementation Contract

**Primary goal.** Recreate Redpine as a warm editorial brand system: light warm surfaces, deep red action, zero-radius utility, quiet mauve neutrals, and wordmark-led identity. The system is light-default, not dark.

**Tailwind/shadcn conversion.** Map `--background` to `#faf8f8`, `--foreground` to `#11090a`, `--primary` to `#ab2832`, `--primary-foreground` to `#ffffff`, `--secondary` to `#f4f1f1`, `--muted-foreground` to `#5a4f52`, `--border` to `#e8e3e3`, `--ring` to `#ab2832`, and `--radius` to `0rem` for buttons/cards/inputs. In shadcn, only badges/avatars may use pill radius; default component radius should be square.

**Responsive behavior.** Preserve editorial spacing and sharp geometry on mobile. Stack cards cleanly, keep the red CTA visible, and avoid switching to black/dark surfaces unless the original lockup demands it.

**Use.** Red for action/focus/wordmark, warm whites, zero-radius cards, low shadow, and brand neutrals instead of pure black/white.

**Avoid.** Dark-default rendering, rounded SaaS cards, second accent hues, glass effects, neutral Tailwind grays, and direct text imitation of the wordmark.

**Known gaps for agents.** The exact wordmark asset and image treatment are not represented by tokens. Use available favicon/logo assets and keep typography secondary to the mark.

---
<!-- migrated from apps/design/src/data/designs/redpine/DESIGN.md -->