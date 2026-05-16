# Microsoft

> Category: Enterprise
>
> Material Application · Elevation System. Source-derived tokens, components and responsive composition rendered through the active design skin.

## Palette

- **primary:** `#0067b8`
- **secondary:** `#262626`
- **tertiary:** `#005da6`
- **neutral:** `#f2f2f2`
- **surface:** `#ffffff`
- **text:** `#262626`
- **text-muted:** `#616161`
- **border:** `#e6e6e6`
- **error:** `#e0001b`
- **success:** `#107c10`
- **link:** `#0067b8`
- **link-hover:** `#005da6`
- **link-active:** `#005293`
- **brand-yellow:** `#ffb900`
- **brand-orange:** `#d83b01`
- **brand-purple:** `#5c2e91`
- **brand-magenta:** `#b0004a`
- **brand-teal:** `#008272`

## 1. Visual Theme & Atmosphere

Microsoft's marketing surface is the calling card of the Microsoft Web Framework (MWF) — a pre-CSS-variables, compiled-stylesheet system that has powered microsoft.com for over a decade and still sets the visual register for Microsoft 365, Surface, and Xbox storefronts. The aesthetic is **enterprise-utility**: square corners, generous whitespace, Segoe UI as the brand voice, and a single saturated **Microsoft Blue (`#0067b8`)** that does the work of signaling every primary action, link, and focus boundary. Type sizes step down from a 62px hero in **Segoe UI Light (weight 100)** through Semilight (200) section heads to a 15px Semibold (600) call-to-action — that weight contrast IS the typographic ladder.

The palette is broad but disciplined: a Microsoft Blue spine for action, a near-black `#262626` body color (never pure black for prose), the four iconic logo-tile hues (red `#f25022`, green `#7fba00`, blue `#00a4ef`, yellow `#ffb900`) reserved for product moments, and a tonal gray scale of `#f2f2f2`/`#e6e6e6`/`#ccc`/`#737373`/`#404040`/`#262626` doing all of the surface, divider, and label work. Surfaces are flat — `box-shadow` is rare (most often `0 4px 8px 0 rgba(0,0,0,0.2)` on hover, occasionally `0 2px #0067b8` as an inset focus marker) and there is **zero glassmorphism / backdrop blur** on the page. Microsoft built MWF for legacy IE and high-contrast Windows themes; that constraint became its visual identity.

The single most distinctive choice is **squared geometry everywhere**. Buttons, inputs, cards, alerts, search bars — all `border-radius: 0`. The only rounded shapes are 50% (circular dots, avatars) and a 3px hint on tabs/links. In an industry that moved to 8-12px radii a decade ago, Microsoft's persistence with 0 reads as deliberate enterprise rigor — the geometry of forms, dashboards, and product chrome rather than consumer apps. Combined with **dashed `1px dashed #000` focus rings** instead of glow halos, the surface signals "Windows, Office, Azure" before any logo lands.

The voice is **carbon-enterprise / govuk-conservative** — accessibility-first (WCAG 2.x compliant high-contrast pairs everywhere), information-dense, and explicitly multi-locale. Anything that feels playful (gradient washes, rounded geometry, drop shadows) is suppressed in favor of contrast and copy clarity.

**Key Characteristics:**
- Microsoft Blue `#0067b8` is THE brand action color — primary CTA bg, link color, focus border, brand accent
- Segoe UI is the only voice; 5 weights ship (Light 100, Semilight 200, Regular 400, Semibold 600, Bold 700)
- Display heads use **weight 100/200** — Semibold/Bold is reserved for buttons, alerts, and tab actives
- All buttons, inputs, cards, alerts have `border-radius: 0` — squared geometry is signature
- Dashed `1px dashed #000` focus rings, NOT glow shadows — MWF accessibility heritage
- Body color is `#262626` (near-black), never pure `#000` for prose
- Surfaces are flat — no backdrop-blur, only one ambient hover shadow `0 4px 8px 0 rgba(0,0,0,0.2)`
- Container caps at 1600px; 5-tier breakpoint ladder (540 / 768 / 1084 / 1400 / 1600)
- Dark mode is a `.theme-dark` class swap (539 rule overrides), not a CSS-var flip
- MWF-MDL2 icon font (`mwfmdl2-v3.54.woff`) is the symbol set, not inline SVG

## 2. Color Palette & Roles

### Primary (Microsoft Blue)
- **Microsoft Blue** (`#0067b8`): the canonical action color. Background of `.c-call-to-action.f-heavyweight`, color of `.c-hyperlink`, `.c-action-trigger`, focus border on `.c-search input`, and the line under active tabs. 32 references across the page — the single most semantically loaded hue.
- **Microsoft Blue Dark** (`#005da6`): hover for primary CTAs and links; also the focused link state. Subtractive ~4% from primary — never a fresh hue, just a darken.
- **Microsoft Blue Pressed** (`#005293`): active/pressed state for primary buttons and links. Continues the linear darkening.
- **Microsoft Blue Tint** (`#cce1f1`): pale 10% wash used for `.c-callout.f-info` chips, "Did you know" panels, and large-button hover backgrounds when fill is required without raising elevation.
- **Legacy Web Blue** (`#0078d7`): present in older Windows-product surfaces (kept for parity with Windows shell). Reserved — do not use for new content.

### Brand & Logo Tiles
- **Logo Yellow** (`#ffb900`): the yellow tile of the four-square Microsoft logo; also Surface accent and Microsoft Rewards highlight.
- **Office Orange** (`#d83b01`): Outlook / Word brand; used in product cards for Office surfaces.
- **Microsoft 365 Purple** (`#5c2e91`): the M365 product hue; used in Copilot / Stream chrome.
- **Power Magenta** (`#b0004a`): Power Platform brand; used on Power BI / Power Apps storefront chips.
- **Teams Teal** (`#008272`) and **Azure Cyan** (`#00b7c3`): communication and cloud product brands.
- **Xbox Green** (`#107c10`): Xbox brand and the system success color (positive status messages reuse Xbox green by design).

### Accent Colors (Status & Highlight)
- **Alert Red** (`#e0001b`): error status text and the recall/recall-action chip.
- **Alert Crimson** (`#e81123`): the high-priority alert tile for safety / billing notifications.
- **Warning Amber** (`#dab40f`): non-blocking warning chip.
- **Highlight Yellow** (`#fff999`): the body background of a default `.c-alert` (yes — pure pastel yellow alert page-banner; this is signature MWF).
- **Caution Orange** (`#c23501`): pressed-warning state.

### Interactive (Hover / Active / Focus)
- Hover link: `#005da6` (always — never invented per-context)
- Active link: `#005293`
- Focus outline: `1px dashed #000` (light theme) or `1px dashed #fff` (dark theme), with `outline-offset: 0`
- Focus inset marker: `box-shadow: 0 2px #0067b8` on the SPAN inside CTAs (under-line focus)
- Disabled fill: `#ccc` background with `rgba(0,0,0,0.2)` text

### Neutral Scale (Heading → Caption)
- **`#000000`** Pure Black: only for max-contrast heading edges and dashed focus rings (84 refs but used surgically, not as default body)
- **`#1a1a1a`** Coal: dense paragraph color in M365 product detail pages (7 refs)
- **`#231f20`** Alert Black: the body color INSIDE `.c-alert` page banners (4 refs in alert subtree)
- **`#262626`** Slate Black: the canonical default body color (17 refs) — pair this, not `#000`, with `#fff` surfaces
- **`#404040`** / **`#464646`** / **`#4d4d4d`**: caption tier (small product specs, "Starts at $X" subcopy)
- **`#616161`** Nav Slate: the unhovered nav link color
- **`#737373`** / **`#777`**: tertiary captions
- **`#919191`** / **`#999`** / **`#b3b3b3`**: disabled text and skeleton states
- **`#ccc`** Microsoft Gray: the canonical hairline divider hue (18 refs) — second only to `#0067b8` as the most-loaded UI color
- **`#d9d9d9`** / **`#d2d2d2`** / **`#d3d3d3`**: form control borders, table row dividers
- **`#e6e6e6`** Surface Hairline: the canonical card edge / footer divider (19 refs)
- **`#f2f2f2`** Chrome Chip: UHF (Universal Header Footer) chip background, neutral surface chip (22 refs)

### Surface & Borders
- **`#ffffff`** White: 98 refs — the canonical page surface and the universal card background.
- **`#f2f2f2`** Pale Gray: alt surface chip / search bar fill in the global header.
- **`#e6e6e6`** Hairline: card edge, footer divider, skip-to-main focus background.
- **`#ccc`** Strong Hairline: form border, table dividers (paired with `#fff` surface for contrast).
- **`#cce1f1`** Pale Blue: callout / info-panel surface — the only hued surface in the system besides white.

### Shadow Colors
- `rgba(0,0,0,0.2)` — the only ambient shadow tone (ambient hover on cards)
- `rgba(0,0,0,0.05)` — dark-theme thin separators
- Shadows ARE NOT a primary depth signal — see §6.

### Color Philosophy
Microsoft's palette is **product-anchored, not aesthetic-anchored**. Every saturated hue is a product brand (Blue = Microsoft, Yellow = Surface/Rewards, Green = Xbox, Purple = 365, Orange = Office, Magenta = Power Platform, Teal = Teams, Cyan = Azure). The neutral scale is wide (10 steps from `#1a1a1a` to `#f2f2f2`) precisely because product chrome must coexist with product-brand color floods. Pure `#000` is reserved for max-contrast moments (focus rings, alert text on yellow); body prose lives at `#262626` to soften default reading. Microsoft Blue's `#0067b8` (not the brighter `#0078d7` Windows blue, not the darker `#005293`) is the deliberate web-marketing tone — picked once, cascaded everywhere.

## 3. Typography Rules

### Font Family
- **Primary:** Segoe UI — self-hosted via `latest.woff2` from `c.s-microsoft.com/static/fonts/segoe-ui/west-european/`. Five static weights ship (100 Light, 200 Semilight, 400 Regular, 600 Semibold, 700 Bold). The CSS `@font-face` declares each weight from a separate file, with `local('Segoe UI')` first to use the system copy on Windows.
- **Stack:** `'Segoe UI', SegoeUI, Arial, Helvetica, 'Helvetica Neue', sans-serif` — Arial/Helvetica fallbacks are mandatory for non-Windows where Segoe UI is unavailable.
- **Icon font:** **MWF-MDL2** (`mwfmdl2-v3.54.woff`) — Microsoft Design Language 2 icon font. Used via `.c-glyph::before` with `content: '\E700'` (etc.) for chevrons, search, hamburger, etc. NOT inline SVG — Microsoft's symbol set predates the SVG-icon-set norm.
- **No OpenType features detected.** No `font-feature-settings` rule appears in the page CSS. Segoe UI on Windows enables stylistic alternates by default in some system contexts; in MWF web they are NOT explicitly toggled.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Features | Notes |
|---|---|---|---|---|---|---|---|
| display-hero | Segoe UI | 62px | 100 (Light) | 72px | 0 | none | Marketing hero h1; Light is the marketing voice |
| display-large | Segoe UI | 46px | 100 (Light) | 56px | 0 | none | `.c-heading-1` — primary page title |
| section-heading | Segoe UI | 34px | 200 (Semilight) | 40px | 0 | none | `.c-heading-2` — section openers |
| subheading-large | Segoe UI | 26px | 200 (Semilight) | 32px | 0 | none | `.c-heading-3` — sub-section heads |
| subheading | Segoe UI | 20px | 600 (Semibold) | 24px | 0 | none | `.c-heading-4` — product-card titles, FAQ heads |
| body-large | Segoe UI | 18px | 400 (Regular) | 28px | 0 | none | `.c-paragraph-1` — lead paragraphs |
| body | Segoe UI | 15px | 400 (Regular) | 20px | 0 | none | `.c-paragraph` — canonical body, link, button label size |
| body-small | Segoe UI | 13px | 400 (Regular) | 18px | 0 | none | `.c-paragraph-3` — fine print, meta lines |
| button | Segoe UI | 15px | 600 (Semibold) | 20px | 0 | none | `.c-call-to-action` — Semibold lifts CTAs out of body weight |
| button-small | Segoe UI | 13px | 600 (Semibold) | 18px | 0 | none | `.x-compact` action triggers in toolbars |
| link | Segoe UI | 15px | 400 (Regular) | 20px | 0 | none | `.c-hyperlink` — Regular weight; emphasis comes from color, not weight |
| caption | Segoe UI | 12px | 400 (Regular) | 16px | 0 | none | `.c-caption` — secondary metadata |
| caption-small | Segoe UI | 11px | 400 (Regular) | 15px | 0 | none | `.c-caption-2` — UHF nav meta, badges |
| micro | Segoe UI | 10px | 400 (Regular) | 12px | 0 | none | `.c-caption-4` — © Microsoft 2024 footer line |
| alert-text | Segoe UI | 13px | 700 (Bold) | 18px | 0 | none | `.c-alert` body — Bold for high-noticeability inside the alert chip |
| icon-mdl2 | MWF-MDL2 | 16px | 400 | 16px | 0 | none | `.c-glyph` — symbols only, never user text |

### Principles
- **Weight contrast IS the ladder.** Light (100) and Semilight (200) carry the marketing register; Regular (400) is body and link; Semibold (600) is buttons, tab actives, and small heads; Bold (700) is reserved for `.c-alert` body. Never use Bold for headlines — that's not Segoe UI's marketing voice.
- **Line-heights are absolute, not unitless.** MWF locks line-height in pixels (`line-height: 56px` on a 46px head, `line-height: 20px` on 15px body) — multi-line copy aligns to the layout baseline rather than scaling with font-size.
- **Letter-spacing stays at 0 across the entire scale.** No tracking, no kerning override. Segoe UI's native metrics carry the system.
- **Body is 15px, not 16px.** The MWF baseline is intentionally one notch tighter than the Tailwind / Bootstrap default — gives the marketing surface a denser, more "desktop product" feel than a typical CMS site.
- **Heading color is `#262626`, not `#000`.** The display sizes use a softer near-black — pure `#000` is reserved for `.c-alert` text on yellow surfaces and dashed focus rings.

## 4. Components

### Buttons

The MWF surface distinguishes three button registers: **heavyweight** (filled), **standard** (outlined), and **lightweight** (ghost / chevron link). All three have `border-radius: 0` — squared geometry is the system signature.

**Heavyweight Primary** (`button-primary`) — `.c-call-to-action.f-heavyweight`
- Background: `#0067b8` (Microsoft Blue)
- Text: `#ffffff`
- Border: `2px solid transparent` (placeholder for focus expansion)
- Padding: `10px 20px 6px 22px` (asymmetric — vertical bias top to compensate for Segoe UI's optical center)
- Radius: `0px`
- Font: 15px Segoe UI weight 600, line-height 1.3, letter-spacing 0
- Transition: `all 200ms ease-in-out` + `box-shadow 0 4px 8px 0 transparent`
- Use: primary marketing CTA ("Buy now", "Get Microsoft 365", "Shop Surface")

**Heavyweight Hover** (`button-primary-hover`)
- Background: `#005da6` (Microsoft Blue Dark)
- Text: `#ffffff`
- Adds: `box-shadow: 0 4px 8px 0 rgba(0,0,0,0.2)` (the only ambient elevation in the system)

**Heavyweight Focus** (`button-primary-focus`)
- Outline: `2px solid #000000`
- The interior `<span>` receives `box-shadow: 0 2px #ffffff` — an inset white underline on the label

**Heavyweight Active** (`button-primary-active`)
- Background: `#005293` (Microsoft Blue Pressed)
- Transform: `scale(.98)` on .x-tap-target containers

**Standard Outlined** (`button-secondary`) — `.c-action-trigger`
- Background: `transparent`
- Text: `#0067b8`
- Border: `1px solid transparent` (becomes `1px dashed currentColor` on focus)
- Padding: `6px 0 8px` or `6px 10px 8px`
- Radius: `0px`
- Font: 15px Segoe UI weight 600
- Use: secondary in-content actions ("Learn more", "Compare plans")

**Lightweight / Chevron Link** (`button-ghost`) — `.c-call-to-action.f-lightweight`
- Background: `transparent`
- Text: `#0067b8`
- Border: `transparent`
- Padding: `10px 3px 7px 0`
- Use: in-line "Read more →" affordances; the chevron is rendered via MWF-MDL2 glyph

### Cards & Containers

**Card** (`card`) — `.c-card`, `.f-product-placement`
- Background: `#ffffff`
- Border: `1px solid #e6e6e6` (some variants are border-less, relying on margin)
- Padding: `24px` (lg spacing) interior gutter
- Radius: `0px`
- Shadow: none by default; `0 4px 8px 0 rgba(0,0,0,0.2)` on hover only
- Use: product tiles, news cards, value-prop blocks

**Section / Module** — `.m-area-heading`, `.m-product-placement`
- Wraps content blocks; usually no border, just margin (`48px 0 0` typical)
- Hero modules use `.c-hero` with full-bleed surface (no card chrome)

### Inputs & Forms

**Text Input** (`input-text`) — `.c-text-field input[type="text"]`, `.c-search input`
- Background: `#ffffff` (light theme) / `rgba(0,0,0,0.6)` (dark theme)
- Text: `#262626`
- Border: `1px solid #ccc` (default) — becomes `2px solid #0067b8` on focus
- Padding: `7px 10px` (or `7px 38px 7px 10px` when paired with a clear-button)
- Radius: `0px`
- Hover: `background: rgba(255,255,255,0.8)` (search bar); `background: rgba(0,0,0,0.8)` in dark theme

There is no separate "label", "help-text", or "error-text" component family declared at this surface — labels are visually rendered with `.c-label` (Segoe UI 13px Regular `#262626`) and errors via `.c-alert.f-error`.

### Badges / Tags / Pills

**Default Badge** (`badge-default`) — `.c-badge` is rare on this surface; the closest is `.c-tag`
- Background: `#f2f2f2`
- Text: `#262626`
- Border: `transparent`
- Padding: `2px 4px`
- Radius: `0px`
- Font: 11px Segoe UI weight 600

The MWF marketing surface does not declare a rich tag/chip system — most "tag" affordances are inline links (`.c-hyperlink`). If you ship a tag-heavy interface on Microsoft brand, derive sizing from `caption-small` and keep `border-radius: 0`.

### Navigation

**Universal Header** (`nav-header`) — `.context-uhf`, `.c-uhfh`
- Background: `#ffffff`
- Text: `#262626` (active) / `#616161` (default nav link, opacity 0.6)
- Border-bottom: `1px solid #e6e6e6`
- Height: `~48px` (the UHF row); a search row may stack below
- Transition: `all .3s ease-in` on opacity
- Padding: `0 5%` outer / `0 12px` per-link

**Active Tab Indicator** — `.f-pivot.f-active`
- `border-bottom: 2px solid #0067b8`
- Color: `#000000`
- Font weight: 600

**Skip-to-main link** — `.m-skip-to-main:focus`
- Background: `#e6e6e6`
- Text: `#0067b8`
- Padding: `24px`

### Alerts

**Default Alert** (`alert`) — `.c-alert`
- Background: `#fff999` (pale cautionary yellow — signature MWF)
- Text: `#231f20` (deep slate, NOT pure black)
- Border: `1px dashed #000` (the alert IS the focus container)
- Padding: `13px 48px 13px 20px` (right padding accommodates close button)
- Radius: `0px`
- Font: 13px Segoe UI weight 700

Variant icons (info / success / warning / error) use color overrides: `#107c10` (success green), `#dab40f` (warning amber), `#e0001b` (error red). The pale-yellow body is universal — the tint signals "alert" before any semantic glyph lands.

### Decorative Elements
- **Dashed focus rings:** `1px dashed #000` (or `#fff` in dark theme), `outline-offset: 0`. This is the hallmark MWF accessibility marker — no glow, no shadow halo.
- **Logo tile motif:** the four-square Microsoft logo (`#f25022` red / `#7fba00` green / `#00a4ef` blue / `#ffb900` yellow) is rendered as an `<img>` (PNG from `img-prod-cms-rt-microsoft-com.akamaized.net`), not as inline CSS. Treat the four hues as decorative-only; never use them as UI status colors.
- **MWF-MDL2 glyphs:** chevrons, search, hamburger, close — all rendered via the icon-font pseudo-element (`::before` with content codepoints).

## 5. Layout Principles

### Spacing System
The MWF spacing system is **anchored at 12px**, with multi-axis composite paddings rather than a strict 4/8/12/16 token ladder. Common building blocks:
- `4px`, `8px`, `12px`, `16px`, `24px`, `48px` — the primary single-axis values
- Composite paddings carry asymmetric values to compensate for Segoe UI's optical center: `10px 20px 6px 22px` (CTA), `7px 38px 7px 10px` (input with affordance), `13px 48px 13px 20px` (alert)
- Section gutters: `48px 0 0` between modules, `24px 0` inside cards

### Grid & Container
- **Container max-width:** `1600px` (3 references — the canonical lid). Older surfaces use `1300px` or `1618px`.
- **Inner padding:** `0 5%` on outermost rails, capped at the breakpoints.
- **Hero module:** full-bleed (no max-width), with copy block constrained to ~50% width on `≥1084px`.
- **Product-placement grid:** 4-column on `≥1084px`, 2-column on `768-1083px`, 1-column on `<768px`.

### Whitespace Philosophy
Microsoft's marketing surface uses whitespace as **product-zoning**, not aesthetic luxury. Sections are separated by hard 48px gutters and `1px solid #e6e6e6` rules, not large negative space. The page can comfortably stack 8-10 product modules vertically without the reader losing the brand register — that density is intentional. The MWF voice is "we have a lot to show you, and we'll respect your bandwidth", not "we'll let one product breathe across a hero".

### Border Radius Scale
- `0px` — buttons, inputs, cards, alerts, tags (the system default)
- `3px` — tiny exceptions for chips/pills inside tabs (`border-radius: 3px` on `.c-flipper` thumb)
- `10px` — `.c-callout` info bubbles
- `9999px` (50%) — circular avatars, status dots, and the carousel pagination dots

If you ship a feature on Microsoft brand and feel tempted to use 8px or 12px radius, **resist** — the brand reads as Microsoft because the corners are square.

## 6. Depth & Elevation

The system is **intentionally low-elevation**. Depth is communicated via border + surface contrast and via the dashed focus outline, not via shadows. There is exactly one ambient hover shadow declared in the entire concatenated stylesheet.

| Level | Treatment | Use |
|---|---|---|
| Flat (default) | `box-shadow: none` | Cards, sections, inputs, alerts at rest |
| Hover ambient | `0 4px 8px 0 rgba(0,0,0,0.2)` | Lifted product card on `:hover` (the only ambient shadow) |
| Pressed underline (focus) | `box-shadow: 0 2px #0067b8` (or `#fff`, or `#000`) | Inset 2px underline on `<span>` inside CTAs to signal keyboard focus |
| Outline ring (focus) | `outline: 1px dashed #000` (light) / `1px dashed #fff` (dark) | All interactive surfaces — buttons, inputs, links, tabs |
| Outline strong (button focus) | `outline: 2px solid #000` | `.c-call-to-action.f-heavyweight:focus` — solid 2px ring on heavy CTAs |
| Decorative shadow (rare) | `2px 2px 2px #777` or `1px 1px 5px 3px #ccc` | Legacy product-detail surfaces only |

### Shadow Philosophy
Microsoft's MWF treats shadows as **an accessibility cost**: each elevation level adds visual noise and complicates high-contrast / Windows-system theme overrides. The system therefore uses depth tokens that survive forced-color modes — borders (`#e6e6e6`, `#ccc`), dashed outlines (`1px dashed currentColor`), inset underlines (`box-shadow: 0 2px ...`). The single ambient shadow on hover is functional, not decorative — it's the only signal that a tile is interactive when text alone wouldn't communicate it.

## 7. Do's and Don'ts

### Do's (brand-specific)
- ✅ Use **Microsoft Blue `#0067b8`** as the universal primary action — CTA fill, link color, focus border, active-tab underline. One blue, everywhere.
- ✅ Use **Segoe UI weight 100 (Light)** for hero / display heads and **weight 200 (Semilight)** for section titles — that low-weight ladder IS the marketing voice.
- ✅ Use **Segoe UI weight 600 (Semibold)** for buttons, tab actives, and h4 product titles — never weight 700.
- ✅ Set **all interactive `border-radius` to `0`** — buttons, inputs, cards, alerts, search bars. Squared geometry is signature.
- ✅ Use **`#262626` for body prose**, not `#000`. Reserve pure black for alert text on yellow and dashed focus rings.
- ✅ Use the **MWF-MDL2 icon font** (or its semantic equivalent) for system glyphs — chevrons, search, close, hamburger.
- ✅ Use **`1px dashed #000` focus rings** with `outline-offset: 0` — the MWF accessibility heritage.
- ✅ Use the **pale yellow `#fff999`** as the alert body background — it's signature MWF.
- ✅ Pair the **four logo-tile hues** (`#f25022` / `#7fba00` / `#00a4ef` / `#ffb900`) for brand moments only, never for UI status.

### Don'ts (brand-specific)
- ❌ **Don't round buttons or cards.** `border-radius: 0` is the brand. Even `border-radius: 4px` reads as not-Microsoft.
- ❌ **Don't use Segoe UI Bold (weight 700) for headlines** — it's reserved for alert body text. Display heads use weight 100/200.
- ❌ **Don't substitute `#0078d7` (Windows blue) for `#0067b8` (Microsoft Blue)** — they look identical at a glance but differ semantically. `#0067b8` is the marketing color; `#0078d7` is legacy Windows shell.
- ❌ **Don't use pure `#000000` for body prose** — Microsoft pairs `#262626` with white for default reading.
- ❌ **Don't add backdrop-blur or glassmorphism.** MWF has zero `backdrop-filter` — the system relies on solid surfaces and high-contrast borders.
- ❌ **Don't add layered shadows.** The only ambient shadow is `0 4px 8px 0 rgba(0,0,0,0.2)` on hover; everything else is flat. A multi-layer Stripe-style shadow is wrong here.
- ❌ **Don't use the four logo-tile hues as link / status colors.** They mean "Microsoft brand", not "tap me / saved / error". Status uses red `#e0001b`, green `#107c10`, amber `#dab40f`.
- ❌ **Don't draw glow focus rings.** MWF uses dashed `1px dashed #000` outlines. A `box-shadow: 0 0 0 3px rgba(0,103,184,0.5)` halo is not the brand.
- ❌ **Don't use 16px as the body baseline.** Microsoft's body is **15px** with 20px line-height — that one-notch-denser reading is the MWF marketing register.
- ❌ **Don't use Inter, Helvetica, or system-ui as the primary font.** Segoe UI must lead the stack; Arial/Helvetica fallback only.
- ❌ **Don't use a colored alert body.** `.c-alert` is always pale yellow `#fff999` — variant signals come from the icon hue, not the chip background.

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|---|---|---|
| xs (mobile-small) | `0 – 539px` | 1-column stacked layout; hero copy block 100% width; UHF collapses to hamburger; 320px is the implementation floor |
| sm (mobile-large) | `540px – 767px` | Still 1-column for product placement; hero copy stays 100% but type ramps up; nav still hamburger |
| md (tablet) | `768px – 1083px` | 2-column product placement; hero copy block ~70% width; UHF expands but trims meta links |
| lg (desktop) | `1084px – 1399px` | 4-column product placement; hero copy block ~50%; full UHF nav row |
| xl (desktop-wide) | `1400px+` | Full layout; container caps at 1600px; widescreen heroes |

### Touch Targets
- Minimum interactive size: 44x44px on mobile, 36x36px on desktop
- `.c-action-trigger` declares `min-width: 36px`; CTAs typically run 40-48px tall via padding
- Hover-only affordances (e.g. carousel chevrons) are duplicated as visible buttons on `<768px` to satisfy touch

### Collapsing Strategy
- **Typography downscales**: hero `62px → 46px → 34px` from xl → md → xs
- **UHF nav** collapses to hamburger below 860px
- **Product-placement grid** moves 4 → 2 → 1 columns at 1084 / 768 / 540 breakpoints
- **Mega-menu** opens as full-screen drawer below 768px instead of hover panel
- **Search** moves from inline (≥860px) to icon-toggle below

### Image Behavior
- Hero images are CDN-served from `img-prod-cms-rt-microsoft-com.akamaized.net` with `?ver=` cache-bust query
- Product imagery uses `<picture>` with art-direction breakpoints at 540 / 1084
- Logo PNG (`RE1Mu3b`, 4054 bytes) loads at 1x; high-DPR devices receive `?ver=5c31` variant

## 9. Agent Prompt Guide

### Quick Color Reference

- Primary CTA: Microsoft Blue (`#0067b8`)
- CTA Hover: Microsoft Blue Dark (`#005da6`)
- CTA Pressed: Microsoft Blue Pressed (`#005293`)
- Pale Blue Surface (info / panel): (`#cce1f1`)
- Page Background: White (`#ffffff`)
- Card / Chip Surface: Pale Gray (`#f2f2f2`)
- Heading text: Slate Black (`#262626`)
- Body text: Slate Black (`#262626`)
- Caption text: Mid Gray (`#616161`)
- Disabled text: Light Gray (`#999999`)
- Hairline divider: Microsoft Hairline (`#e6e6e6`)
- Strong divider / form border: Microsoft Gray (`#cccccc`)
- Link: Microsoft Blue (`#0067b8`)
- Alert background: Pale Yellow (`#fff999`)
- Error: Microsoft Red (`#e0001b`)
- Success: Xbox Green (`#107c10`)
- Warning: Amber (`#dab40f`)
- Brand tile yellow: (`#ffb900`)
- Brand tile orange: (`#d83b01`)
- M365 purple: (`#5c2e91`)

### Example Component Prompts

> **Hero section:** Create a Microsoft.com-style hero on white background. Headline at 62px Segoe UI weight 100 (Light), line-height 72px, color `#262626`. Subtitle at 18px Segoe UI weight 400, line-height 28px, color `#262626`. Heavyweight CTA button — `#0067b8` background, white text, 15px Segoe UI weight 600, padding `10px 20px 6px 22px`, `border-radius: 0`, hover `#005da6` with `box-shadow: 0 4px 8px 0 rgba(0,0,0,0.2)`. Outline `1px dashed #000` on focus. Container max-width 1600px, inner padding `0 5%`.

> **Product card:** Create a square product card. White `#ffffff` background, `1px solid #e6e6e6` border, `border-radius: 0`, padding 24px. Product title at 20px Segoe UI weight 600, color `#262626`. Price at 15px Segoe UI weight 400, color `#404040`. CTA inline as `.c-action-trigger` — transparent background, text `#0067b8`, weight 600, no border. On hover, raise card with `box-shadow: 0 4px 8px 0 rgba(0,0,0,0.2)`. NO border-radius rounding.

> **Alert banner:** Create a yellow alert banner. Background `#fff999` (signature MWF pale yellow), text `#231f20`, font 13px Segoe UI weight 700, padding `13px 48px 13px 20px`, `border-radius: 0`, optional `1px dashed #000` outline. Close button positioned right with MWF-MDL2 close glyph. Use this for system-wide notifications ("Your account was updated", "Service advisory").

> **Navigation header:** Create a Microsoft.com universal header bar. Height 48px, white `#ffffff` background, `border-bottom: 1px solid #e6e6e6`. Microsoft logo PNG on the left. Nav links at 15px Segoe UI weight 400, color `#262626`, opacity 0.6 default and 1.0 on hover, `transition: all .3s ease-in`. Active tab gets `border-bottom: 2px solid #0067b8` and weight 600. Padding `0 5%` outer, `0 12px` per-link.

> **Dark theme section:** Create a `.theme-dark` brand-immersive section. Background `#000000`, headline at 46px Segoe UI weight 100 color `#ffffff`, body at 15px weight 400 color `rgba(255,255,255,0.8)`. Outlined CTA — transparent background, `#ffffff` text, `2px solid #ffffff` border, `border-radius: 0`, padding `10px 20px 6px 22px`. Focus outline `1px dashed #fff`. Use this for product hero sections (Surface, Xbox, Microsoft 365).

> **Form input:** Create a Microsoft search/text input. White background, `1px solid #cccccc` border, `border-radius: 0`, padding `7px 10px`, font 15px Segoe UI weight 400 color `#262626`. On focus: `border: 2px solid #0067b8`. On hover: `background: rgba(255,255,255,0.8)`. Pair with a 15px label above (color `#262626`, weight 400) — never inline placeholder-only labels.

> **Outlined secondary button:** Create an `.c-action-trigger` outlined link-button. Transparent background, text `#0067b8`, font 15px Segoe UI weight 600. Border `2px solid transparent` (becomes `1px dashed currentColor` on focus). Padding `6px 10px 8px`. Trailing chevron rendered via MWF-MDL2 icon font (`content: '\E76C'`). On hover, color stays `#0067b8` and a subtle text-decoration-underline appears. NO border-radius.

### Iteration Guide
1. **Start with `border-radius: 0` on every interactive element** — buttons, inputs, cards, alerts, search bars. If you've added 4px rounding anywhere, you've drifted off-brand.
2. **Anchor the type ladder on weight, not size.** A 46px headline at weight 100 reads as Microsoft; the same size at weight 700 reads as a different brand entirely. Light/Semilight are the marketing voice.
3. **Use `#0067b8` (not `#0078d7`, not `#0066ff`).** The Microsoft Blue is exact — don't substitute "close enough" blues; the marketing surface uses one specific value.
4. **Body color is `#262626`, never `#000`.** Reserve pure black for `1px dashed #000` focus rings and alert text on `#fff999`.
5. **Body size is 15px / line-height 20px.** Don't default to 16px — the MWF surface is intentionally one notch denser than the modern web baseline.
6. **Focus rings are dashed, not haloed.** `outline: 1px dashed #000` with `outline-offset: 0` (light theme) or `1px dashed #fff` (dark theme). No `box-shadow: 0 0 0 3px rgba(...)` glow.
7. **Shadows are flat by default.** Only one ambient hover shadow exists: `0 4px 8px 0 rgba(0,0,0,0.2)`. If you find yourself stacking layers, you're inventing — Microsoft surfaces don't do that.
8. **Asymmetric padding is intentional.** CTAs use `10px 20px 6px 22px` (top-bias) to compensate for Segoe UI's optical center. Don't symmetrize to `10px 20px` — it'll read as off-baseline.
9. **The four logo-tile hues are decorative, not semantic.** Red `#f25022`, green `#7fba00`, blue `#00a4ef`, yellow `#ffb900` belong in brand moments — never in error/success/info status messages.
10. **Use `@font-face` with `local('Segoe UI')` first.** Windows users get the system copy; everyone else loads the WOFF2 from `c.s-microsoft.com`. The fallback chain is `'Segoe UI', SegoeUI, Arial, Helvetica, 'Helvetica Neue', sans-serif` — never start with `Inter` or `system-ui`.

---
<!-- migrated from apps/design/src/data/designs/microsoft/DESIGN.md -->