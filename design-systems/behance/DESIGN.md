# Behance

> Category: Creative
>
> Creative network for portfolios, projects, inspiration, and hiring.

## Palette

- **primary:** `#0057ff`
- **secondary:** `#191919`
- **tertiary:** `#003ecb`
- **neutral:** `#909090`
- **surface:** `#ffffff`
- **text:** `#191919`
- **text-muted:** `#707070`
- **border:** `#e8e8e8`
- **error:** `#d00d00`
- **success:** `#028901`
- **blue-100:** `#f5f8ff`
- **blue-200:** `#e0eaff`
- **blue-300:** `#bfd2ff`
- **blue-450:** `#146aff`
- **blue-700:** `#003ecb`
- **blue-800:** `#002f9a`
- **blue-900:** `#0f214d`
- **grey-50:** `#f9f9f9`

# Behance — Design System

> **Source:** https://www.behance.net/ · Captured 2026-04-30
> **Stack:** Adobe-owned platform · Self-hosted CSS (`networki-main.css`, `networki-modules.css`) · Typekit web fonts (Adobe Clean, Acumin Pro)
> **Token namespace:** `--be-*` (Behance) layered on Adobe Spectrum primitives

---

## 1. Visual Theme & Atmosphere

Behance is the polished public face of Adobe's creative community. The visual language is **white-canvas-first**, deferring to user-uploaded creative work as the primary content. Tokens are consumer-grade — generous, optimistic, and disciplined — but carry the engineering rigor of an Adobe-internal system: every color is alias-tracked through a numeric scale (`grey-50` → `grey-900`, `blue-100` → `blue-900`), every spacing value lives on a 4px-based ladder, and semantic tokens (`--be-action-color`, `--be-text-primary`) sit one indirection above raw scales.

The signature gesture is the **fully-rounded pill button** in Behance Blue (`#0057ff`). It appears on the homepage CTA, on follow buttons, on project moodboards. Buttons run `border-radius: 100px` — there are no square buttons in this system. Pair this with a near-black text color (`#191919`, four steps darker than `#000` would be perceptually warmer on white), Adobe Clean as the workhorse UI face, and Acumin Pro Wide for the "Be" wordmark and hero callouts. The result is a community surface that feels generous without being soft, technical without being cold.

Surfaces are flat — Behance does not lean on layered shadows. Where elevation appears, it's a single `0 0 4px rgba(25,25,25,0.1)` whisper, used on overlays and hover-revealed tooltips. The visual hierarchy is communicated through **type weight** (700 for owned content, 600 for actions, 400 for body) and **whitespace contrast** between dense project grids and roomy hero zones.

The most distinctive visual choice: **pill buttons + flat surfaces + Acumin Wide hero**. This combination is the "Behance signal" that distinguishes the platform from Adobe's other consumer surfaces (Express, Stock) and from creative competitors (Dribbble, ArtStation).

**Key Characteristics:**
- Pill-shaped buttons (`border-radius: 100px` / 9999px) — no square CTAs
- Behance Blue `#0057ff` carries every primary action; never substituted for hover/decorative blue
- Adobe Clean (UI) + Acumin Pro Wide (hero) — Typekit-loaded, Adobe-canonical
- Numeric color scales (50 → 900) — every grey, blue, red, green is a 9-step ladder
- 4px-base spacing system (`--be-sp-1` = 4px, `--be-sp-2` = 8px, `--be-sp-4` = 16px)
- Near-black `#191919` instead of pure `#000` for body text — warmer on white
- Flat surfaces — shadows are a 1px hairline whisper, never layered
- White (`#ffffff`) is the default surface; off-white `#f9f9f9` is for project tiles
- Weight 600 for actions, weight 700 for owned-content titles, weight 400 for body
- Adobe Spectrum heritage visible in token naming (`--be-action-color`, `--be-bg-inverted`)

---

## 2. Color Palette & Roles

### Primary
- **Behance Blue** (`#0057ff`): `--be-color-blue-500` / `--be-action-color` / `--be-brand-color` / `--be-accent-color`. The CTA fill, the focus ring, the Be wordmark. RGB 0,87,255.
- **Behance Blue Hover** (`#003ecb`): `--be-color-blue-700` / `--be-action-color-hover`. Hover state for primary buttons and links.
- **Behance Blue Active** (`#002f9a`): `--be-color-blue-800` / `--be-action-color-active`. Pressed-state action.

### Brand & Dark
- **Near-Black** (`#191919`): `--be-color-grey-900` / `--be-text-primary`. Body copy, owned titles, inverted button fill.
- **Pure Black** (`#000000`): `--be-color-black` / `--be-bg-true-black`. Reserved for project lightboxes and image previews.
- **Charcoal** (`#303030`): `--be-color-grey-800` / `--be-bg-inverted` / `--be-border-inverted`. Inverted nav and bottom-sheet surfaces.
- **Slate** (`#474747`): `--be-color-grey-700` / `--be-text-secondary-contrast` / `--be-border-tertiary`.

### Accent Colors
- **Sky Blue** (`#bfd2ff`): `--be-color-blue-300`. Hover surface for tertiary buttons.
- **Pale Blue** (`#e0eaff`): `--be-color-blue-200` / `--be-button-tertiary-border-color` / `--be-border-secondary`.
- **Ice Blue** (`#f5f8ff`): `--be-color-blue-100` / `--be-button-tertiary-background-color` / `--be-bg-accent-secondary`.
- **Aqua-Slate** (`#0a7494`): `--be-color-slate-500`. Secondary informational accent.
- **Purple** (`#b125c0`): `--be-color-purple-500`. Pro-creator badge surfaces.
- **Orange** (`#f97c00`): `--be-color-orange-500` / `--be-icon-warning`. Warning iconography.

### Interactive
- **Action Default** (`#0057ff`): `--be-action-color`.
- **Action Hover** (`#003ecb`): `--be-action-color-hover`.
- **Action Active** (`#002f9a`): `--be-action-color-active`.
- **Confirmation** (`#028901`): `--be-confirmation-color` → `--be-color-green-400`.
- **Confirmation Hover** (`#046700`): `--be-confirmation-color-hover` → `--be-color-green-700`.
- **Reject / Warning** (`#d00d00`): `--be-warning-color` → `--be-color-red-500`.
- **Reject Hover** (`#aa0000`): `--be-warning-color-hover` → `--be-color-red-700`.

### Neutral Scale
A nine-step grey ladder anchors the entire system:
- `--be-color-grey-50` `#f9f9f9` — page off-white, project tile bg
- `--be-color-grey-100` `#f0f0f0` — secondary button hover, image placeholder
- `--be-color-grey-200` `#ececec` — tertiary surface, bg-tertiary
- `--be-color-grey-300` `#e8e8e8` — default border, disabled fill
- `--be-color-grey-400` `#cdcdcd` — hover border
- `--be-color-grey-500` `#909090` — disabled text, icon-subtle
- `--be-color-grey-600` `#707070` — body-secondary text
- `--be-color-grey-700` `#474747` — strong text contrast
- `--be-color-grey-800` `#303030` — inverted background
- `--be-color-grey-900` `#191919` — primary text

### Surface & Borders
- **Page Surface** (`#ffffff`): `--be-bg-primary`. Default background.
- **Tile Surface** (`#f9f9f9`): `--be-bg-secondary`. Project cards, sidebars.
- **Tertiary Surface** (`#ececec`): `--be-bg-tertiary`. Disabled checkbox, denser cards.
- **Inverted Surface** (`#303030`): `--be-bg-inverted`. Top nav in dark mode, modal headers.
- **Default Border** (`#e8e8e8`): `--be-border-primary`. The hairline.
- **Hover Border** (`#cdcdcd`): `--be-border-primary-hover`. One step darker on hover.
- **Accent Border** (`#0057ff`): `--be-border-accent`. Focus rings, selected state.
- **Secondary Border** (`#e0eaff`): `--be-border-secondary`. Tertiary action outlines.
- **Tertiary Border** (`#474747`): `--be-border-tertiary`. Avatar rings on dark.
- **White Border** (`#ffffff`): `--be-border-white-color` / `--be-pro-row-avatar-border-color`. Avatar separators on light surfaces.

### Shadow Colors
Shadows in Behance are intentionally sparse. The two recurring formulas use grey-900 alpha (not pure black) so the elevation feels native to the warm-near-black system:
- `0 1px 2px rgba(25,25,25,0.2)` — project tile lift
- `0 0 4px rgba(25,25,25,0.1)` — nav bar ambient
- `0 2px 8px rgba(25,25,25,0.3)` — pop-out pro cards

### Color Philosophy
Behance inherits Adobe Spectrum's discipline (numeric scales, alias indirection, RGB-triplet vars for compositing) but lightens the personality for a community surface. Greys are warmer than Spectrum's neutral palette — `#191919` instead of `#000`, `#707070` instead of `#737373` — so that user-uploaded artwork (the actual content) reads as the chromatic anchor, and the chrome reads as supportive. Behance Blue is the sole identity color: there is no secondary brand hue. Every other accent (purple, orange, slate) earns its place through semantic role (warning, pro-tier, info) — never decoration.

---

## 3. Typography Rules

### Font Family
- **Primary UI:** `adobe-clean` — Typekit-served (`https://use.typekit.net/.../00000000000000007735dac8/...`). Weights 400, 500, 700, 800 are loaded. This is Adobe's corporate UI face — the Behance counterpart to Helvetica/SF/Roboto in other ecosystems.
- **Display / Wordmark:** `acumin-pro` (101% stretch) and `acumin-pro-wide` (115% stretch) — Typekit-served. Used for the "Behance" hero treatment, large editorial headers, and the marketing site's wordmark cuts.
- **CJK companion:** `adobe-clean-han-japanese` — same Typekit family, weighted variants for Japanese rendering.
- **Icons:** `BeIcons` — self-hosted at `a5.behance.net/.../fonts/BeIcons/` (eot/woff2/woff). Behance's proprietary icon font.
- **No monospace face is declared by the system.** If code-block rendering is needed, use a system monospace fallback (`ui-monospace, Menlo, Consolas`).
- **No OpenType feature flags** (`ss01`, `tnum`, etc.) are activated in Behance CSS — Adobe Clean ships with sensible defaults and Behance does not enable variant alternates at the surface level.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Features | Notes |
|------|------|------|--------|-------------|----------------|----------|-------|
| display-hero | acumin-pro-wide | 64px (`--be-font-size-8`) | 700 | 1.10 | -0.02em | none | Be wordmark, marketing hero |
| display-large | acumin-pro | 44px (`--be-font-size-7`) | 700 | 1.15 | -0.01em | none | Section openers |
| section-heading | adobe-clean | 20px (`--be-font-size-6`) | 700 | 1.30 | 0 | none | `--be-subhead-text-size` |
| subheading-large | adobe-clean | 18px (`--be-font-size-5-5`) | 600 | 1.35 | 0 | none | `--be-subhead-small-text-size`, `--be-cta-text-size` |
| subheading | adobe-clean | 16px (`--be-font-size-5`) | 700 | 1.35 | 0 | none | `--be-section-header-text-size`, project cover titles |
| body-large | adobe-clean | 15px (`--be-font-size-4`) | 400 | 1.50 | 0 | none | `--be-paragraph-text-size` |
| body | adobe-clean | 14px (`--be-font-size-3`) | 400 | 1.43 | 0 | none | `--be-secondary-paragraph-text-size`, default body |
| body-small | adobe-clean | 13px (`--be-font-size-2-5`) | 400 | 1.30 | 0 | none | Tooltips, owners list, project cover meta |
| button | adobe-clean | 14px (`--be-normal-button-text-size`) | 600 | 1.0 | 0 | none | `.BeButton-normal-zuv` |
| button-small | adobe-clean | 12px (`--be-small-button-text-size`) | 600 | 1.0 | 0 | none | `.BeButton-small-w9y` |
| link | adobe-clean | 13px | 700 | 1.30 | 0 | none | rf-tooltip__list-item-link, owner-link |
| caption | adobe-clean | 12px (`--be-font-size-2`) | 400 | 1.40 | 0 | none | `--be-paragraph-caption`, `--be-small-description-text-size` |
| caption-small | adobe-clean | 11px (`--be-font-size-40`) | 700 | 1.40 | 0 | none | rf-feature__num_of_projects, action counts |
| micro | acumin-pro | 10px (`--be-font-size-1`) | 700 | 1.40 | 0.08em | uppercase | Eyebrow labels, sidebar headings, legal disclaimer |
| badge | adobe-clean | 9px (`--be-font-size-20`) | 700 | 1.40 | 0.04em | uppercase | "NEW" tags, notification micro-pills |

### Principles
- **Adobe Clean is the default.** Every UI surface that isn't a hero or a wordmark renders in Adobe Clean — there is no per-feature font swap.
- **Acumin Pro Wide is reserved for hero and wordmark only.** Do not use 115%-stretch Acumin for body or buttons; the wide cut is editorial signal.
- **Weight 600 = action, 700 = owned-content title, 400 = neutral body.** Behance never uses weight 500 in UI: weight 500 is only loaded for `adobe-clean` to remain a CJK-compatible fallback.
- **Tracking stays neutral at body sizes.** Letter-spacing is only opened up at `micro` (10px, 0.08em) and `badge` (9px, 0.04em) for legibility under all-caps treatment.
- **No italics in chrome.** Behance reserves italic exclusively for user-authored copy in project descriptions.
- **Two ladders coexist** (`--be-font-size-100` … `--be-font-size-400` from the legacy Adobe Spectrum scale, `--be-font-size-1` … `--be-font-size-8` from the Behance refresh). The numeric-1-to-8 ladder is canonical for new work.

---

## 4. Components

### Buttons

Behance buttons are **pill-shaped without exception** — `border-radius: 100px` is the most-common value across all button selectors. Three sizes coexist (`small` 28px, `normal` 32px, `large` 40px) and six variants (primary, secondary, tertiary, ghost, contrast, reject/confirmation). Padding is asymmetric — vertical compresses (`--be-sp-3` = 12px on normal) while horizontal expands (`--be-sp-5` = 20px on normal) to keep the pill shape readable.

**Primary Blue** (`button-primary`)
- Background: `#0057ff`
- Text: `#ffffff`
- Border: transparent
- Padding: 12px 20px (`--be-normal-button-vertical / --be-normal-button-horizontal`)
- Radius: 9999px (pill)
- Height: 32px (`--be-normal-button-height`)
- Font: 14px adobe-clean weight 600
- Hover: `#003ecb` background
- Active: `#002f9a` background
- Use: Primary CTA ("Follow", "Get Inspired", "Sign In")

**Secondary White** (`button-secondary`)
- Background: `#ffffff`
- Text: `#191919`
- Border: `#e8e8e8` (1px solid)
- Padding: 12px 20px
- Radius: 9999px
- Font: 14px adobe-clean weight 600
- Hover: `#f0f0f0` background, `#f0f0f0` border
- Use: Secondary action paired with primary blue

**Tertiary Pale Blue** (`button-tertiary`)
- Background: `#f5f8ff`
- Text: `#0057ff`
- Border: `#e0eaff`
- Padding: 12px 20px
- Radius: 9999px
- Font: 14px adobe-clean weight 600
- Hover: `#e0eaff` background, `#bfd2ff` border
- Use: Action with strong brand-tint without committing to full primary

**Ghost (Translucent)** (`button-ghost`)
- Background: `rgba(0,0,0,0.65)`
- Text: `#ffffff`
- Border: transparent
- Padding: 12px 20px
- Radius: 9999px
- Font: 14px adobe-clean weight 600
- Hover: `rgba(0,0,0,0.80)` background
- Use: Overlay buttons on top of project imagery

**Contrast (Black)** (`button-contrast`)
- Background: `#191919`
- Text: `#ffffff`
- Border: transparent
- Padding: 12px 20px
- Radius: 9999px
- Font: 14px adobe-clean weight 600
- Hover: `#474747` background
- Use: High-attention secondary action ("Hire Me")

**Confirmation Green** (variant)
- Background: `#028901` → hover `#046700` → active `#024400`
- Text: `#ffffff`
- Use: Approve / publish confirmations

**Reject Red** (variant)
- Background: `#d00d00` → hover `#aa0000` → active `#910000`
- Text: `#ffffff`
- Use: Destructive confirmations

### Cards & Containers

**Project Card** (`card-project-cover`)
- Background: `#f0f0f0` (`--be-bg-project-cover`) for placeholders, white for resolved cards
- Border: transparent
- Radius: 4px (`--be-border-radius-1`)
- Shadow: `0 1px 2px rgba(25,25,25,0.2)` on hover-lift
- Padding: 0 (cover image is edge-to-edge; metadata sits beneath)
- Title: `body-small` 13px weight 700 color `#191919`

**Floating Card** (`card`)
- Background: `#ffffff`
- Border: `#e8e8e8` (1px)
- Radius: 4px
- Shadow: `0 0 4px rgba(25,25,25,0.1)` (ambient only)
- Padding: 16px

### Inputs & Forms

**Text Input** (`input-text`)
- Background: `#ffffff`
- Text: `#191919`
- Border: `#e8e8e8` 1px (`--be-border-primary`)
- Radius: 4px
- Padding: 8px 12px
- Height: 32px + 2px border (`--be-input-height` formula)
- Focus: border becomes `#0057ff` (`--be-border-accent`), 2px outline offset
- Disabled: bg `#ececec`, text `#909090` (`--be-disabled-text-color`), border `#909090` (`--be-border-input-disabled`)

**Search Input**
- Same as text input but with autocomplete typeahead at `--be-search-text-size` (20px).

### Badges / Tags / Pills

**Default Badge** (`badge-default`)
- Background: `#f7f7f7`
- Text: `#191919`
- Radius: 3px (badge.most_common)
- Padding: 2px 5px
- Font: 9px adobe-clean weight 700, 0.04em letter-spacing, often UPPERCASE

**Notification Counter** (`badge-notification`)
- Background: `#0057ff`
- Text: `#ffffff`
- Border: `#ffffff` 1px (separates from avatar/icon underneath)
- Radius: 3px
- Padding: 2px 5px
- Font: 10px weight 600
- Position: absolute top-right of avatar/icon

**"NEW" Pill** (`badge-new`)
- Background: `#959595`
- Text: `#ffffff`
- Radius: 3px
- Padding: 2px 5px
- Font: 9px weight 700 UPPERCASE
- Use: Activity feed item highlights

**Pill (filter / chip)** (`pill`)
- Background: `#ffffff`
- Text: `#191919`
- Border: `#e8e8e8`
- Radius: 9999px (full pill, distinguishes from rectangular badges)
- Padding: 6px 12px
- Font: 13px adobe-clean weight 400

### Navigation

**Top Nav** (`nav-header`)
- Background: `#ffffff` (default) / `#303030` (dark variant for project lightbox)
- Height: 60px
- Border-bottom: `#e8e8e8` 1px (`--be-border-primary`)
- Padding: 0 24px

**Nav Link** (`nav-link`)
- Background: transparent → `#f0f0f0` on hover
- Text: `#191919`
- Radius: 9999px (pill hover state)
- Padding: 8px 16px
- Font: 13px adobe-clean weight 700

### Decorative Elements
- **Fade gradients** for image-edge mask: `linear-gradient(-90deg, rgba(255,255,255,0) 0%, white 70%)` — used to fade hero panels to white at the right/left edge.
- **Pro creator gradient**: `linear-gradient(to right, var(--be-pro-button-start) 0%, var(--be-pro-button-middle) 25%, var(--be-pro-button-end) 50%)` — animated gold-tone sweep on Pro upgrade affordances.
- **Avatar rings**: `box-shadow: 0 0 0 1px var(--be-border-tertiary), 0 0 0 3px var(--be-pro-row-avatar-border-color)` — double-ring on Pro rows, replacing the single hairline.
- **Spinner**: 25s linear loop on `keyframes spin` — long duration so the spinner reads as ambient, not anxious.

---

## 5. Layout Principles

### Spacing System
Behance runs on a **strict 4px-base ladder**. All component padding, margin, and gap values resolve to a `--be-sp-N` token where N is in quarter-rem increments.

Base unit: **4px** (`--be-sp-1` = 0.25rem).

Canonical scale: `1px (--be-sp-px)` · `2px` · `4px` · `5px` · `6px` · `8px` · `10px` · `12px` · `13px` · `14px` · `15px` · `16px` · `18px` · `20px` · `22px` · `24px` · `28px` · `30px` · `32px` · `36px` · `40px` · `44px` · `48px` · `56px` · `60px` · `64px` · `66px` · `80px` · `96px` · `112px` · `128px` · `144px` · `160px` · `176px` · `192px` · `208px` · `224px` · `240px` · `256px` · `288px` · `320px` · `384px`.

### Grid & Container
- **Max content width:** ~1280px (multi-column project grids), with single-content rails at ~837px and 922px.
- **Project grid:** masonry-style at multiple of 4 columns (`@media(min-width: 1080px)` triggers 4-col, 1024px triggers 3-col, 603px triggers 1-col).
- **Hero band:** full-bleed, max-content at 2968px (the `container.json` `value` field) — used for landing-page editorial headers.
- **Standard nav and content rails**: padded 24px gutter.

### Whitespace Philosophy
Behance is a **content-anchored** surface — the whitespace strategy is to keep chrome (nav, sidebars, controls) tight and hand the breathing room to user artwork. Project tiles abut at 1px-2px gaps to reinforce the "wall of work" feel. Editorial pages reverse this: hero sections use 32-64px vertical rhythm, with paragraph leading at 1.5 line-height to let editorial copy breathe.

The whitespace contract: **always leave a 16px (`--be-sp-4`) minimum touchable zone** around interactive elements. Nav links sit 8px apart but each has 16px horizontal padding so hit targets meet 24px-min (`--be-minimum-interactive-size`).

### Border Radius Scale
- **0px** (sharp) — project tile imagery, full-bleed editorial blocks
- **3px** (`--be-border-radius-3px-equivalent`) — badges, notification counters
- **4px** (`--be-border-radius-1`) — cards, inputs, secondary surfaces
- **5px** (`--be-border-radius-1-25`) — small chip variants
- **6px** (`--be-border-radius-1-5`) — tabs (`tab.border-radius`)
- **8px** (`--be-border-radius-2`) — modal corners, larger surfaces
- **10-12px** (`--be-border-radius-2-5/3`) — pro feature cards
- **20-30px** (`--be-border-radius-5/7-5`) — large pill containers
- **100px** (resolved as 9999px) — buttons (canonical)

---

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat (0) | `box-shadow: none` | Default for nav, sidebars, body content, project tiles at rest |
| Ambient (1) | `0 0 4px rgba(25,25,25,0.1)` | Tooltip surfaces, dropdown panels, nav-floating header on scroll |
| Standard (2) | `0 1px 2px rgba(25,25,25,0.2)` | Hover-lift on project tiles, raised cards |
| Elevated (3) | `0 2px 4px rgba(0,0,0,0.16)` (top + bottom paired) | Sticky bottom toolbars, audio/video player chrome |
| Deep (4) | `0 2px 8px rgba(25,25,25,0.3)` | Modal triggers, dropdown popovers on dark backgrounds |
| Translucent | `rgba(var(--be-color-black-rgb), 0.65)` modal backdrop + `backdrop-filter: blur(5px)` | Image lightbox, full-screen modal overlay |
| Ring (focus) | `outline: 1px solid var(--be-accessibility-outline-color); outline-offset: 2px` | Keyboard focus on every interactive element (resolves to `#0057ff` 1px ring) |

### Shadow Philosophy
Behance shadows use **`rgba(25,25,25, α)`** — the grey-900 RGB triplet, NOT pure black `rgba(0,0,0, α)`. This is intentional: the warmer shadow tone matches the warmer text color (`#191919`) and prevents the elevation from reading as harsh against off-white tile surfaces. The system is intentionally shallow — three or four detectable elevation levels exist — because Behance's content (artwork) is the visual centerpiece, and competing chrome elevation would steal attention. When deeper shadow is required (project lightbox, full-screen modal), the move is **backdrop blur + 65% black overlay** rather than stacking more shadow.

---

## 7. Do's and Don'ts

### Do
- ✅ **Use `#0057ff` Behance Blue exclusively for primary actions** — it's the only brand color in the system; never substitute another blue or recolor for variation.
- ✅ **Make every button a pill** — `border-radius: 100px` (or `9999px`). Behance has zero square buttons in the chrome.
- ✅ **Render body text in `#191919`, never `#000`** — the warmer near-black is the Behance text contract.
- ✅ **Use Adobe Clean weight 600 for buttons and interactive labels** — `.BeButton-normal-zuv` ships explicit `font-weight: 600`.
- ✅ **Use Acumin Pro Wide (115% stretch) ONLY for the Be wordmark and editorial hero** — the wide cut is signature.
- ✅ **Anchor surfaces to white (`#ffffff`) and step down to grey-50 (`#f9f9f9`) for tiles** — never start a card on grey-300.
- ✅ **Use grey-900 RGB (`rgba(25,25,25,α)`) for shadow alpha**, never pure-black RGB.
- ✅ **Apply uppercase + 0.04-0.08em letter-spacing on micro labels (10px and below)** — Behance's typographic seasoning for category eyebrows.

### Don't
- ❌ **Don't use `#000000` for body text** — Behance text is `#191919`. Pure black collides with the artwork rendering surface.
- ❌ **Don't use weight 500 in UI** — Adobe Clean weight 500 is loaded as a CJK fallback only; UI targets weight 400, 600, or 700.
- ❌ **Don't substitute another blue for `#0057ff`** — Material Blue, Tailwind Blue-500, system-blue all read as "wrong Behance" to a creative-pro user. The Behance Blue hover is `#003ecb` (specific darker tone), not just a generic darken.
- ❌ **Don't use square or 4-6px-radius buttons** — every button in the system is `border-radius: 100px`. A 4px-radius button reads as "Adobe Spectrum chrome", not Behance.
- ❌ **Don't add layered drop-shadows** — Behance is intentionally shallow. A `box-shadow` with three offsets reads as Material Design, not Behance.
- ❌ **Don't use Acumin Pro Wide for body or buttons** — the 115% stretch is reserved for the Be wordmark and large hero callouts; using it inline reads as a font-weight bug.
- ❌ **Don't gradient-fill primary CTAs** — Behance Blue is solid `#0057ff`. Gradient fills are reserved for the Pro upgrade affordance only.
- ❌ **Don't use orange `#f97c00` decoratively** — orange is `--be-icon-warning`, the warning icon color. Decorative orange will read as a system warning to users.
- ❌ **Don't use border-radius `8px` or higher on buttons** — pills always go full-round. Anything between 4px and 99px reads as half-committed.

---

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|------|-------|-------------|
| Mobile | ≤ 603px | Project grid collapses to 1 column; owners list font-size drops to 12px; nav becomes hamburger; hero typography downscales 50% |
| Tablet | 604-1024px | Project grid 2-3 cols; rf-owners list font-size 12px; nav remains horizontal |
| Desktop | 1025-1080px | Project grid 3 cols; rf-owners list font-size 13px; full nav |
| Desktop Wide | 1080-1280px | Project grid 4 cols; SearchTypeahead result font-size 15-22px |
| Wide | ≥ 1280px | Project grid 5+ cols; SearchTypeahead `result-font-size: 22px`; max-width caps at editorial ~1280px |
| Ultra-wide hero | ≥ 1600px | Hero/landing cap at 2968px container; rest of page rails stay at 1280px |

The system uses 79+ `max-width: 603px` declarations and 38+ `max-width: 1024px` — these two are the canonical mobile/tablet pivots.

### Touch Targets
- Minimum interactive size: **24px** (`--be-minimum-interactive-size` = `--be-sp-6` = 1.5rem).
- Buttons hit ≥32px for normal, ≥40px for large — exceeds the 24px floor.
- Avatar/icon buttons honor the 24px minimum even when the visual icon is 14-16px (`--be-icon-size` / `--be-icon-small-size`).

### Collapsing Strategy
- Typography downscales: hero 64px → 48px → 36px on mobile; section heading 20px → 18px → 16px.
- Project grid collapses 5 → 4 → 3 → 2 → 1 across breakpoints.
- Nav becomes hamburger at ≤603px; sidebar (filter rail) becomes a bottom sheet on tablet+.
- Owner-row metadata trades a 14px font on desktop for a 12px on tablet to keep single-line display.
- SearchTypeahead grows: 15px result text on tablet → 22px on desktop wide (the search experience is a hero on desktop, utility on mobile).

### Image Behavior
- Project covers preserve aspect-ratio with `object-fit: cover`; placeholders sit on `--be-bg-project-cover` (#f0f0f0).
- Hero/showcase imagery fades to white via `linear-gradient(-90deg, rgba(255,255,255,0) 0%, white 70%)` to blend into editorial copy.
- Avatars: 20px (`--be-avatar-size` = `--be-sp-5`) standard; pro creators get a 3px halo via double box-shadow.

---

## 9. Agent Prompt Guide

### Quick Color Reference

- Primary CTA: Behance Blue (`#0057ff`)
- CTA Hover: Blue-700 (`#003ecb`)
- CTA Active: Blue-800 (`#002f9a`)
- Background: Pure White (`#ffffff`)
- Tile / off-white: Grey-50 (`#f9f9f9`)
- Heading text: Near-Black (`#191919`)
- Body text: Near-Black (`#191919`)
- Body-secondary text: Grey-600 (`#707070`)
- Muted text / disabled: Grey-500 (`#909090`)
- Border (default hairline): Grey-300 (`#e8e8e8`)
- Border (hover): Grey-400 (`#cdcdcd`)
- Link / inline action: Behance Blue (`#0057ff`)
- Success: Green-400 (`#028901`)
- Error / Reject: Red-500 (`#d00d00`)
- Warning icon: Orange-500 (`#f97c00`)
- Project tile placeholder: Grey-100 (`#f0f0f0`)
- Inverted nav background: Grey-800 (`#303030`)
- Modal backdrop: `rgba(0,0,0,0.65)` + 5px backdrop-blur

### Example Component Prompts

> "Create a Behance-style hero section on white (#ffffff). Headline at 64px Acumin Pro Wide weight 700, line-height 1.10, letter-spacing -0.02em, color #191919. Subhead at 18px Adobe Clean weight 600, line-height 1.35, color #707070. Primary CTA: pill button (border-radius 9999px), background #0057ff, text #ffffff, padding 12px 20px, font 14px Adobe Clean weight 600. Secondary CTA: pill button, background #ffffff, text #191919, border 1px #e8e8e8, same padding."

> "Create a Behance project card. White background #ffffff, border 1px #e8e8e8, border-radius 4px. Cover image edge-to-edge at top with no rounding, aspect 4:3, placeholder fill #f0f0f0. Below cover: 16px padding, title in 13px Adobe Clean weight 700 color #191919 (1.35 line-height, max 2 lines with ellipsis), owner row with 20px avatar circled in 1px white shadow + 13px Adobe Clean weight 700 link to creator. On hover, lift via box-shadow 0 1px 2px rgba(25,25,25,0.2)."

> "Create a Behance-style notification badge: 10px Adobe Clean weight 600, background #0057ff, text #ffffff, 1px white border (#ffffff), border-radius 3px, padding 2px 5px, positioned absolute top-right of an avatar with -10px top offset."

> "Create the Behance top navigation. Background #ffffff, height 60px, 24px horizontal padding, border-bottom 1px #e8e8e8. Logo on left in Acumin Pro Wide #191919. Nav links at 13px Adobe Clean weight 700 color #191919, 8px 16px padding, transparent background, hover background #f0f0f0 with border-radius 9999px (the hover is the pill, not the link itself). Right side: search input pill (32px height, #ffffff bg, 1px #e8e8e8 border, 4px radius), then primary blue Sign-In pill button #0057ff."

> "Create a Behance-style image lightbox modal. Backdrop: rgba(0,0,0,0.65) with backdrop-filter: blur(5px). Modal container: #ffffff, 4px border-radius, no border, no shadow (the backdrop carries elevation). Close button: ghost variant — rgba(0,0,0,0.65) background, white text, 9999px radius, 12px 20px padding. Image container fills modal at object-fit contain on a #000000 inner background."

> "Create a Behance dark-mode bottom toolbar. Background #303030, white text #ffffff, 60px height, 24px horizontal padding. Action buttons: ghost variant — rgba(0,0,0,0.65) bg with white text, 9999px radius. Pro/highlight CTA: Behance Blue #0057ff pill."

> "Create a Behance creator profile header. Avatar 80px circle on the left with 3px white halo (box-shadow: 0 0 0 1px #474747, 0 0 0 3px #ffffff). Name in 20px Adobe Clean weight 700 color #191919. Bio in 14px Adobe Clean weight 400 color #707070, line-height 1.43. Two buttons: 'Follow' as primary blue pill (#0057ff, white text), 'Hire Me' as contrast pill (#191919 bg, white text). 16px gap between buttons."

### Iteration Guide

1. **Default to pills.** If you're rendering a button and it's not a pill (`border-radius: 9999px` or `100px`), it's not Behance. The only square containers in Behance are project tiles and image surfaces.
2. **Behance Blue is `#0057ff`, not `#0066ff`, not `#0080ff`.** The exact rgb(0, 87, 255) is the canonical brand. Never shift.
3. **Body text is `#191919`, not `#000`.** This is the single most-overlooked detail when porting designs to Behance. The warm near-black makes the chrome read native.
4. **Padding on a normal button is 12px vertical / 20px horizontal.** Use `--be-sp-3` and `--be-sp-5` if you have access to the token system; the asymmetry preserves pill geometry.
5. **Adobe Clean weight 600 is the action weight.** Buttons, nav links (when bold), interactive labels — all 600. Reserve 700 for owned-content titles (project title, creator name) and 400 for body copy.
6. **Shadow alpha uses `rgba(25,25,25, α)`, not `rgba(0,0,0, α)`.** This is the Behance grey-900 triplet, not pure black. The warmer shadow matches the warmer text and surface tones.
7. **Use `--be-color-blue-100` (#f5f8ff) as a surface, not as text.** Tertiary action backgrounds, hover halos, accent fills — never as a typography color.
8. **Hero uses Acumin Pro Wide; everything else is Adobe Clean.** If you're not rendering the Be wordmark, an editorial hero, or a marketing landing splash, use Adobe Clean.
9. **Spacing values resolve to `--be-sp-N` where N is a quarter-rem integer.** When in doubt, round to 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64. Avoid 5, 7, 9, 11, 13 except where the canonical token exists (`--be-sp-1-25` = 5px, `--be-sp-3-25` = 13px).
10. **Project content always wins.** If you're tempted to add color, weight, or shadow to chrome, ask whether it would distract from a hypothetical 4-color masonry of user artwork. If yes, dial back.

---
<!-- migrated from apps/design/src/data/designs/behance/DESIGN.md -->