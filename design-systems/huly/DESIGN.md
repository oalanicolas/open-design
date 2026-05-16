# Huly

> Category: Dev Tools
>
> Open-source everything app for project management, chat, docs, and developer workflows.

## Palette

- **primary:** `#ff8964`
- **secondary:** `#5683da`
- **tertiary:** `#ff7950`
- **neutral:** `#303236`
- **surface:** `#090a0c`
- **text:** `#ffffff`
- **text-muted:** `#95979e`
- **border:** `#18191b`
- **error:** `#ff4d89`
- **success:** `#00ca53`
- **orange-light:** `#ffaa81`
- **orange-mid:** `#f58041`
- **orange-deep:** `#cd3100`
- **orange-soft:** `#f8e6dd`
- **blue-deep:** `#3d7eff`
- **blue-mid:** `#478beb`
- **blue-soft:** `#5caaf2`
- **lavender:** `#dcdbff`

# Huly — Design System

> Source: https://huly.io/
> Stack: Next.js · Tailwind CSS v3.4 · Inter (variable) · esbuild custom display mono · SF Mono · Cloudflare CDN
> Default theme: dark · Archetype: marketing-gradient

## 1. Visual Theme & Atmosphere

Huly is a **dark-first marketing surface for an open-source productivity platform** — it positions itself against Linear, Jira, Slack and Notion, and the visual language matches: deep near-black backgrounds (`#090a0c`) carry the entire page, with **coral/orange (`#ff8964`) and ice blue (`#5683da`)** as the only two saturated brand notes. The palette is otherwise built almost exclusively from a 14-step neutral grey ramp, so the orange and blue read as illuminated rather than decorative.

Typography is **Inter (variable, 100–900)** for everything readable, with a custom display mono — `esbuild` — reserved for typographic moments where the brand wants to flex its developer DNA. Code samples use a custom **SF Mono** build at weight 300 with tight `-0.04em` tracking, which is the most distinctive typographic signature on the page: code is treated as a first-class display type, not a utility. Marketing copy itself stays at weight 400-700 in Inter; the developer-tool tone comes from layout density, not from heavy weights.

Surface treatment is intentionally **flat-with-glow**: no layered shadows, no glassmorphism beyond a 1px translucent header blur, no rounded card corners larger than 14-18px. Depth is communicated by **grey-on-grey luminance steps** (`#090a0c` body → `#18191b` cards → `#303236` controls), not by shadow geometry. The single most distinctive choice is the **pill-shaped CTA on a white fill that swaps to coral on hover** — a deliberate inversion: white = invitation, coral = brand commitment.

The marketing-gradient archetype shows up exactly once: a single radial mask (`--hero-mask-size: 300px`) that follows the cursor in the hero, plus a handful of coral-to-cream linear gradients on illustrations. Otherwise the page is unapologetically flat and dark — a community-polished open-source aesthetic, not a Stripe-style premium gradient surface.

**Key Characteristics:**
- Dark-first surface (`#090a0c` body) with white-on-dark text as the default contract
- Two-tone brand: **coral `#ff8964` + ice blue `#5683da`** — every other accent is borrowed from the code-syntax palette
- Variable Inter (100–900) for body + display; **esbuild mono as a display flex font**, SF Mono for code
- White pill CTAs (`9999px` radius) that hover-swap to brand coral
- 14-18px card radii — never pills outside CTAs, never sharp corners
- Flat depth: borders + luminance steps replace shadows
- Code rendered at weight 300 with `-0.04em` tracking — code is typography, not chrome
- Cursor-tracked radial hero mask is the only "marketing flourish"
- 1px header backdrop-blur — minimal frost, not glassmorphism
- Numeric grey scale (grey-1 through grey-98) by perceptual luminance, not Tailwind's slate/zinc defaults

## 2. Color Palette & Roles

### Primary
- **Huly Coral** (`#ff8964`): `.bg-orange` / `.text-orange` / `.border-orange` — brand identity color, hover-state for primary CTAs, link hover, focus-ring brand variant
- **Coral Mid** (`#ff7950`): linear-gradient stop — used as the deepening end of orange gradients on illustrations and dividers
- **Coral Deep** (`#cd3100`): rare illustration accent — never used on UI surfaces

### Secondary
- **Huly Blue** (`#5683da`): `.bg-blue` / `.text-blue` / `.border-blue` — used for status badges (e.g. the "Sign Up" pill), informational accents, secondary anchors
- **Blue Deep** (`#3d7eff`): illustration-only saturated blue
- **Blue Mid** (`#478beb`): illustration cyan
- **Blue Soft** (`#5caaf2`): illustration light blue

### Brand & Dark
- **Body Grey-1** (`#090a0c`): `.bg-grey-1` — the dominant page surface, also the `<meta theme-color>` value
- **Surface Grey-2** (`#0c0c0d`): `.bg-grey-2` — barely-perceptible alt surface for sectional bands
- **Surface Grey-5** (`#0b0c0e`): `.bg-grey-5` — alt surface
- **Card Grey-10** (`#18191b`): `.bg-grey-10` — elevated card surface, hover background for nav items
- **Tooltip** (`#1d1e20`): tooltip surface, derived from `rgba(29,30,32,.98)` (alpha dropped to satisfy spec — the live surface carries 98% opacity)

### Accent Colors (illustration & code)
- **Mint** (`#47d18c`): `--shiki-token-link` — string-expression and link tokens in code blocks; doubles as illustration mint
- **Violet** (`#bf6afb`): `--shiki-token-constant` — constants in code, occasional illustration accent
- **Amber** (`#ff990a`): `--shiki-token-parameter` — parameters in code, illustration glow
- **Pink** (`#ff4d89`): `--shiki-token-keyword` / `--shiki-token-operator` — code keywords, used as the de-facto error/warning hue
- **Cyan** (`#4da6ff`): `--shiki-token-function` — code function names, illustration cyan
- **Cream** (`#fffacd`): rare illustration cream — pin/highlight imagery
- **Lavender** (`#dcdbff`): pastel illustration accent for "Knowledge at Your Fingertips" decorative pins
- **Peach Soft** (`#f8e6dd`): illustration tint for warmth on cream backgrounds

### Interactive
- **Link default**: `#ffffff` (white-on-dark surfaces), with hover swapping to `#ff8964` (Huly coral) — `.summary.link.states.hover.color` confirms this
- **Code-link in copy**: `#4da6ff` (`--shiki-token-function` — used when links carry a code-monospace variant)
- **Focus ring**: implied `rgba(255,137,100,.5)` from `.border-orange/50` — coral at 50% opacity (alpha dropped to `#ff8964` in YAML; live ring uses 50% alpha)

### Neutral Scale (greys, perceptual ramp)
- **Grey-1** `#090a0c` — body
- **Grey-2** `#0c0c0d` — alt body
- **Grey-5** `#0b0c0e` — alt section
- **Grey-10** `#18191b` — card / hover surface
- **Grey-20** `#303236` — controls, hairlines, secondary borders
- **Grey-30** `#4a4b50` — disabled / quaternary text
- **Grey-40** `#61656b` — caption / tertiary text
- **Grey-50** `#797d86` — secondary text
- **Grey-60** `#95979e` — muted body
- **Grey-70** `#b0b2b7` — soft body
- **Grey-80** `#c9cbcf` — tooltip / dialog text
- **Grey-85** `#d7d8db` — emphasis text
- **Grey-90** `#e5e5e7` — strong body text
- **Grey-94** `#efeff0` — light-mode surface (rare, used for light card overlays)
- **Grey-98** `#fafafa` — light-mode surface

### Surface & Borders
- **Hairline** (`#18191b`): `.border-grey-10` — softest divider, almost invisible on body
- **Border** (`#303236`): `.border-grey-20` — primary control border
- **Border emphasis** (`#4a4b50`): inferred from `rgb(74 75 80)` ramp — secondary control accent

### Shadow Colors
The system is intentionally **flat**: detected shadows are `0 0 #0000` ring placeholders + a few `rgba(0,0,0,.4)` and `rgba(0,0,0,.5)` overlay tints used on hero illustrations only. No multi-layer shadows are emitted on cards, buttons, or popovers. See `## 6. Depth & Elevation`.

### Color Philosophy
Huly is a **dark, monochromatic, code-first surface punctuated by exactly two brand colors**. The grey ramp is numeric (`grey-1`, `grey-10`, `grey-20`, `grey-94`) rather than named (slate, zinc) — a deliberate developer-tool convention that signals "you're in a build environment". The coral (`#ff8964`) only appears in the logo, link hovers, and as the hover state of the primary CTA, so when you see it you've crossed an interaction boundary. The blue (`#5683da`) is a quieter informational tone, reserved for badges and sign-up affordances. The vivid syntax-highlighting palette (mint/violet/amber/pink/cyan) is borrowed back into illustrations — Huly leans into the fact that its product looks at code, so the marketing surface uses code-token colors as decoration. This is rare and intentional: most marketing sites strip syntax colors; Huly amplifies them.

## 3. Typography Rules

### Font Family
- **Sans (primary):** `var(--font-inter)` → Inter variable font (weights 100–900, single variable file). Resolved via Next.js font loader as `__Inter_f367f3`. Fallback stack: `ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji"`.
- **Display title (limited use):** `var(--font-esbuild)` → custom `__esbuild_b38aaf` mono-style display face. Three discrete weights (400, 500, 600). Used via `.font-title` utility for niche typographic moments — **not** the default heading font.
- **Monospace (code):** `var(--font-mono)` → custom `__sf_0aa2f2` (SF-Mono-derived) at weight 400. Used in `.font-mono`, `.prose code`, `.prose pre`.
- **OpenType features:** No explicit `font-feature-settings` are emitted on the marketing surface (`font-feature-settings:normal` on `html`). The variable Inter is the only typographic flex point. Tabular-nums and stylistic sets are **not** active on this page.

### Hierarchy

| Role               | Font            | Size  | Weight | Line Height | Letter Spacing | Features | Notes |
|--------------------|-----------------|-------|--------|-------------|----------------|----------|-------|
| display-hero       | Inter Variable  | 84px  | 700    | 1.111       | -0.02em        | —        | Hero "Everything App for your teams" headline |
| display-large      | Inter Variable  | 64px  | 700    | 1.111       | -0.02em        | —        | Section heroes ("Join the Movement") |
| section-heading    | Inter Variable  | 40px  | 600    | 1.2         | -0.01em        | —        | Section H2 ("Unmatched productivity") |
| subheading-large   | Inter Variable  | 28px  | 600    | 1.25        | 0em            | —        | Subsection title |
| subheading         | Inter Variable  | 20px  | 600    | 1.375       | 0em            | —        | Card titles ("Customize workspace") |
| body-large         | Inter Variable  | 18px  | 400    | 1.5         | 0em            | —        | Marketing lede / hero subhead |
| body               | Inter Variable  | 16px  | 400    | 1.5         | 0em            | —        | Default body |
| body-small         | Inter Variable  | 14px  | 400    | 1.43        | 0em            | —        | Nav links, footnotes, secondary copy |
| button             | Inter Variable  | 12px  | 700    | 1           | -0.015em       | uppercase | Hero CTA "See in Action" — uppercase, bold, slight tightening |
| button-small       | Inter Variable  | 11px  | 600    | 1           | 0em            | —        | Compact pill labels |
| link               | Inter Variable  | 14px  | 500    | 1.5         | 0em            | —        | Inline / nav anchors |
| caption            | Inter Variable  | 13px  | 400    | 1.43        | 0em            | —        | Tooltip body, microcopy |
| caption-small      | Inter Variable  | 11px  | 400    | 1.25        | 0em            | —        | Mobile fine print |
| micro              | Inter Variable  | 10px  | 500    | 1.2         | 0.02em         | —        | Mobile-only tiny labels (.sm:text-10) |
| display-title      | esbuild Mono    | 52px  | 600    | 1.1         | -0.02em        | mono ss01-feel | `.font-title` — niche developer-tool flourish |
| code-body          | SF Mono         | 13px  | 300    | 1.375       | -0.04em        | —        | `.prose code` — distinctive light-weight tracking-tight code |
| caption-tabular    | Inter Variable  | 12px  | 500    | 1.25        | 0em            | —        | Numeric labels (badges, version pills) |

### Principles
- **Inter Variable does almost everything.** From 10px micro labels to 84px hero headings, the same font scales — the typographic identity is "one excellent variable family with clear weight steps", not a multi-family system.
- **Headings sit at weight 600-700.** Huly does NOT use Inter weight 800-900 for display — even the hero is 700. The 100-200 weights are loaded but never used on the marketing surface.
- **Code is rendered at weight 300 with `-0.04em` tracking.** This is the most distinctive typographic decision: code looks airy and architectural, not chunky. Maintain this exact pairing — never set code at weight 400-500 with default tracking.
- **Esbuild mono is a flex font, not the default heading font.** Use `.font-title` only for sections that intentionally evoke developer tooling — most headings stay on Inter.
- **Tracking tightens with size.** Body is `0em`, headings are `-0.01em` to `-0.02em`, the hero CTA is `-0.015em` AND uppercase. Positive tracking is reserved for the 10px micro tier (`0.02em`) for legibility.
- **Line-height 1.5 is the body default.** Headings drop to 1.1-1.25; code uses 1.375. Never set marketing body below 1.43.

## 4. Components

### Buttons

**Primary CTA — White Pill** (`button-primary`)
- Background: `#ffffff`
- Text: `#0b0d10`
- Border: `#ffffff` (solid, no separate stroke)
- Padding: `0px 64px` (h-10 px-16)
- Radius: `9999px` (full pill)
- Font: 12px Inter weight 700, uppercase, `letter-spacing: -0.015em`
- Hover: background swaps to `#ff8964` (Huly coral), text stays `#ffffff`
- Use: Hero CTA "See in Action", primary join/download buttons

**Primary Hover — Coral Pill** (`button-primary-hover`)
- Background: `#ff8964`
- Text: `#ffffff`
- Border: `#ff8964`
- Padding: `0px 64px`
- Radius: `9999px`
- Font: 12px Inter weight 700, uppercase
- Use: Hover state ONLY of the white pill above — emitted as a discrete atom because the hover swap is a brand signature (white → coral is the brand commitment moment)

**Secondary — Outline Pill** (`button-secondary`)
- Background: `transparent`
- Text: `#ffffff`
- Border: `1px solid #303236` (grey-20)
- Padding: `0px 24px`
- Radius: `9999px`
- Font: 12px Inter weight 600
- Hover: background `#18191b` (grey-10), text stays white
- Use: Top-nav "Star Us" / "Sign In" companions to the primary CTA

**Ghost — Nav Link** (`button-ghost`)
- Background: `transparent`
- Text: `#ffffff`
- Border: `transparent`
- Padding: `8px 8px`
- Radius: `14px` (rounded-[14px], NOT pill)
- Font: 14px Inter weight 500
- Hover: background `#18191b` (grey-10) — tonal lift, no color change
- Use: Top-nav links (Pricing, Resources, Community, Download)

### Cards & Containers

**Card — Grey-10 Tile** (`card`)
- Background: `#18191b`
- Border: `1px solid #303236`
- Radius: `14px` (rounded-[14px], occasionally `18px`)
- Shadow: `0 1px 2px 0 rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.05)` — minimal lift only
- Padding: `24px`
- Use: Feature cards in "Sync with GitHub" grid, "MetaBrain" feature tiles

### Inputs & Forms

**Text Input** (`input-text`)
- Background: `transparent`
- Text: `#ffffff`
- Border: `1px solid #303236` (grey-20)
- Radius: `12px`
- Padding: `12px 16px`
- Focus border: `#ff8964` (coral)
- Placeholder: `#9ca3af` (resolved from `.summary.input.color.most_common`)
- Use: This page is marketing-only — no live forms are present. Tokens above are extrapolated from related tooltip + control primitives. If shipping a form, follow these primitives rather than inventing new ones.

### Badges / Tags / Pills

**Badge — Blue Default** (`badge-default`)
- Background: `#5683da`
- Text: `#ffffff`
- Border: `transparent`
- Radius: `9999px` (full pill)
- Padding: `0px 10px` (pl-2 pr-2.5)
- Font: 11px Inter weight 500
- Use: "Sign Up" pill, status indicators

**Badge — Coral Brand** (`badge-orange`)
- Background: `#ff8964`
- Text: `#ffffff`
- Border: `transparent`
- Radius: `9999px`
- Padding: `0px 10px`
- Font: 11px Inter weight 500
- Use: Brand-prominent badges (rare — reserved for promotional moments)

### Navigation

**Top Header** (`nav-header`)
- Background: `rgba(11,13,16,0.8)` (translucent grey-black)
- Text: `#ffffff`
- Bottom border: `#18191b`
- Backdrop filter: `blur(1px)` — minimal frost (NOT glassmorphism)
- Height: `64px`
- Use: Sticky top bar with logo + nav + CTAs

**Tooltip** (`tooltip`)
- Background: `#1d1e20` (live surface uses 98% opacity overlay)
- Text: `#c9cbcf` (grey-80)
- Radius: `12px`
- Padding: `18px 16px`
- Font: 13px Inter weight 400

### Decorative Elements
- **Hero radial mask:** A 300px radial gradient (`radial-gradient(var(--hero-mask-size) at var(--hero-mask-x) var(--hero-mask-y), #000 20%, transparent)`) follows the cursor in the hero. On screens ≤1280px, the mask shrinks to 200px. This is the single "marketing-gradient" flourish.
- **Coral linear gradients:** Used on illustrations only — `linear-gradient(91.96deg, rgba(255,177,153,0) 6.11%, rgba(255,177,153,.2) 53.57%, #ff7950 93.6%)` and `linear-gradient(103.7deg, hsla(15,25%,65%,.1) 38.66%, rgba(233,132,99,.1) 68.55%, #e98463 85.01%, #fff 92.12%)`.
- **Grey divider sweep:** `linear-gradient(270deg, hsla(0,0%,45%,0) 9.82%, #d9d9d9 30.43%, #d9d9d9 78.87%, hsla(0,0%,85%,0) 99.54%)` — fade-edge horizontal rule.
- **No dashed borders, no decorative SVG strokes** — the only non-component motif is the radial cursor mask.

## 5. Layout Principles

### Spacing System
Base unit: **4px** (Tailwind default). Detected scale:
- `4px` (1) — micro padding
- `8px` (2) — primary inter-component gap
- `12px` (3) — card internal padding-tight
- `16px` (4) — base unit / 1rem
- `24px` (6) — card padding, section gap
- `32px` (8) — section internal padding
- `48px` (12) — section vertical rhythm
- `66-108px` — large hero spacers (detected: 66px, 76px, 108px, 181px)
- `96px` (24) — hero/section breathing room

### Grid & Container
- **Hero:** Centered single-column with cursor-tracked radial mask; max width ~1280-1440px implied by the breakpoint at 1279px (mask shrinks to 200px below).
- **Feature grids:** 3-column desktop (e.g. "Customize workspace", "Audio and video calls", "Invite guests") collapsing through 2-up at tablet to single-column at mobile.
- **GitHub-sync 6-pack:** 3×2 grid of icon-card features.
- **Sticky top nav:** full-width with translucent dark background and 1px backdrop-blur.
- **Footer:** dense single-row brand line with social-icon strip below.

### Whitespace Philosophy
Huly uses **generous vertical breathing room between sections** (48-108px) and **tight in-card padding** (24px). The contrast — wide between, tight within — gives sections a sense of architectural blocks rather than a flowing magazine layout. The hero in particular is given several hundred px of vertical air before the first feature row, which lets the cursor-tracked radial spotlight feel like the only thing in the viewport.

### Border Radius Scale
- `0px` — bare/edge surfaces (hairline rules, full-bleed images)
- `4px` (`xs`) — base small radius
- `5px` (`sm`) — `kbd` element only (`.prose kbd { border-radius: .3125rem }`)
- `6px` (`md`) — minor controls
- `12px` (`lg`) — tooltip surface
- `14px` (`xl`) — **dominant card / nav-item radius** (`rounded-[14px]` is the most-used custom utility)
- `9999px` (`full`) — **all CTAs and badges**

There are NO 8px / 10px / 16px standard radii — the system jumps from 6 → 12 → 14 → pill. Respect this gap; do not invent missing intermediate radii.

## 6. Depth & Elevation

| Level     | Treatment                                                                                       | Use                                                  |
|-----------|--------------------------------------------------------------------------------------------------|------------------------------------------------------|
| Flat      | No shadow. Pure surface.                                                                         | Default surface (body, sections, hero)               |
| Border    | 1px solid `#18191b` or `#303236` hairline.                                                       | Card edges, divider rules                            |
| Subtle    | `0 1px 2px 0 rgba(0,0,0,0.4)` + 1px hairline ring.                                               | Cards, feature tiles                                 |
| Elevated  | `rgba(0,0,0,0.5)` overlay tint on hero illustrations.                                            | Image overlays, modal scrims                         |
| Tooltip   | `#1d1e20` solid surface (98% opacity) above body, no shadow.                                     | Tooltip / popover                                    |
| Ring      | `rgba(255,137,100,0.5)` 1px outline (coral, 50% alpha) — focus-visible via `.border-orange/50`.  | Focused inputs, brand-prominent focus targets        |

### Shadow Philosophy
Huly is **intentionally low-elevation** — almost everything sits flat on the body, and depth is communicated by **luminance steps** (`#090a0c` → `#18191b` → `#303236`) and **hairline borders** rather than blur-and-spread. The detected shadow declarations are dominated by Tailwind's `0 0 #0000` ring placeholders, which means shadows are **declared but rarely activated**. The only meaningful elevation choices are: (1) the subtle 1px-ring + 1px-shadow combination on cards, and (2) `rgba(0,0,0,0.4)` overlay tints on hero illustrations to push them visually behind the headline. There is **no multi-layer shadow system**, no Stripe-style blue-tinted shadows, no Material elevations.

## 7. Do's and Don'ts

**Do's:**
- ✅ Default to `#090a0c` body surface. The site is dark-first; light-mode surfaces (`#fafafa`, `#efeff0`) are present in the palette but reserved for embedded light cards.
- ✅ Use `#ff8964` Huly coral as the **brand accent and primary CTA hover**, never as the resting button background. Coral appears when the user reaches for the button — that's the brand promise.
- ✅ Render code at **`var(--font-mono)` weight 300 with `letter-spacing: -0.04em`**. This light-and-tight code treatment is Huly's strongest typographic signature.
- ✅ Use the `grey-1` through `grey-98` numeric ramp directly. Don't translate to Tailwind's slate/zinc — Huly's perceptual ramp differs and the numeric naming is part of the developer-tool tone.
- ✅ Pair `#ffffff` text with `#5683da` blue badges for status pills — the blue-on-dark + white text is Huly's secondary affordance pattern.
- ✅ Apply `rounded-[14px]` for cards and `rounded-full` (`9999px`) for CTAs and badges. The 14px-or-pill duality covers ~90% of containers.
- ✅ Use Inter Variable across all sizes 10-84px. One family, many weights, never a second sans.

**Don'ts:**
- ❌ Don't use `#ff8964` as the resting CTA background. Huly's primary CTA is **white-on-dark** with a coral-on-hover swap. Reversing this destroys the brand reveal.
- ❌ Don't use Inter weight 800-900 for headings — Huly caps headings at 700. Going heavier reads as Stripe-/Vercel-clone, not Huly.
- ❌ Don't use Tailwind's `slate` / `zinc` / `gray` palettes. Huly's `grey-1`/`grey-10`/`grey-20` ramp is perceptually different (cooler shadows, warmer mids); coercing to Tailwind defaults shifts the dark surface visibly green.
- ❌ Don't add layered/colored box-shadows on cards. The system is intentionally flat — depth is luminance + hairline, not blur.
- ❌ Don't add backdrop-blur beyond 1px. Huly's only frost is the 1px header — anything heavier reads as Apple/Stripe glass and breaks the dev-tool aesthetic.
- ❌ Don't use 8px/10px/16px card radii. The system skips those — go from 6px to 12px to 14px to pill.
- ❌ Don't introduce a third saturated brand color. Huly is two-tone (coral + blue) plus the borrowed code-syntax accents (mint/violet/amber/pink/cyan); inserting a fourth saturated hue dilutes the brand.
- ❌ Don't render code at weight 400 with default tracking. Huly's code is weight 300 with `-0.04em` — the looseness is the look.
- ❌ Don't apply uppercase/letter-spacing to non-CTA text. Uppercase is reserved for the primary pill button; using it on headings or labels reads as Y-Combinator-startup, not Huly.

## 8. Responsive Behavior

### Breakpoints

| Name         | Width      | Key Changes                                                              |
|--------------|------------|--------------------------------------------------------------------------|
| sm           | ≤413px     | Mobile small — micro typography (`.sm:text-10`), single-column           |
| sm-mid       | ≤639px     | Mobile — collapsing nav, single-column feature grids                     |
| md           | ≤767px     | Tablet portrait — 2-column grids, condensed nav, badge sizes shrink (`md:text-11`, `md:h-[19px]`) |
| md-lg        | ≤1023px    | Tablet landscape / small laptop — feature grids 2-3 col                  |
| lg           | ≤1279px    | Desktop — `--hero-mask-size` shrinks from 300px to 200px                 |
| xl           | ≤1439px    | Wide desktop — full layout                                               |
| 2xl          | >1440px    | Maximum surface — full hero, 3-column grids                              |

### Touch Targets
- Buttons: `h-10` (40px) primary CTAs, `h-6` (24px) badge pills — primary CTAs meet 44px target with the bottom margin; badges are non-interactive labels so the smaller height is acceptable.
- Nav links: `p-2` padding (8px) on `rounded-[14px]` ghost surface yields ~36-40px hit-targets; on touch, the implied breakpoint adds extra leading.

### Collapsing Strategy
- **Typography downscale:** the 84px hero shrinks toward ~52-64px on mobile (Tailwind `text-` utilities not explicitly captured but implied by the `.sm:text-10` / `.md:text-11` precedent).
- **Grids:** 3-col → 2-col → 1-col through `md`/`lg` breakpoints.
- **Nav:** Top nav with full menu → hamburger or condensed icon strip on `md` and below (resources/community drop-downs collapse).
- **Hero mask:** scales from 300px → 200px at 1280px, indicating the cursor spotlight is intentionally smaller on smaller surfaces.
- **Badge typography:** `.md:text-11` and `.sm:text-10` — pills shrink one tier per breakpoint.

### Image Behavior
- Hero illustration is delivered at `w=3840` (4K) and downscaled by Next.js `image` component (`q=75`).
- Mobile-specific illustrations (`*-mobile.jpg`) are loaded at `w=640` or `w=1920`.
- Product screenshots (`tasks-notes`, `plan-work`, `notes-mobile`) ship in desktop + mobile variants — the system provides discrete crops rather than aspect-ratio swaps.

## 9. Agent Prompt Guide

### Quick Color Reference
- Primary CTA background: White (`#ffffff`)
- Primary CTA text: Near-Black (`#0b0d10`)
- Primary CTA hover background: **Huly Coral** (`#ff8964`)
- Brand accent / link hover: **Huly Coral** (`#ff8964`)
- Secondary accent / status badge: **Huly Blue** (`#5683da`)
- Body surface: Grey-1 (`#090a0c`)
- Card surface: Grey-10 (`#18191b`)
- Border / hairline: Grey-10 (`#18191b`) or Grey-20 (`#303236`)
- Default text: White (`#ffffff`)
- Muted text: Grey-60 (`#95979e`)
- Tooltip surface: Tooltip (`#1d1e20`)
- Code green: Mint (`#47d18c`)
- Code blue: Cyan (`#4da6ff`)
- Code pink: Pink (`#ff4d89`)

### Example Component Prompts

> **Hero section.** Build a centered hero on `#090a0c` background. Headline at 84px Inter weight 700, line-height 1.111, letter-spacing -0.02em, color `#ffffff`. Subhead at 18px Inter weight 400, line-height 1.5, color `#95979e`. Primary CTA: white pill (`#ffffff` background, `#0b0d10` text, 9999px radius, padding 0px 64px, text 12px Inter weight 700, uppercase, letter-spacing -0.015em). On hover, swap CTA background to `#ff8964` (Huly coral), keep text white. Add a 300px radial cursor-tracked spotlight: `radial-gradient(300px at var(--mx) var(--my), rgba(0,0,0,0.5) 20%, transparent)` over the hero illustration.

> **Feature card.** Build a card on `#18191b` background with `1px solid #303236` border, `14px` border-radius, padding 24px. Card title at 20px Inter weight 600, color `#ffffff`. Card body at 14px Inter weight 400, line-height 1.43, color `#95979e`. Add a 48-64px monochrome icon at the top — no shadow on the card, only the hairline border. On hover, lift background to `#1d1e20`.

> **Status badge.** Build a pill badge: `#5683da` background, `#ffffff` text at 11px Inter weight 500, 9999px border-radius, padding `0px 10px`, height 24px. Variant: `#ff8964` (coral) for brand-prominent badges. No border, no shadow.

> **Top navigation header.** Build a sticky top nav with `rgba(11,13,16,0.8)` background and `backdrop-filter: blur(1px)`. 64px tall. Nav links at 14px Inter weight 500, color `#ffffff`, with `8px` padding and `14px` border-radius — on hover, background lifts to `#18191b`. Right-side CTAs: secondary outline pill (`transparent` bg, `1px solid #303236` border, white text) followed by primary white pill ("Sign Up").

> **Dark code block.** Render code on `#0b0c0f` background using `var(--font-mono)` weight 300 at 13px, line-height 1.375, letter-spacing -0.04em, color `#f9fafa`. Syntax tokens: comments `#777a88`, keywords `#ff4d89`, strings `#00ca53`, functions `#4da6ff`, parameters `#ff990a`, constants `#bf6afb`. Border `1px solid #18191b`, radius `12px`, padding `18px 16px`. No copy button; no language tab.

> **Dark/brand section divider.** Use a `linear-gradient(91.96deg, rgba(255,177,153,0) 6.11%, rgba(255,177,153,.2) 53.57%, #ff7950 93.6%)` as a horizontal accent strip 1-2px tall — Huly's coral fade is the canonical section transition, not a solid hairline.

### Iteration Guide
1. **Always set `body { background-color: #090a0c; color: #ffffff; }`.** This is the canonical Huly surface — light-mode is not the default.
2. **Coral (`#ff8964`) appears on hover, not at rest.** Resting CTAs are white pills; coral is the commitment moment. Reversing this destroys the brand reveal.
3. **Inter weight 700 is the maximum heading weight.** Using 800-900 makes the page read as Stripe/Vercel-clone, not Huly. Drop weight before increasing size.
4. **Card radius is `14px`, CTA radius is `9999px`. There is no in-between.** Don't use 8px or 10px — the system has a deliberate gap.
5. **Code stays at weight 300 with letter-spacing -0.04em.** Light-and-tight is Huly's typographic signature; heavier code looks borrowed.
6. **Greys are numeric, not named.** Use `grey-1`, `grey-10`, `grey-20` — not `slate-900` or `zinc-800`. The perceptual ramp is custom and the naming itself is part of the dev-tool tone.
7. **Shadows are minimal — luminance + hairline replaces them.** Default to `0 1px 2px rgba(0,0,0,0.4) + 0 0 0 1px rgba(255,255,255,0.05)` for cards; never stack three or more shadow layers.
8. **Use the syntax-color palette (mint, violet, amber, pink, cyan) for illustrations and small accents.** They're the borrowed brand voice — Huly's marketing surface treats code colors as decorative ammunition.

---
<!-- migrated from apps/design/src/data/designs/huly/DESIGN.md -->