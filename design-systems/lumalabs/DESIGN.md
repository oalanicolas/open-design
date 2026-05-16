# Luma

> Category: Design System
>
> Your creative team becomes prolific with Luma Agents

## Palette

- **primary:** `#000000`
- **secondary:** `#737373`
- **tertiary:** `#a6a6a6`
- **neutral:** `#f5f5f5`
- **surface:** `#ffffff`
- **text:** `#1f1f1f`
- **text-muted:** `#757575`
- **border:** `#e5e5e5`
- **error:** `#dc2626`
- **success:** `#16a34a`
- **surface-subtle:** `#f2f2f2`
- **surface-elevated:** `#ededed`
- **surface-inverted:** `#000000`
- **inactive:** `#cccccc`
- **inverted-primary:** `#ffffff`
- **inverted-secondary:** `#8c8c8c`
- **ring:** `#ababab`
- **input-stroke:** `#bfbfbf`

# Luma — Design System

## 1. Visual Theme & Atmosphere

Luma's surface is unapologetically monochromatic. The brand operates on pure black `#000000`, pure white `#ffffff`, and a meticulously calibrated gray ramp — there is no chromatic accent, no marketing teal, no SaaS blue. Every CTA, every focus ring, every emphasis comes from value contrast alone. The result reads like a fashion publication or a film studio's press kit: confident, editorial, and oriented to the work it frames rather than the chrome around it.

The typographic system carries the entire brand voice. Headlines are set in **PP Editorial New** — a contemporary serif with high-contrast strokes and slightly condensed proportions, the kind of face you'd find on the cover of a film festival catalog. Body and UI default to **Graphik**, a neutral grotesque that disappears under the serif. This pairing is the single most distinctive choice: the serif does the emotional work ("Creative agents that make you prolific"), the sans does the operational work (nav, buttons, copy). There is no third typeface. There is no italic display option. The tension between the two is the entire design.

Surfaces are flat and roomy. Shadows are absent (the shadows.json file confirms zero authored elevation — only Tailwind's reset variables exist). Backdrop-blur is absent. Depth is communicated through whitespace and the `surface-subtle / surface-elevated` value ladder (95% / 93% lightness in light mode), not through layered planes. The only chromatic moments on the page are two haze-glow radial gradients (`#3a78a81f` and `#1a284040`) used as subtle hero atmosphere — both blue-tinted, both alpha-dropped to under 25%, both atmospheric rather than identifying.

The full system ships a `.dark` mode that mirrors every token symmetrically. Black becomes white, white becomes black, the gray ramp inverts. Because the palette is hue-free, the dark mode is a direct value flip rather than a separate skin — proof that the system was designed value-first, color-never.

**Key Characteristics:**
- Pure black (`#000000`) is the brand color. No blue, no purple, no gradient mark.
- Two-font duet: PP Editorial New (serif, headlines) + Graphik (sans, everything else).
- Zero authored shadows. Depth lives in surface ladders and whitespace.
- HSL surface ramp + oklch shadcn ramp coexist — surface system runs on HSL, semantic shadcn tokens run on oklch.
- Symmetric dark mode via direct value inversion.
- Tailwind v4.2 + shadcn/ui + Radix UI primitives. Next.js 15 + Sanity CMS.
- Spacing base = 4px, with the entire scale derived as `calc(var(--spacing) * n)`.
- Card radius `12px` (`--radius-xl`) is the dominant container shape; buttons use `6px` (`--radius-md`).
- Two atmospheric blue radial glows in the hero — the only chromatic moments on the page.
- Navigation bar is 56px on mobile, 64px from `48rem` breakpoint up.

## 2. Color Palette & Roles

### Primary
- **Pure Black** (`#000000`): `--primary` (light) / `--surface-inverted-primary` (light). Brand identity color, primary CTA fill, all emphasized text in light mode, focus indicators. The only "accent" the system has.
- **Pure White** (`#ffffff`): `--surface-primary` (light) / `--inverted-primary` (light). Page background, inverted text on dark surfaces, button-secondary fill.

### Brand & Dark
- **Inverted Black Surface** (`#000000`): `--surface-inverted-primary`. The dark band used in the hero "tab to accept" ribbon and any inverted promotional band.
- **Foreground Near-Black** (`#1f1f1f`): `--foreground` (oklch 14.5%). Body text on white. Slightly lifted from pure black to soften long-form reading.
- **Inverted Subtle** (`#d9d9d9` / `#bfbfbf`): `--surface-inverted-subtle` / `--surface-inverted-elevated` in dark mode. Step-down planes when stacking on dark.

### Accent Colors
The system has **no chromatic accent**. The only chromatic ingredients are two atmospheric radial gradients used in the hero:
- **Haze Blue** (`#3a78a8`): from `radial-gradient(80% 60% at 50% 30%, #3a78a81f 0, #0000 60%)`. Used at ~12% alpha as hero atmosphere.
- **Haze Navy** (`#1a2840`): from `radial-gradient(120% 80% at 50% 40%, #1a284040 0, #0000 65%)`. Used at ~25% alpha for additional hero depth.

These are atmospheric only. They never appear in a button, a badge, or a link.

### Interactive
- **Hover Dark** (`#1f1f1f`): inferred for `button-primary:hover` — a single-step lift from pure black to foreground gray.
- **Hover Surface** (`#f5f5f5`): inferred for `button-secondary:hover` / `button-ghost:hover` — equals `--muted` oklch(97%).
- **Focus Ring** (`#ababab`): `--ring` (oklch 70.8%). A neutral mid-gray ring rather than a colored "info-blue" ring.
- **Active / Inactive** (`#cccccc`): `--inactive` HSL 80% lightness. Disabled controls and inactive nav items.

### Neutral Scale
Light mode (HSL surface ramp):
- **Surface Primary** (`#ffffff`): `--surface-primary` HSL "0 0 100%".
- **Surface Subtle** (`#f2f2f2`): `--surface-subtle` HSL "0 0 95%".
- **Surface Elevated** (`#ededed`): `--surface-elevated` HSL "0 0 93%".
- **Inactive** (`#cccccc`): `--inactive` HSL "0 0% 80%".
- **Tertiary Text** (`#a6a6a6`): `--tertiary` HSL "0 0% 65%".
- **Secondary Text** (`#737373`): `--secondary` HSL "0 0% 45%".
- **Muted Foreground** (`#757575`): `--muted-foreground` oklch(55.6%).
- **Foreground** (`#1f1f1f`): `--foreground` oklch(14.5%).
- **Primary** (`#000000`): `--primary` HSL "0 0% 0%".

### Surface & Borders
- **Border** (`#e5e5e5`): `--border` oklch(92.2%). Hairline divider used on cards, inputs, table rows.
- **Input Stroke** (`#bfbfbf`): `--input` oklch(75%). Slightly darker than `--border` to give form fields visual definition.
- **Muted Surface** (`#f5f5f5`): `--muted` / `--accent` oklch(97%). Hover-fill, badge background, and any "soft" surface chip.

### Shadow Colors
**The system declares no authored shadow.** `shadows.json` shows only Tailwind reset variables (`--tw-shadow: 0 0 #0000`). Cards rely on a 1px `--border` hairline and a value-step against `--surface-primary` for separation. If you must add a shadow, derive it from rgba(0,0,0,*) at low alpha (≤8%) rather than from the existing token set.

### Color Philosophy
The palette is value-driven, not hue-driven. The decision to ship the brand without a chromatic accent is the entire identity move — it forces the editorial typography (PP Editorial serif headlines + Graphik body) to do all of the brand-recognition work. The HSL surface ramp (`--surface-*`) and the oklch shadcn ramp (`--background`, `--card`, `--muted`) coexist because they serve different consumers: the surface system anchors layout and inverted bands, the shadcn system anchors Radix primitives. Both stay in the achromatic axis. Errors use `oklch(57.7% .245 27.325)` red because Radix `Form` primitives demand a destructive token — it is the only true chromatic obligation in the file.

## 3. Typography Rules

### Font Family
- **Primary serif:** `PP Editorial New` (loaded as `__ppEditorial_a83cde` from `/_next/static/media/42a02035e7af4a22-s.p.otf`, single weight, OpenType). Used for hero, section, and editorial headlines.
- **Primary sans:** `Graphik` (loaded as `__graphik_7126cf` in three weights — 400 regular, 500 medium, 600 semibold — from Next.js `/static/media/*.woff2`). Used for body, UI, navigation, buttons, captions.
- **Monospace:** Tailwind default stack (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`) — declared via `--font-mono` but no first-party mono face is shipped.
- **No italic face is loaded** for either Graphik or PP Editorial — italics in markup will render as faux-oblique fallback. Avoid italic at display sizes.
- **OpenType features:** No `font-feature-settings` token is exported. The display serif (PP Editorial) uses default `liga`. Tabular numerals are not declared.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Features | Notes |
|---|---|---|---|---|---|---|---|
| display-hero | PP Editorial New | 60px / 3.75rem | 400 | 1.0 | -0.025em | `liga` | `--text-6xl`. Hero "Creative agents that make you prolific" |
| display-large | PP Editorial New | 48px / 3rem | 400 | 1.0 | -0.025em | `liga` | `--text-5xl`. Section openers |
| section-heading | Graphik | 36px / 2.25rem | 500 | 1.111 | -0.025em | `kern` | `--text-4xl`. "Product & Platform", "Research" |
| subheading-large | Graphik | 30px / 1.875rem | 500 | 1.2 | -0.025em | `kern` | `--text-3xl`. Card titles like "Luma", "UNI-1" |
| subheading | Graphik | 24px / 1.5rem | 500 | 1.333 | 0em | `kern` | `--text-2xl`. Mid-card / sub-section |
| body-large | Graphik | 18px / 1.125rem | 400 | 1.555 | 0em | `kern` | `--text-lg`. Hero subtitle / mission line |
| body | Graphik | 16px / 1rem | 400 | 1.5 | 0em | `kern` | `--text-base`. Default paragraph |
| body-small | Graphik | 14px / 0.875rem | 400 | 1.428 | 0em | `kern` | `--text-sm`. Secondary copy, card captions |
| button | Graphik | 14px / 0.875rem | 500 | 1.25 | 0em | `kern` | shadcn default. CTA labels |
| button-small | Graphik | 12px / 0.75rem | 500 | 1.25 | 0em | `kern` | Compact / icon-button label |
| link | Graphik | 14px / 0.875rem | 500 | 1.428 | 0em | `kern` | Nav links: Product / Pricing / Enterprise |
| caption | Graphik | 12px / 0.75rem | 400 | 1.333 | 0em | `kern` | Footer items, metadata |
| caption-small | Graphik | 11px / 0.6875rem | 500 | 1.4 | 0.05em | `kern` | Eyebrow tags ("Engineering · Nov 26, 2025") |
| code-body | ui-monospace stack | 14px / 0.875rem | 400 | 1.428 | 0em | `tnum` | Code blocks (rare on marketing surface) |

### Principles
- **The serif carries the brand. The sans carries the system.** PP Editorial appears only at display sizes (≥48px). Graphik handles every other role — there is no in-between serif use.
- **Negative tracking is reserved for ≥30px.** Anything `--text-3xl` and larger uses `--tracking-tight (-0.025em)`. Body and UI sit at `0em`. Never tighten body type.
- **Weight 500 (Medium) is the default for sans headings and UI emphasis.** Weight 400 is for body. Weight 600 (Semibold) is loaded but rarely used — reserve for inline emphasis inside body copy.
- **PP Editorial ships in a single weight.** Do not request weight 700 / 300 / italic — it will fall back to `Times New Roman`. The serif is "set it and forget it."
- **Line-height calc()s are first-principles, not eyeballed.** Tailwind v4 derives line-height from the type scale (e.g. `--text-6xl--line-height: 1` because at 60px tighter is more cinematic). Don't fight the scale; use the role's declared `lineHeight`.
- **No tabular-figures token is exported.** If you ship a pricing table or a metrics dashboard, opt into `font-feature-settings: "tnum"` per element.

## 4. Components

### Buttons

**Primary Black** (`button-primary`)
- Background: `#000000`
- Text: `#ffffff`
- Border: `#000000` (solid stroke equals fill)
- Padding: 10px 16px
- Radius: 6px (`--radius-md`)
- Font: 14px Graphik weight 500
- Hover: `#1f1f1f` background (`button-primary-hover`)
- Use: Hero CTA ("Sign In"), primary action on every surface.

**Secondary Outline** (`button-secondary`)
- Background: `#ffffff`
- Text: `#000000`
- Border: `#e5e5e5` (1px hairline)
- Padding: 10px 16px
- Radius: 6px
- Font: 14px Graphik weight 500
- Hover: `#f5f5f5` background fill, border unchanged
- Use: Secondary action ("Learn more", "Discover Ray3").

**Ghost** (`button-ghost`)
- Background: transparent
- Text: `#000000`
- Border: transparent
- Padding: 10px 12px (slightly tighter than outlined)
- Radius: 6px
- Font: 14px Graphik weight 500
- Hover: `#f5f5f5` background fill
- Use: Tertiary actions, icon buttons, dropdown triggers in nav.

The system uses **only one chromatic state for buttons: pure black**. There is no "primary blue" alternative — variants exist by stroke (outline) and fill (solid) only.

### Cards & Containers

**Default Card** (`card`)
- Background: `#ffffff`
- Border: `#e5e5e5` (1px hairline)
- Radius: 12px (`--radius-xl`, top-referenced radius across the file)
- Shadow: `none` — depth comes from the hairline + surface contrast against the page
- Padding: 24px (`--spacing × 6`)
- Use: News tiles, research cards, product cards on the home grid.

When a card sits on `--surface-subtle` (`#f2f2f2`), it gets visual lift from the value-step alone — no shadow needed.

### Inputs & Forms

**Text Input** (`input-text`)
- Background: `#ffffff`
- Text: `#1f1f1f`
- Border: `#bfbfbf` (`--input` oklch 75%, slightly darker than `--border` for visual weight)
- Radius: 6px
- Padding: 8px 12px
- Focus border: `#000000`
- Focus ring: `0 0 0 3px rgba(0,0,0,0.12)`

This is a marketing surface — labels, helper text, and form-error tokens are not directly observed in the public CSS. If you ship a form on this brand, infer label sizing from `body-small` (14px Graphik weight 500) and helper text from `caption` (12px Graphik weight 400, color `#757575`).

### Badges / Tags / Pills

**Default Badge** (`badge-default`)
- Background: `#f5f5f5` (`--muted`)
- Text: `#1f1f1f` (`--foreground`)
- Border: transparent
- Radius: 9999px (full pill — observed on the "new" tag next to "UNI-1")
- Padding: 2px 10px
- Font: 12px Graphik weight 500

The "new" eyebrow next to UNI-1 is the only visible badge on the home page. There is no destructive / warning / success badge variant declared — derive from `--destructive` (`#dc2626`) and `--color-green-600` (`#16a34a`) if your context requires them.

### Navigation

**Header Bar** (`nav-header`)
- Background: `#ffffff`
- Text: `#000000`
- Border-bottom: `#e5e5e5` (1px hairline)
- Backdrop filter: none (the system explicitly does not use `backdrop-blur` — `backdrop-blur.json` confirms `has_backdrop_blur: false`)
- Height: 56px on mobile, 64px from `48rem` (768px) breakpoint up — declared by `--navigation-bar-height` with a media-query override

Nav links use the `link` typography role (14px Graphik weight 500). No underline by default; underline appears on hover. Logo on the left, nav links centered or right-aligned, social icons + "Sign In" CTA on the far right.

### Decorative Elements
- **Hero atmospheric haze:** Two stacked radial gradients in the hero — `radial-gradient(80% 60% at 50% 30%, #3a78a81f 0, #0000 60%)` and `radial-gradient(120% 80% at 50% 40%, #1a284040 0, #0000 65%)`. These are the only chromatic surfaces in the entire system; they are atmospheric, not branded.
- **Inverted "tab to accept" ribbon:** A black surface band immediately under the hero headline, white text, no rounded corners. Uses `--surface-inverted-primary`.
- **Logo cell pattern:** `--cell-radius` (defaulted to `var(--radius-md)` = 6px) and `--cell-size` (`calc(var(--spacing) * 8)` = 32px) drive a logo-cell grid used for the partner brand strip ("Force multiplying teams at"). Logos sit inside 32×32 cells with 6px rounding.
- **Hero search-band keyframe animation:** `hero-search-band` keyframe declared in `motion.json`. Drives the rotating prompt cards under the hero ("Create a Pitch Deck → Turn Product into Hero Shots → Apply Cinematic Style").

## 5. Layout Principles

### Spacing System
Base unit: **4px** (`--spacing: .25rem`). The entire spacing scale is `calc(var(--spacing) * n)`. Common steps observed:

| Token | Value | Use |
|---|---|---|
| 2xs | 2px | Hairline gap, icon-text micro-spacing |
| xs | 4px | Tight inline gap |
| sm | 8px | Inline group spacing |
| md | 16px | Default internal padding |
| lg | 24px | Card padding (`--spacing × 6`) |
| xl | 32px | `--cell-size` — logo cells, section gutter |
| xxl | 64px | Section vertical rhythm between major blocks |

`--spacing` is the most-referenced token in the entire system (671 references) — every layout primitive derives from it.

### Grid & Container
Tailwind v4.2 container scale exposed via CSS vars:

| Token | Value |
|---|---|
| `--container-xs` | 320px |
| `--container-sm` | 384px |
| `--container-md` | 448px |
| `--container-lg` | 512px |
| `--container-xl` | 576px |
| `--container-2xl` | 672px |
| `--container-3xl` | 768px |
| `--container-4xl` | 896px |
| `--container-5xl` | 1024px |
| `--container-6xl` | 1152px |
| `--container-7xl` | 1280px |

The home page hero uses a wide centered layout (no observed `max-width` constraint on the headline), then steps in to a `--container-6xl` / `--container-7xl` rail for the news grid. Cards typically sit in a 3-column grid at desktop, collapsing to 1-column under `48rem` (768px).

### Whitespace Philosophy
The system reads "very-roomy" (per the style fingerprint). Section vertical rhythm is generous — typically 64-96px between major blocks. This is intentional: with no chromatic accent and no shadows, the only mechanism to separate content is whitespace and value-step. The brand chose abundance over density.

PP Editorial display headlines get extra leading-room above and below them — they are treated as editorial spreads rather than as inline copy. Whitespace around the serif is part of the typesetting.

### Border Radius Scale
- `xs (2px)` — hairline rounding for chips and minor fills
- `sm (4px)` — small toggles and switches
- `md (6px)` — **default for buttons and inputs** (shadcn convention)
- `lg (8px)` — small cards, dropdown menus
- `xl (12px)` — **default for cards** (most-referenced container radius, 11×)
- `2xl (16px)` — feature cards, large media tiles
- `3xl (24px)` — hero modules
- `4xl (32px)` — full-bleed feature panels
- `full (9999px)` — pills, badges, avatar masks

The system never goes more rounded than `4xl` for rectangles and never less rounded than `xs` (the default reset is `0px` square). Buttons stay at `md`; cards stay at `xl`. Both decisions are defaults; both are non-aggressive.

## 6. Depth & Elevation

| Level | Treatment | Use |
|---|---|---|
| Flat (0) | No shadow, no border, value-step only | Body backgrounds, hero copy |
| Hairline (1) | 1px `#e5e5e5` border, no shadow | Cards on `#ffffff`, input fields |
| Inverted (2) | Black surface (`#000000`) on white page | "Tab to accept" ribbon, dark sections |
| Surface-step (3) | `#f2f2f2` (`--surface-subtle`) under content | Logo strip background, nested panels |
| Elevated-step (4) | `#ededed` (`--surface-elevated`) | Modal/sheet surface in light mode |
| Ring (Focus) | `#ababab` ring (oklch 70.8%) at 3px offset, plus `outline-offset: 4px` on focus-visible | Keyboard focus on every interactive element |

### Shadow Philosophy
The system is intentionally low-elevation. **Depth is communicated via border + surface contrast, not shadow.** `shadows.json` contains a single entry — Tailwind's reset variable composition — meaning no first-party `box-shadow` value was ever authored. This is a deliberate aesthetic choice: shadows would chromatically tint the achromatic palette (every CSS shadow has implicit warmth or coolness in its alpha) and break the editorial flatness. If you must add an interaction shadow (e.g. tooltip), keep it `rgba(0,0,0, ≤0.08)` and offset ≤ 4px so it reads as "weight" rather than "lift."

## 7. Do's and Don'ts

**Do**
- ✅ Use **PP Editorial New** for any headline ≥48px. The serif is the brand voice.
- ✅ Set CTA buttons in **pure black `#000000`** with white text and 6px radius. That is the single primary button.
- ✅ Pair every card with a 1px `#e5e5e5` border. The hairline is the elevation system.
- ✅ Use **Graphik weight 500** for nav links, buttons, and section headings — weight 400 is for body only.
- ✅ Apply `tracking-tight (-0.025em)` to every type role ≥30px. Below 30px, use `0em`.
- ✅ Use the `card` radius `12px` (`--radius-xl`) for all containers. Use `6px` (`--radius-md`) for all controls.
- ✅ Derive every spacing value from `calc(var(--spacing) * n)` — `--spacing` is `4px`, the universal base.
- ✅ Use `outline-offset: 4px` on focus-visible. Never use `outline: none` without a replacement ring.

**Don't**
- ❌ Don't introduce a chromatic primary (no SaaS blue, no AI purple, no marketing teal). The brand is achromatic — `#000000` is the accent.
- ❌ Don't request **PP Editorial in weight 700, 300, or italic**. Only one weight is loaded; anything else falls back to Times New Roman.
- ❌ Don't use **PP Editorial below 48px**. The serif is display-only — body and UI are Graphik. Mixing the serif into card titles breaks the editorial cadence.
- ❌ Don't add `box-shadow` to cards. The system declares zero authored shadows — depth lives in the border + surface ladder.
- ❌ Don't add `backdrop-filter: blur(...)`. The system explicitly does not use backdrop-blur (`backdrop-blur.json: has_backdrop_blur: false`).
- ❌ Don't tighten letter-spacing on body or UI. Tracking-tight is reserved for `--text-3xl` and larger.
- ❌ Don't fill buttons with `--surface-subtle` (`#f2f2f2`) — that color is reserved for *surface backgrounds*. Buttons are `#000000` (primary), `#ffffff` (secondary), or `transparent` (ghost).
- ❌ Don't use the haze blue (`#3a78a8`) or haze navy (`#1a2840`) outside the hero radial gradients. They are atmospheric, not brand colors — never use them in a button, badge, or border.
- ❌ Don't ship pill-radius (`9999px`) on rectangular CTA buttons. Pills are reserved for `badge-default` (12px text) and circular avatars only.
- ❌ Don't request a "warning yellow" or "info blue" Toast token — those don't exist. Use `--destructive` (`#dc2626`) for error and `--foreground` (`#1f1f1f`) for neutral notifications.

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|---|---|---|
| (base) | < 500px | Single-column stack. Nav collapses to logo + hamburger. Header height `56px`. |
| sm | 500px | Card grid starts to inset; type sizes hold |
| md | 640px (40rem) | Two-column grids appear (`--container-2xl`) |
| md (nav) | 768px (48rem) | **Header height jumps to 64px** (declared via media query on `--navigation-bar-height`). Nav links become inline (no hamburger) |
| lg | 1024px (64rem) | Three-column card grid for news. `--container-5xl` rail |
| xl | 1280px (80rem) | Hero copy widens; social icons join inline nav |
| 2xl | 1536px (96rem) | `--container-7xl` cap (1280px) — content does not scale further; only gutters expand |

### Touch Targets
Minimum 44×44px for tappable controls (Apple/Android guideline). Buttons at `10px 16px` padding + 14px text + 1.25 line-height resolve to ~38px tall, so add `min-height: 44px` on mobile or scale padding to `12px 20px`. Nav link tap area = the full 56px header height.

### Collapsing Strategy
- **Hero headline:** PP Editorial scales from 60px (desktop) → 40px (mobile). Maintain `tracking-tight (-0.025em)`.
- **Section headings:** Graphik 36px (desktop) → 28px (mobile). Same tracking.
- **Nav:** Inline at `≥48rem`, hamburger drawer below. Drawer opens to a full-height `#ffffff` sheet with stacked links at 24px Graphik weight 500.
- **Card grid:** 3-col → 2-col → 1-col at `64rem` / `48rem` / `<48rem`.
- **Logo strip:** Marquee scroll on all viewports; 32px cell size holds; cell count adapts to width.

### Image Behavior
Hero and card imagery uses Next.js `<Image>` (`/_next/image?url=...`) with Sanity CDN as origin. Images are 16:9 by default, fully bleed inside their card container, and inherit the card's 12px corner radius via `overflow: hidden`. The partner-logo strip uses a marquee animation (`hero-search-band` keyframe family) at constant velocity — pauseable on hover would be the natural addition, but is not declared in the captured CSS.

## 9. Agent Prompt Guide

### Quick Color Reference

- Primary CTA: Pure Black (`#000000`)
- CTA Hover: Foreground Gray (`#1f1f1f`)
- Background: Pure White (`#ffffff`)
- Heading text: Foreground (`#1f1f1f`)
- Body text: Foreground (`#1f1f1f`)
- Muted text: Mid Gray (`#757575`)
- Border: Hairline (`#e5e5e5`)
- Input border: Input Stroke (`#bfbfbf`)
- Focus ring: Neutral Ring (`#ababab`)
- Subtle surface: Surface Subtle (`#f2f2f2`)
- Elevated surface: Surface Elevated (`#ededed`)
- Inverted band (hero ribbon): Pure Black (`#000000`)
- Error: Destructive Red (`#dc2626`)
- Hero atmosphere ONLY: Haze Blue (`#3a78a8` at ~12% alpha) + Haze Navy (`#1a2840` at ~25% alpha)

### Example Component Prompts

> "Create a hero section on a `#ffffff` background. Headline at 60px PP Editorial New weight 400, line-height 1.0, letter-spacing -0.025em, color `#1f1f1f`. Subtitle at 18px Graphik weight 400, line-height 1.555, color `#757575`. Stack two atmospheric radial gradients behind the headline: `radial-gradient(80% 60% at 50% 30%, #3a78a81f 0, #0000 60%)` and `radial-gradient(120% 80% at 50% 40%, #1a284040 0, #0000 65%)`. Black CTA button (`#000000` bg, `#ffffff` text, 6px radius, 10px 16px padding, 14px Graphik weight 500). Hover: bg becomes `#1f1f1f`."

> "Build a research card. White `#ffffff` background, 1px `#e5e5e5` border, 12px border-radius, 24px padding, no shadow. Eyebrow tag at 11px Graphik weight 500 uppercase, color `#757575`, letter-spacing 0.05em ('Engineering · Nov 26, 2025'). Card title at 30px Graphik weight 500, line-height 1.2, letter-spacing -0.025em, color `#1f1f1f`. Body at 16px Graphik weight 400, line-height 1.5, color `#1f1f1f`. Underlined text-link CTA at 14px Graphik weight 500, color `#000000`."

> "Create a 'new' badge. Pill shape (border-radius 9999px), `#f5f5f5` background, `#1f1f1f` text, 2px 10px padding, 12px Graphik weight 500. No border."

> "Build the navigation bar. Background `#ffffff`, 1px `#e5e5e5` bottom border, no shadow, no backdrop-blur. Height 56px on mobile, 64px from 768px viewport up. Logo on the left, inline links centered (Product, Pricing, Enterprise, News, Join us) in 14px Graphik weight 500 color `#000000`. Right side: 5 social icons (24px) + 'Sign In' button using button-secondary spec (`#ffffff` bg, `#000000` text, 1px `#e5e5e5` border, 6px radius, 8px 14px padding)."

> "Render a dark inverted ribbon below the hero. Background `#000000`, full bleed, no border-radius. Centered single-line copy 'tab to accept' at 14px Graphik weight 500, color `#ffffff`. Vertical padding 12px."

### Iteration Guide

1. **The brand is achromatic. Do not introduce a chromatic primary** — every CTA, every focus, every emphasis is `#000000` on `#ffffff`. The two haze gradients in the hero are the only chromatic surfaces and they are atmospheric only.
2. **PP Editorial New is display-only (≥48px).** All other roles are Graphik. Never set body, UI, or card titles in the serif — that is the single fastest way to destroy the brand voice.
3. **Graphik ships in three weights: 400, 500, 600.** Default body is 400. Default UI emphasis (buttons, nav, headings) is 500. Use 600 sparingly for inline emphasis. Never request weights that aren't loaded.
4. **Card radius is `12px` (`--radius-xl`); button radius is `6px` (`--radius-md`).** These are the two most-referenced container shapes — use them as defaults and only deviate with documented reason.
5. **Use the border `#e5e5e5` instead of a shadow.** The system has zero authored shadows. If you reach for `box-shadow`, you are working against the system — use a 1px hairline + a `--surface-subtle` value-step instead.
6. **The spacing scale is `calc(var(--spacing) * n)` where `--spacing = 4px`.** Common multipliers in the wild: 4 (16px padding), 6 (24px card padding), 8 (32px gutter), 16 (64px section rhythm).
7. **Tracking-tight (-0.025em) is reserved for ≥30px.** Body and UI sit at `0em`. Tightening body type breaks the brand cadence.
8. **The system has a symmetric `.dark` mode.** When generating dark-mode variants, swap `#000000` ↔ `#ffffff`, `#1f1f1f` ↔ `#fafafa`, `#e5e5e5` ↔ `#444444`. Because the palette is hue-free, the inversion is a direct value flip.

---
<!-- migrated from apps/design/src/data/designs/lumalabs/DESIGN.md -->