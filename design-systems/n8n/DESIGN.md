# n8n

> Category: Automation
>
> Workflow automation platform for technical teams, AI agents, and integrations.

## Palette

- **primary:** `#ee4f27`
- **secondary:** `#077ac7`
- **tertiary:** `#6b21ef`
- **neutral:** `#1b1728`
- **surface:** `#0e0918`
- **text:** `#d1cece`
- **text-muted:** `#9ca3af`
- **border:** `#1f192a`
- **error:** `#d91616`
- **success:** `#35a670`
- **brand-orange-bright:** `#fd8925`
- **brand-red-hot:** `#ff0c00`
- **brand-amber:** `#ff9b26`
- **brand-purple-bright:** `#a06ff6`
- **navy-deep:** `#0e0918`
- **navy-card:** `#1b1728`
- **navy-elevated:** `#1f192a`
- **navy-hover:** `#272333`

## 1. Visual Theme & Atmosphere

n8n is a workflow-automation tool built for technical teams, and its homepage commits hard to the **marketing-gradient archetype**: deep navy-violet surfaces, signature **fire-orange** brand glow, and a secondary blue-to-purple flourish that maps to the "developer + automation" duality. The site defaults to dark — `body` paints onto `#0e0918`, a near-black charged with violet — and the warm `#ee4f27` n8n red-orange becomes the single anchoring point of trust across CTAs, focus rings, hover shadows and brand cards.

Typography commits to the proprietary **Geomanist** family in five weights (light 300 → bold 700) plus a sister **geomanist-book** face that quietly replaces synthetic bold for `<strong>` and emphasized text. Light weights (300) carry hero and section headings — a counter-intuitive choice that signals quiet confidence next to the saturated palette — while regular (400) handles body, navigation, and buttons. Tracking goes tight (`-0.02em`) only on titles, never on body, preserving readability on the dark surface.

Surface treatment is **layered translucency over a single base**: `#0e0918` page → `#1b1728` cards → `#1f192a` elevated overlays (nav, badges) → translucent white borders (`hsla(0,0%,100%,0.1)`) drawn as inset 1px shadows rather than `border` declarations. This produces a holographic depth effect — every card feels like a pane of smoked glass set against the violet void.

The single most distinctive visual choice is the **`box-shadow: 0 7px 80px -12px #ee4f27` brand glow** that fires on primary CTA hover. It's not a drop-shadow, it's a halo — the brand color literally radiates out from below the button at 80px blur, creating a "powering up" effect that's pure n8n.

**Key Characteristics:**
- Dark by default — `#0e0918` violet-black surface, never light
- Geomanist proprietary type with light-300 hero / regular-400 body weight inversion
- `geomanist-book` face replaces synthetic bold on `<strong>`
- Signature `#ee4f27` brand glow on primary-CTA hover (80px blur halo)
- Two-stop linear gradients: orange→red (primary) and blue→purple (secondary)
- Pill buttons (`9999px` radius) — never rounded-rect
- 24px (1.5rem) card radius — generous corner radius on dark glass
- Inset 1px translucent-white hairlines instead of solid borders
- Backdrop-blur 24px on the sticky navbar — glass over content
- Focus ring is the brand orange `rgb(238 79 39)` — accessibility doubles as brand expression

## 2. Color Palette & Roles

### Primary
- **n8n Fire Red-Orange** (`#ee4f27`): `--tw-ring-color` on `.focusable:focus`, `.btn-chip-orange` hover gradient terminus, and the brand glow shadow accent. This is **the** n8n color — it is sparingly used (focus + hover halo + brand cards) precisely because it is meant to anchor, not dominate.
- **Bright Orange** (`#fd8925`): `--bg-from` on `.btn-primary` — start of the primary CTA gradient.
- **Hot Red** (`#ff0c00`): `--bg-to` on `.btn-primary` — end of the primary CTA gradient. Saturation pushed near-maximum.

### Brand & Dark
- **Surface Navy-Black** (`#0e0918`): page background, scrollbar track, and the lowest layer in the depth stack.
- **Card Navy** (`#1b1728`): the most-common card and nav background — `rgb(27 23 40)` declared 13× in nav alone.
- **Elevated Navy** (`#1f192a`): `--n8n-overlay-background-color`, badge surfaces, sticky nav backdrop.
- **Hover Navy** (`#272333`): `rgb(39 35 51)` — card and segment-tab hover lift.
- **Inactive Brown** (`#1c1726` / `#191422`): `.card--brown-gradient.inactive` from/to — desaturated state.
- **Warm Rust** (`#432d33`): `.card--brown-gradient` `--bg-from` — warm amber undertone for active brand cards.

### Accent Colors
- **Amber Warm** (`#ff9b26`): `.btn-chip-orange` linear-gradient start (`29.28%`); also active badge text `rgb(255 155 38)`.
- **Sky Blue** (`#077ac7`): `--bg-from` on `.btn-secondary`; secondary CTA shadow `0 7px 0 -12px #077ac7`.
- **Royal Purple** (`#6b21ef`): `--bg-to` on `.btn-secondary`; secondary CTA gradient terminus.
- **Lilac Glow** (`#a06ff6`): `.nav-internal-link.active --gradient-start` — active nav internal-link sheen.
- **Rainbow Display Title** (`linear-gradient(89.98deg,#ffb552 29.9%,#ff5873 71.24%,#b83dff 96.05%)`): `.title--white-rainbow strong` — rare display effect for celebratory titles.

### Interactive
- **Focus Ring**: `rgb(238 79 39)` = `#ee4f27` — outline-offset 2px, ring-width 1px (Tailwind ring-1). Brand-as-accessibility.
- **Hover Glow** (primary): `0 7px 80px -12px #ee4f27` — 80px halo radius, brand color, projected outward.
- **Hover Glow** (secondary): `0 7px 0 -12px #077ac7` — sharp 0px blur blue dropper.
- **Hover Surface**: `#272333` for cards, `#ffffff0d` (white at 5% alpha) for tabs, `hsla(0,0%,100%,0.07)` for nav internal-links.
- **Active Indicator** (segment-tab): `#251e32` → `#17121f` linear gradient with `hsla(0,0%,100%,0.1)` border.

### Neutral Scale (Text Hierarchy)
- **White** (`#ffffff`): emphatic text in hero, links, badge text on dark fills, and `geomanist-book` `<strong>`.
- **Body Cream** (`#d1cece`): `body{color:rgb(209 206 206)}` — default body copy. Warm light-gray, not pure white — lifts the saturation gap on the dark surface.
- **Muted Cool Gray** (`#9ca3af`): default input color (Tailwind gray-400) — placeholder and muted UI affordances.
- **Hard Gray** (`#464646`): `divide-shades-hard-gray` border, scrollbar fallback bg.
- **Scrollbar Thumb** (`#7a7a7a`): `--scrollbar-thumb-color`, `--scrollbar-thumb-inactive`.

### Surface & Borders
- **Overlay Border** (`#1f192a`): `--n8n-overlay-border` 1px solid — the canonical hairline.
- **Inset Hairline** (`hsla(0,0%,100%,0.1)`): drawn as `inset 0 0 0 1px` shadow, not `border` — preserves the antialiased dark edge.
- **Cool Border-Bottom** (`#1c1726`): nav and footer bottom dividers.

### Shadow Colors
- **Inky Drop** (`rgba(0,0,0,0.05)` and `rgba(8,8,8,0.2)`): `0 1px 2px #08080833, 0 4px 4px #08080814` — quiet ambient shadow on buttons.
- **Brand Halo** (`#ee4f27` at 80px blur, -12px spread): the signature primary-button hover.
- **Blue Halo** (`#077ac7` at 0 blur, -12px spread): secondary-button base shadow.
- **Inset White Highlight** (`#ffffff1f` and `#ffffff33`): top-edge "wet glass" highlight inside buttons.

### Color Philosophy
n8n's palette is **two complementary gradients on a single dark canvas**. Orange-red carries the warm action axis (CTAs, focus, brand glow); blue-to-purple carries the cool secondary axis (developer-facing CTAs, code accents, active nav). The `#0e0918` violet-black surface is what makes both axes pop — neither would survive on white. The brand color `#ee4f27` is used sparingly, almost exclusively in moments of state-change (focus, hover, active card) — its rarity is what gives it gravity.

## 3. Typography Rules

### Font Family
- **Primary:** Geomanist — proprietary self-hosted (`/_nuxt/geomanist-*.woff2`). 5 weights × normal/italic = 10 faces total: light 300, regular 400, medium 500, bold 700, with italic for each.
- **Sister Family:** geomanist-book (weight 400) — replaces synthetic bold on `<strong>` elements. Two faces (normal + italic).
- **Monospace:** `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New` — system stack, no custom code font hosted.
- **Fallback Stack:** `ui-sans-serif, system-ui, sans-serif, Apple Color Emoji, Segoe UI Emoji, Segoe UI Symbol, Noto Color Emoji`.
- **No OpenType features detected** in declarations — n8n uses raw geomanist without `font-feature-settings` overrides.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Features | Notes |
|------|------|------|--------|-------------|----------------|----------|-------|
| display-hero | geomanist | 72px | 300 | 100% | -0.02em | none | Hero "AI agents and workflows" — light weight, tight tracking |
| display-large | geomanist | 54px | 300 | 100% | -0.02em | none | `.preset-footer-ctabox h2 @ ≥1024px` — CTA section heading |
| section-heading | geomanist | 48px | 300 | 1.1 | -0.02em | none | `h3` global declaration — section divider |
| subheading-large | geomanist | 38px | 300 | 1.2 | -0.02em | none | `h4` global — subsection heading |
| subheading | geomanist | 32px | 300 | 1.25 | -0.02em | none | `h5` global / mobile h2 — small heading |
| body-large | geomanist | 20px | 300 | 1.25 | 0em | none | `.preset-feedback-title` — emphasized body |
| body | geomanist | 16px | 400 | 1.5 | 0em | none | Default body, nav links, buttons |
| body-small | geomanist | 15px | 400 | 1.5 | 0em | none | `.link` default |
| button | geomanist | 16px | 400 | 1 | 0em | none | `.nav-internal-link.internal-link` |
| button-small | geomanist | 14px | 400 | 1 | 0em | none | `.tab` triggers — most-common 5/8 declarations |
| link | geomanist | 16px | 400 | 1.5 | 0em | none | Inline links inherit body |
| caption | geomanist | 14px | 400 | 1.5 | 0em | none | Tooltip, benchmark table |
| caption-small | geomanist | 12px | 400 | 1.4 | 0em | none | Footer micro-copy, labels |
| emphasis-book | geomanist-book | 16px | 400 | 1.5 | 0em | none | `<strong>` — book face replaces synthetic bold |
| code-body | ui-monospace | 16px | 400 | 1.5 | 0em | none | `.llm-prompt-input-area code` — green tinted text on `#1f192a` |

### Principles
- **Light weights for display, regular for body** — n8n inverts the conventional "bold heading" pattern. Headings use `font-weight: 300` (geomanist-light); body uses `font-weight: 400`. The light hero feels editorial, not aggressive.
- **`<strong>` becomes `geomanist-book`, NOT `font-weight: 700`** — n8n hosts a dedicated "book" face (slightly heavier than regular but lighter than bold) as the canonical emphasis. Synthetic bold is never used.
- **Tight tracking (`-0.02em`) only on `.title` family** — body, links, buttons, and captions have ZERO letter-spacing. Tracking is reserved for display moments.
- **Line-height 1.5 (150%) for body, 1.25 for medium headings, 1.0 (100%) for hero/display** — three-stop rhythm collapses as size grows.
- **Hero h3 = 48px** as a global declaration (not via class) — n8n leans on raw element selectors for typography baseline.
- **No OpenType features** are declared — keep geomanist neutral; don't apply `font-feature-settings`.

## 4. Components

### Buttons

**Primary Fire** (`button-primary`)
- Background: `#ee4f27` (or gradient `linear-gradient(135deg, #fd8925 0%, #ff0c00 100%)`)
- Text: `#ffffff`
- Border: `#ee4f27` (filled — matches bg)
- Padding: 12px 24px
- Radius: `9999px` (pill — button most-common)
- Font: 16px geomanist weight 400, no letter-spacing
- Hover: `#ff0c00` background, brand-glow shadow `0 7px 80px -12px #ee4f27` projecting outward at 80px blur
- Use: Hero CTAs ("Get started for free"), primary in-section actions

**Secondary Cool** (`button-secondary`)
- Background: `#077ac7` (or gradient `linear-gradient(135deg, #077ac7 0%, #6b21ef 100%)`)
- Text: `#ffffff`
- Border: `#077ac7`
- Padding: 12px 24px
- Radius: `9999px`
- Font: 16px geomanist weight 400
- Shadow base: `inset 0 1px 1px #fff3, 0 1px 2px #08080833, 0 4px 4px #08080814, 0 7px 0 -12px #077ac7, inset 0 6px 12px #ffffff1f`
- Use: "Talk to sales", developer-targeted CTAs, secondary actions

**Ghost** (`button-ghost`)
- Background: `transparent` (hover: `#ffffff1a` — white at 10%)
- Text: `#ffffff`
- Border: `transparent`
- Radius: `9999px`
- Padding: 10px 20px
- Use: Tertiary actions, in-card "Learn more" links, segment-tab inactive state

### Cards & Containers

**Default Card** (`card`)
- Background: `#1b1728` (most-common, `rgb(27 23 40)`)
- Border: drawn as `inset 0 0 0 1px hsla(0,0%,100%,0.1)` — translucent-white hairline as inner shadow, NOT a CSS border
- Radius: 24px (1.5rem)
- Padding: 32px (2rem)
- Hover: `#272333` background lift
- Use: Feature cards, integration grid tiles, default content containers

**Dark Card** (`card-dark`)
- Background: `#0e0918` (matches surface — for nested "void" effect)
- Border: 1px solid `#1f192a`
- Radius: 16px (1rem) — tighter than default card
- Padding: 32px

**Brown-Gradient Card** (active brand card)
- Background: `linear-gradient(180deg, #432d33 0%, #0e0918 100%)` (active) or `linear-gradient(180deg, #1c1726, #191422)` (inactive)
- Border: `inset 0 0 0 1px hsla(0,0%,100%,0.1), inset 0 1px 0 0 rgba(255,142,93,0.3)` — top-edge warm glow
- Use: Featured CTA blocks, "Build complex AI" cards

**Glass Card White-Transparent**
- Background: `rgba(255,255,255,0.03)`
- Backdrop-filter: `blur(200px)` — extreme blur for glassmorphic stack
- Border: 1px translucent

### Inputs & Forms

**Text Input** (`input-text`)
- Background: `#1f192a` (translucent variant `#1f192ae6` — `e6` alpha dropped for spec)
- Text: `#9ca3af` (placeholder/muted)
- Border: 1px solid `#1f192a` — same as bg, hairline-effect via shadow
- Radius: 6px (0.375rem)
- Padding: 8px 12px
- Focus: `#ee4f27` ring (1px) at 2px outline-offset — brand-color focus
- Code variant: monospace text in `rgb(53 166 112)` (`#35a670`) for in-prompt code

### Badges / Tags / Pills

**Default Badge**
- Background: `#ffffff1a` → spec form `#ffffff` with translucent treatment in component-properties
- Text: `#ffffff`
- Border: 1px solid `#1f192a`
- Radius: pill (`9999px`)
- Padding: 4px 12px
- Font: 24px geomanist weight 400 — n8n's badges are oversized

**Warm Badge**
- Background: `#ff9b26` (amber)
- Text: `#0e0918` (inverted dark on warm fill)
- Border: transparent
- Use: "New", "Beta" status flags

### Navigation

**Sticky Header Nav** (`nav-header`)
- Background: `#1b1728` (also seen as `rgba(27,23,40,0.5)` translucent over scroll)
- Backdrop-filter: `blur(24px)` — `.navbar-wrapper:before --tw-backdrop-blur:blur(24px)`
- Text: `#ffffff` (links), `#d1cece` (subtle)
- Border-bottom: `#1f192a` 1px
- Height: ~74px (`max-h-mobile-menu calc(100vh - 4.65rem)`)

**Nav Internal-Link** (active state)
- Background: `linear-gradient(to bottom, #a06ff6 0%, #6b21ef 100%)` — purple lilac→royal sheen
- Text: `#ffffff`
- Radius: 8px (0.5rem)
- Padding: 0.5rem 1.25rem (8px 20px)
- Font: 16px

**Submenu Hover**
- Background: `linear-gradient(180deg, rgba(85,77,95,0.6), rgba(166,55,85,0.6))` — warm-rose hover wash
- Border: `hsla(0,0%,100%,0.2)` 1px

### Decorative Elements
- **Circle gradient** (purple/blue/white): blur radii from 80px to 200px; positioned `--tw-translate-x: -50%; --tw-translate-y: -50%`. Used as ambient "node halo" backdrops.
- **Marquee logo strip**: `c-marquee` with `--mask-offset: 10–15%` fade — animation duration 15s linear.
- **Skeleton shimmer**: linear gradient from `transparent` to `hsla(0,0%,100%,0.1)` — keyframe `skeleton-a8cd2dd9`.
- **Stars-bg backdrop** (`/images/stars-bg.svg`) — used in "Build AI agents" section for cosmic atmosphere.

## 5. Layout Principles

### Spacing System
Base 8px (Tailwind v3.4 default). Scale used in production:
`4 → 8 → 12 → 16 → 24 → 32 → 48 → 64`. Card chrome anchors at 32px (2rem padding), section internal padding at 48–64px, hero vertical rhythm at 96–128px.

### Grid & Container
- **Max width:** 1440px (`max-w-modal-widest`). Wide variant 1120px (`max-w-modal-wide`), default 800px (`max-w-modal-default`).
- **Hero pattern:** Full-bleed background image (`/images/hero-bg.webp`) with content stack centered at ~640px max-width.
- **Multi-column:** Tailwind grid (`grid-wide-card[data-v-4cd58492]`) with 50%-50% center pseudo-element used as glow source.

### Whitespace Philosophy
The marketing-gradient archetype with `very-roomy` density classification — n8n leans heavily on negative space around text. Hero CTAs sit with 96px+ vertical breathing room below the headline; logo marquees get full-width strips with `mask-offset: 10–15%` fade-out at edges. Content density is intentionally low to let the brand glow effects feel premium rather than cluttered.

### Border Radius Scale
- `0px` — no-radius elements (carousel pagination raw)
- `6px` (0.375rem) — inputs, code chips
- `8px` (0.5rem) — internal nav links, link CTAs, tooltip
- `16px` (1rem) — dark-variant cards, secondary chrome
- `24px` (1.5rem) — default cards (most-common)
- `9999px` — pill buttons, badges

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat (0) | No shadow, surface only | Body, full-bleed hero backgrounds |
| Hairline (1) | `inset 0 0 0 1px hsla(0,0%,100%,0.1)` — translucent-white inner shadow | All cards, segments, input borders |
| Ambient (2) | `0 1px 2px #08080833, 0 4px 4px #08080814` — quiet button base | Default button rest state |
| Wet-Glass (3) | `inset 0 1px 1px #fff3, inset 0 6px 12px #ffffff1f` — top highlight | Primary/secondary buttons (above ambient) |
| Brand-Halo (4) | `0 7px 80px -12px #ee4f27` — 80px blur projecting outward in brand color | Primary button hover ONLY |
| Cool-Halo (4 alt) | `0 7px 0 -12px #077ac7` — sharp 0px blur blue dropper | Secondary button base |
| Tab-Tooltip (3) | `0 12px 24px #0000000d, 0 2px 4px #0003, 0 0 0 1px #00000008` | Tab default state, tooltip popper |
| Backdrop-Blur (overlay) | `blur(24px)` (nav), `blur(150px)` (circle gradient), `blur(200px)` (white-transparent card) | Sticky nav, ambient halos, glass cards |
| Ring (focus) | `outline: 2px solid transparent; --tw-ring-color: rgb(238 79 39)` 1px ring at 2px offset | Keyboard focus on all `.focusable` |

### Shadow Philosophy
Shadows on n8n carry **brand color, not just darkness**. The signature primary-button hover halo (`0 7px 80px -12px #ee4f27`) is the most distinctive shadow in the system — it's not a drop-shadow at all, it's a 80px-blur halo projecting outward in pure brand orange. Standard ambient shadow (`#08080833`) is muted and almost invisible against `#0e0918`; depth is communicated primarily by translucent-white inset borders and backdrop-blur, not by black drops. Elevation is a **glow-up**, not a lift-off.

## 7. Do's and Don'ts

### Do's
- ✅ **Default to dark surface** `#0e0918` — never render on white. n8n is a dark-mode product.
- ✅ **Use geomanist weight 300 for hero/section headings** — light is the brand voice.
- ✅ **Use `geomanist-book` (weight 400) for `<strong>`** — never apply synthetic bold to body emphasis.
- ✅ **Apply `0 7px 80px -12px #ee4f27` brand halo on primary CTA hover** — this is the signature visual moment.
- ✅ **Pill buttons (`9999px` radius)** for all primary/secondary actions — never rounded-rect.
- ✅ **Draw card borders as `inset 0 0 0 1px hsla(0,0%,100%,0.1)` shadows**, not as CSS `border` declarations.
- ✅ **Use the brand color `#ee4f27` for focus rings** — accessibility doubles as brand presence.
- ✅ **Backdrop-blur 24px on sticky nav** with `#1b1728` translucent background.
- ✅ **24px (1.5rem) card radius, 32px (2rem) card padding** — this is the canonical card chrome.
- ✅ **Tight tracking `-0.02em` on `.title` family only** — body and UI types stay at zero.

### Don'ts
- ❌ **Don't use synthetic bold (`font-weight: 700`) for `<strong>`** — n8n hosts a dedicated `geomanist-book` face for body emphasis.
- ❌ **Don't use weight 600 anywhere** — geomanist ships 300/400/500/700, and 500/700 are reserved for buttons/labels in specific UI moments. The headline weight is 300.
- ❌ **Don't apply letter-spacing to body, links, or buttons** — only `.title` and display roles get `-0.02em`.
- ❌ **Don't use rounded-rectangle buttons (8–16px radius)** — n8n buttons are pills (`9999px`). Rounded-rect is for nav-internal-links only.
- ❌ **Don't use pure black `#000000` as text or surface** — n8n uses `#0e0918` (violet-black) and `#1b1728` (deep purple). Pure black flattens the palette.
- ❌ **Don't apply primary brand orange `#ee4f27` to large surfaces** — it lives in focus rings, hover halos, and badge accents only. Saturating the page kills its anchoring effect.
- ❌ **Don't render the page on a light background** — there is no light theme. The `theme-default.json` "light" classification is a fallback artifact; the body literally declares `background-color: rgb(14 9 24)`.
- ❌ **Don't use solid CSS `border` for card hairlines** — use `inset 0 0 0 1px hsla(0,0%,100%,0.1)` shadow to preserve the translucent-edge effect against `#0e0918`.
- ❌ **Don't apply standard drop-shadows for elevation on cards** — n8n uses translucent-white inset highlights and backdrop-blur, NOT black drop-shadows.
- ❌ **Don't replace geomanist with Inter, system-ui, or generic sans-serif** — geomanist's geometric letterforms (especially the lowercase `g` and `a`) are core brand DNA.
- ❌ **Don't use glassmorphism on the primary content layer** — `backdrop-blur(200px)` is reserved for special "white-transparent" overlay cards only. Default cards are solid `#1b1728`.

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|------|-------|-------------|
| sm | 640px | Footer gradient stops shift (`--gradient-top-end: 20%`, `--gradient-bottom-start: 30%`) |
| md | 768px | Tailwind layout columns activate; preset-footer h2 jumps from 32px → 48px; mask-offset: 10% |
| lg | 1024px | Workflow demo height expands `420px → 520px`; preset-footer h2 → 54px; gradient stops resettle |
| xl | 1280px | Mask-offset bumps to 15%; gradient-top-end: 40% (footer reflow) |
| 2xl | 1536px | Gradient radial stops settle at 15%–85% |
| (custom) | 1440px | Container max-width — `max-w-modal-widest` |
| (custom) | 1920px | Highest reference for ultra-wide hero treatments |

### Touch Targets
- Pill buttons render at 12×24px padding minimum → effective tap target ≥44px including padding/font box. Meets WCAG AA.
- Tab triggers at 0.75rem 1rem (12×16px) padding → ≥36px effective target with 14px font and natural line-height.
- Nav internal-links at 0.5rem 1.25rem padding render ~36×48px effective target.

### Collapsing Strategy
- **Typography downscale:** Display 72→54px at lg, 54→48px at md, 48→32px on mobile (per `.preset-footer-ctabox h2` ramp).
- **Hero columns:** Two-column "headline + image" on desktop collapses to single-column stack on mobile with hero image moving below CTA.
- **Nav hamburger:** `max-h-mobile-menu: calc(100vh - 4.65rem)` triggers on narrow viewports — full-screen overlay menu replacing horizontal navbar.
- **Marquee logo strip:** Mask-offset shifts `10% → 15%` at lg+ to soften logo cut-off as logos grow.
- **Card grid:** 3-column → 2-column → 1-column ladder driven by Tailwind `lg:grid-cols-3` patterns.

### Image Behavior
- Hero image (`/images/hero-bg.webp`) is full-bleed background with `object-fit: cover` behavior; scales beyond container.
- Workflow demo (`<n8n-demo>`) min-height ramps `420px → 520px` at `≥1024px` to give canvas room.
- Integration logos (marquee strip) maintain native aspect ratio with horizontal-only translate animation; never vertically scaled.
- Stars decorative background (`/images/stars-bg.svg`) renders behind content with absolute positioning, scaled by viewport.

## 9. Agent Prompt Guide

### Quick Color Reference
- Primary CTA: n8n Fire Red-Orange (`#ee4f27`) — focus ring + hover halo + brand glow
- CTA Hover: Hot Red (`#ff0c00`) — primary gradient terminus
- CTA Gradient Start: Bright Orange (`#fd8925`)
- Secondary CTA: Sky Blue (`#077ac7`) → Royal Purple (`#6b21ef`) gradient
- Background: Surface Navy-Black (`#0e0918`)
- Card Background: Card Navy (`#1b1728`)
- Elevated Surface: Elevated Navy (`#1f192a`)
- Body text: Body Cream (`#d1cece`)
- Heading text: Pure White (`#ffffff`)
- Muted text: Cool Gray (`#9ca3af`)
- Border / hairline: Overlay Border (`#1f192a`) or `hsla(0,0%,100%,0.1)` inset
- Accent / link: n8n Fire (`#ee4f27`)
- Amber accent: Warm Amber (`#ff9b26`)
- Lilac active-nav: (`#a06ff6`)

### Example Component Prompts

> **Hero section.** Render a full-bleed dark hero on `#0e0918` background. Headline at 72px geomanist weight 300, line-height 100%, letter-spacing -0.02em, color `#ffffff`. Subtitle at 20px geomanist weight 300, line-height 1.25, color `#d1cece`. Primary CTA pill button: `#ee4f27` background, `#ffffff` text, 9999px radius, 12px 24px padding, 16px geomanist weight 400. On hover, transition background to `#ff0c00` and apply box-shadow `0 7px 80px -12px #ee4f27` for the brand halo glow. Place a secondary CTA pill button next to it: gradient `linear-gradient(135deg, #077ac7 0%, #6b21ef 100%)`, white text, same dimensions.

> **Default card.** Build a feature card. Background `#1b1728`, border-radius 24px, padding 32px. Border drawn as `box-shadow: inset 0 0 0 1px hsla(0,0%,100%,0.1)` — do NOT use a CSS `border` declaration. Card heading at 32px geomanist weight 300, color `#ffffff`, letter-spacing -0.02em. Body copy at 16px geomanist weight 400, line-height 1.5, color `#d1cece`. On hover, transition background to `#272333`. No drop-shadow.

> **Oversized badge.** Render a status badge: 24px geomanist weight 400, color `#ffffff`, background `rgba(255,255,255,0.10)`, padding 4px 12px, border-radius 9999px, 1px solid `#1f192a`. For a warm "new" variant, use background `#ff9b26` and text `#0e0918`.

> **Sticky navigation header.** Build a sticky top nav bar. Background `#1b1728` with `backdrop-filter: blur(24px)`. Height 74px. Nav links at 16px geomanist weight 400, color `#ffffff`, padding 8px 20px, border-radius 8px, transition background to `linear-gradient(to bottom, #a06ff6, #6b21ef)` on active state with text color `#ffffff`. Hover state shows `hsla(0,0%,100%,0.07)` translucent gradient. Border-bottom 1px `#1f192a`.

> **Brand-card with warm gradient.** Render a featured "AI agents" card. Background `linear-gradient(180deg, #432d33 0%, #0e0918 100%)`. Border-radius 24px. Box-shadow `inset 0 0 0 1px hsla(0,0%,100%,0.1), inset 0 1px 0 0 rgba(255,142,93,0.3)` — the orange-tinted top edge is the signature warm-card glow. Padding 32px. Heading at 38px geomanist weight 300, color `#ffffff`, letter-spacing -0.02em. Body at 16px weight 400, color `#d1cece`. Embedded CTA link in `#ee4f27`.

> **Code prompt input.** Build a code-input chip. Background `#1f192a`, border-radius 6px, padding 0.25rem (4px). Code text in `ui-monospace, SFMono-Regular, Menlo, Monaco` at 16px weight 400, line-height 1.5, color `#35a670` (success-green for valid code). Display inline.

> **Tab strip with active indicator.** Render horizontal tabs. Each tab: 14px geomanist weight 400, padding 12px 16px, color `rgb(209 206 206)`. Inactive opacity 0.7. Active tab: opacity 1, color `#ffffff`, background `#ffffff0d` (white at 5%). Per-category active tints: success `#35a67033`, info `#077ac733`, warning `#ff9b2633`, error `#d9161633`. Box-shadow on default state: `0 12px 24px #0000000d, 0 2px 4px #0003, 0 0 0 1px #00000008`.

### Iteration Guide
1. **Always render on `#0e0918` first.** Switching to `#ffffff` or any light surface kills the entire palette — there is no working light variant of n8n.
2. **Geomanist weight 300 is the heading default.** If a heading feels "wrong" or too aggressive, you've likely defaulted to weight 600/700 — reset to 300.
3. **`<strong>` uses `font-family: geomanist-book; font-weight: 400`** — NOT `font-weight: 700`. The book face replaces synthetic bold.
4. **Pill buttons (`9999px` radius), always.** If you reach for `border-radius: 8px` on a button, stop — that's a link, not a button.
5. **The brand halo is the moment.** Primary-button hover = `box-shadow: 0 7px 80px -12px #ee4f27`. This is the single most n8n-y visual effect on the entire site. Don't omit it.
6. **Card borders are inset shadows, not CSS `border`.** Use `box-shadow: inset 0 0 0 1px hsla(0,0%,100%,0.1)` to draw the translucent-white hairline. CSS `border` produces an aliased edge that breaks the glass-card effect.
7. **Letter-spacing `-0.02em` ONLY on `.title` family** — body and UI types stay at zero. If your body copy looks "too tight," you applied tracking outside its scope.
8. **The two gradients are not interchangeable.** Orange→red (`#fd8925 → #ff0c00`) is for primary actions; blue→purple (`#077ac7 → #6b21ef`) is for secondary/developer-facing actions. Don't swap or blend them.

---
<!-- migrated from apps/design/src/data/designs/n8n/DESIGN.md -->