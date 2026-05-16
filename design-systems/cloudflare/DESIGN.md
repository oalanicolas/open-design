# Cloudflare

> Category: Backend
>
> Orange-first infrastructure UI with Inter, high-contrast ink, rounded-lg CTAs, gradient hero surfaces, dense product cards, and enterprise security/developer-platform navigation.

## Palette

- **primary:** `#f6821f`
- **secondary:** `#fbad41`
- **tertiary:** `#070033`
- **neutral:** `#222222`
- **surface:** `#ffffff`
- **text:** `#222222`
- **text-muted:** `#6b7280`
- **border:** `#e5e7eb`
- **error:** `#fc3d2e`
- **success:** `#269b7f`
- **orange-strong:** `#ff6633`
- **orange-deep:** `#f38020`
- **peach-tint:** `#ffe0d6`
- **sand:** `#ebd5c1`
- **deep-purple-dark:** `#310a65`
- **accent-purple:** `#883aea`
- **accent-purple-light:** `#e0ccfa`
- **near-black:** `#000000`

# Cloudflare — Design Specification

## 1. Visual Theme & Atmosphere

Cloudflare's home is a **white-canvas marketing surface anchored by a single, hot, instantly-recognisable orange**. The orange is `#f6821f` in the brand book, simplified to `#ff6633` (`#f63` shorthand) inside the actual CTA fills, and stretched into a **`#fbad41 → #ff6633` left-to-right gradient** that becomes the brand's signature visual gesture: a sun-warm yellow softening into the punchy pure orange. That gradient lives in the headline word "build" via `-webkit-background-clip:text`, in the underline of the active selection-bar, in the gradient borders of feature cards, and in the wide horizontal flag at the top of dark "takeover" sections.

The page is built on **Inter** in nine weights with full italic mirror, served self-hosted from `/_willow/` with a Latin/Cyrillic/Greek/Vietnamese subset graph. International scripts swap to **Noto Sans** family variants (JP, SC, TC, KR, Arabic) — that's an explicit globalisation move from a brand whose product is the global edge. Default headlines are weight 600 at line-height 1, set unfussily, with no display face — Cloudflare is a developer-marketing brand that wants to read crisp at 60px and remain identical at 14px. Letter-spacing is left at Inter's defaults except for tight-uppercase eyebrows (`0.05em` to `0.1em`).

Surfaces stay white. Where a brand might reach for a warm card-fill or a tinted background, Cloudflare reaches for a **`#e5e7eb` hairline border** or a **gradient-image border** wrapped around an otherwise neutral box. Shadows are intentionally rare — only one resolved shadow value (`0 4px 6px -1px #0000001a, 0 2px 4px -2px #0000000d`) appears in the entire collected stylesheet. Depth comes from contrast with the orange CTA, not from elevation.

The single most distinctive choice is the **gradient-on-text + gradient-as-border** pattern. Buttons are flat. Cards are flat. But the *highlight verb* in a headline and the *frame* around the most important card are doused in the warm-to-hot gradient — the page reads as a calm, composed grid that flares orange at exactly the moments the brand wants you to look.

**Key Characteristics:**
- Pure-white page with single dominant brand orange (`#f6821f` / `#ff6633` / `#fbad41` triad)
- Inter 100–900 with full italics; Noto Sans drop-ins for non-Latin locales
- Headlines weight 600 at line-height 1 — no display face, Inter does the whole stack
- Gradient text (`#fbad41 → #ff6633`) on key headline words
- Gradient borders (`border-image-source`) on featured cards
- Buttons flat, 8px radius (rounded-lg), no shadow
- Outline-only secondary CTAs with 1px solid orange border (or 4px outline on hero "See pricing")
- Deep purple `#070033` reserved for cloud-illustration fills and dark takeover regions
- `--accent: 136 58 234` (purple `#883aea`) used in developer/AI sections only — never in core marketing chrome
- Header height fixed at `85px`; sticky sub-nav at `56px`
- Single shadow ramp; depth via border + colour, not elevation
- Tailwind 3.x utility scale + Astro framework (`/_willow/` build artifacts)

## 2. Color Palette & Roles

### Primary
- **Cloudflare Orange** (`#f6821f`): `--text-orange` / `.bg-orange` utility. Brand book canonical orange. The cloud in the logo, the `text-orange` heading accents, and the hover state for the primary CTA all resolve here.
- **Orange Strong** (`#ff6633`): `.update-primary-button` and `.secondary-button` resolved background. The punchier, more-saturated web variant used as the *initial* CTA fill — visually identical to the brand book orange to a first glance, but +5% saturation and +2% luminance.
- **Orange Deep** (`#f38020`): `.text-orange` rendered RGB. Slightly muted alias used on small-text orange and on icon strokes.

### Brand & Dark
- **Deep Purple** (`#070033`): `.fill-deep-purple`, `.bg-deep-purple`. Cloud illustration fills, dark takeover backgrounds, hover background of `.update-primary-button` when sitting on a video/dark hero. Not a neutral — Cloudflare's "dark" is desaturated indigo, not black.
- **Pure White** (`#ffffff`): default surface, default light-CTA fill on dark hero variants.

### Accent Colors (developer / AI sections)
- **Accent Purple** (`#883aea`): `--accent: 136, 58, 234`. Used in the developer/AI gradient ramp `--accent-gradient: linear-gradient(45deg, accent, accent-light 30%, white 60%)` — appears in sections that need to read "code, AI, build" rather than "secure".
- **Accent Purple Light** (`#e0ccfa`): `--accent-light`. The mid-stop of the developer gradient.
- **Accent Purple Dark** (`#310a65`): `--accent-dark`. Reserved for high-contrast purple text on white, when present.

### Interactive
- **Hover Fill (Primary)** (`#f6821f`): `.update-primary-button:hover` and `.secondary-button:hover` both resolve here — the brand book orange replaces the punchier `#ff6633` on hover, a small but deliberate desaturation.
- **Hover Fill (Outlined)** (`#ffe0d6`): `.primary-button:hover`. A peach wash that fills the previously-transparent outlined CTA.
- **Hover Fill (Dark Takeover)** (`#070033`): `.update-primary-button:hover` *inside* `section:has([data-qa=TemplateLayoutVideoBackground])` — orange button on dark video background goes deep-purple on hover.

### Neutral Scale
- **Body Anchor** (`#222222`): button.color most_common; default body anchor. Cloudflare deliberately avoids pure black for headings — `#222` is warmer at scale.
- **Gray-500** (`#6b7280`): `.text-gray-500` — secondary body, supporting copy under headlines.
- **Gray-600** (`#666666`): `.text-gray-600` — light meta text.
- **Gray-400** (`#c6c6c6`): `.text-gray-400` — placeholder / disabled text.
- **Placeholder Gray** (`#9ca3af`): input.color most_common — form placeholder colour.

### Surface & Borders
- **Page White** (`#ffffff`): default surface.
- **Gray-50** (`#f8f8f8`): `.bg-gray-50` — quiet alternating section.
- **Gray-100** (`#f7fafc`): `.bg-gray-100` — slight blue-tint section background.
- **Border Light** (`#e5e7eb`): `.border-gray-200` — default hairline.
- **Border Medium** (`#d1d5db`): `.border-gray-300` — input border, divider.
- **Sand** (`#ebd5c1`): `.bg-cf-border-light` (alpha 0.5 in source — dropped to 6-digit per spec). Warm-neutral hairline used inside warm-tinted feature blocks.
- **Peach Tint** (`#ffe0d6`): outlined-button hover fill.

### Shadow Colors
The system is intentionally low-elevation. Only one shadow value resolves across the collected CSS (`0 4px 6px -1px #0000001a, 0 2px 4px -2px #0000000d`) — black at 10% over black at 5%, no brand tint. Cloudflare does not tint its shadows.

### Color Philosophy
The palette is **one orange and a quiet supporting cast**. The orange is non-negotiable — it does the work of the logo, the CTA, the hover state, the headline word-highlight, the active tab indicator, and the gradient border. Everything else (gray scale, white, deep purple) exists to make the orange louder. The deep-purple `#070033` is structural — it's the only colour permitted to compete with orange, and it does so only on cloud illustrations and dark hero takeovers. The `--accent` purple ramp (`#883aea` family) is sandboxed inside developer/AI sections and never bleeds into the marketing chrome. Cloudflare reads as confident, monochrome-with-accent, and unmistakably itself.

## 3. Typography Rules

### Font Family
- **Primary:** `Inter, sans-serif` — self-hosted, weights 100–900, full italic mirror, served from `/_willow/`.
- **International:** `Noto Sans, Noto Sans JP, Noto Sans SC, Noto Sans TC, Noto Sans KR, Noto Sans Arabic` — locale-specific drop-ins that swap onto language-tagged regions.
- **Monospace:** `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, Liberation Mono, Courier New, monospace` — Tailwind preflight stack, used on code samples and dashboards.
- **OpenType features:** None enabled by default. Inter ships standard tabular numerals and stylistic alternates, but Cloudflare doesn't toggle them globally — there's no `font-feature-settings` declaration in the collected CSS outside of inherited preflight.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Features | Notes |
|---|---|---|---|---|---|---|---|
| display-hero | Inter | 60px (3.75rem) | 600 | 1.0 | 0em | — | h1 default, hero takeovers |
| display-large | Inter | 48px (3rem) | 600 | 1.0 | 0em | — | h1/h2 secondary scale |
| section-heading | Inter | 36px (2.25rem) | 600 | 40px (2.5rem) | 0em | — | text-4xl, section opens |
| subheading-large | Inter | 30px (1.875rem) | 600 | 36px (2.25rem) | 0em | — | h3, text-3xl |
| subheading | Inter | 24px (1.5rem) | 600 | 32px (2rem) | 0em | — | h4, text-2xl |
| body-large | Inter | 20px (1.25rem) | 400 | 28px (1.75rem) | 0em | — | text-xl, hero subtitle |
| body | Inter | 16px (1rem) | 400 | 24px (1.5rem) | 0em | — | text-base, default body |
| body-small | Inter | 14px (0.875rem) | 400 | 20px (1.25rem) | 0em | — | text-sm |
| button | Inter | 16px (1rem) | 500 | 24px (1.5rem) | 0em | — | font-medium on CTAs |
| button-small | Inter | 14px (0.875rem) | 500 | 20px (1.25rem) | 0em | — | compact controls |
| link | Inter | 16px (1rem) | 500 | 24px (1.5rem) | 0em | — | nav links emphasised |
| caption | Inter | 12px (0.75rem) | 400 | 16px (1rem) | 0.05em | — | meta text under blocks |
| caption-small | Inter | 12px (0.75rem) | 500 | 16px (1rem) | 0.1em | uppercase | tight uppercase eyebrows |
| code-body | mono stack | 14px (0.875rem) | 400 | 20px (1.25rem) | 0em | — | code blocks, dashboards |

### Principles
- **Inter does the whole stack — there is no display face.** Cloudflare deliberately ships one type family at the top of its hierarchy. Don't reach for Söhne, GT America, or a serif counterpoint to feel "premium" — the brand voice is the consistency.
- **Headlines are weight 600 at line-height 1.0** — Inter at `font-weight:600; line-height:1` is the brand's headline DNA. Don't soften to 400 ("airy"), don't push to 700 ("loud") — 600 is the brand voice.
- **Tracking stays at 0em across display sizes.** The only positive tracking lives on uppercase eyebrows (`0.05em` to `0.1em`). Don't add `-0.02em` "premium tracking" — that's not the Cloudflare voice.
- **The orange gradient (`#fbad41 → #ff6633`) clips onto headline keywords**, not headline blocks. One word — "build", "protect", "everywhere" — gets the gradient via `-webkit-background-clip:text`. The rest of the headline stays `#222`.
- **Locale font swaps are explicit.** `Noto Sans JP/SC/TC/KR/Arabic` are loaded as siblings, not fallbacks. Don't ship Latin-only — the brand serves a global edge and the type system reflects it.
- **Body text is `#222`, never pure black.** This is a deliberate choice — `#222` reads warmer next to the orange CTA than `#000` would.

## 4. Components

### Buttons

**Primary Orange** (`button-primary`)
- Background: `#ff6633` (resolved from `.update-primary-button` / `.secondary-button` `background:#f63`)
- Text: `#222222` (NOT white — Cloudflare keeps near-black on orange)
- Border: `#ff6633` (no visible separation — fill-only)
- Padding: 12px 24px (py-3, hero CTA pattern)
- Radius: 8px (rounded-lg)
- Font: 16px Inter weight 500
- Hover: background `#f6821f` (the brand book orange — slight desaturation on hover)
- Use: hero "Start for free", primary product CTAs, plan-card "Get started"

**Primary on Dark** (`button-on-dark`)
- Background: `#ffffff`
- Text: `#222222`
- Border: `#ffffff`
- Hover: background `#070033` (deep purple, on video-bg sections)
- Use: same primary CTA, sitting inside a `section:has([data-qa=TemplateLayoutVideoBackground])` dark hero

**Secondary Outline** (`button-secondary`)
- Background: `transparent`
- Text: `#222222`
- Border: `1px solid #ff6633`
- Padding: 12px 24px
- Radius: 8px (rounded-lg)
- Font: 16px Inter weight 500
- Hover: background `#ffe0d6` (peach wash — softer than full orange)
- Use: hero "See pricing" (when set as 1px outline) and other counter-weight CTAs

**Hero Outline** (variant of `button-secondary`)
- Same as secondary, but with `outline-4 outline-offset-0` instead of `border:1px solid` — a 4px orange outline sitting outside the box, not a 1px border on the box. Used specifically on the hero "See pricing" CTA next to "Start for free".

**Ghost Nav** (`button-ghost`)
- Background: `transparent`
- Text: `#000000` (pure black on nav, distinct from `#222` body anchor)
- Border: none
- Padding: 8px 12px
- Font: 16px Inter weight 500
- Use: top-level nav links, dropdown triggers (`.nav-menu-button`)

### Cards & Containers

**Default Card** (`card`)
- Background: `#ffffff`
- Border: `1px solid #e5e7eb` (border-gray-200)
- Radius: 12px (rounded-xl)
- Padding: 24px
- Shadow: none (the system is intentionally low-elevation)
- Use: feature blocks, plan cards, content surfaces

**Elevated Card** (`card-elevated`)
- Background: `#ffffff`
- Border: transparent (elevation replaces border)
- Radius: 12px
- Shadow: `0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)` (the only shadow value in the system)
- Padding: 24px
- Use: dropdowns, modals, hovered featured cards

**Gradient-Border Card** (`card-gradient-border`)
- Background: `#ffffff`
- Border: `8px` thick, `border-image-source: linear-gradient(to left, #fbad41, #ff6633)`, `border-image-slice: 1`
- Radius: 8px
- Padding: 24px
- Use: the single most-featured marketing card on the page — orange-flag treatment that signals "this matters". Don't over-use; one per section maximum.

### Inputs & Forms

This is a marketing surface — full form components are not declared in the home page CSS. Where inputs do appear (newsletter, search), they follow:

**Text Input** (`input-text`)
- Background: `#ffffff`
- Text: `#222222`
- Placeholder: `#9ca3af` (input.color most_common)
- Border: `1px solid #d1d5db` (border-gray-300)
- Radius: 8px (rounded-lg)
- Padding: 8px 12px
- Focus border: `#f6821f` (orange on focus per `focus-ring` detection + `.outline-orange` utility)
- Focus outline: `2px solid transparent` + box-shadow ring (Tailwind preflight focus pattern)

If you ship a form on this brand, infer label sizing from `body-small` (14px weight 400) and helper text from `caption` (12px weight 400 letter-spacing 0.05em).

### Badges / Tags / Pills

**Default Badge** (`badge-default`)
- Background: `#f7fafc` (bg-gray-100)
- Text: `#222222`
- Border: `1px solid #e5e7eb`
- Radius: 9999px (rounded-full — pills, not chips)
- Padding: 2px 8px
- Font: 12px Inter weight 500

**Orange Badge** (`badge-orange`)
- Background: `#ffe0d6` (peach tint)
- Text: `#f6821f`
- Border: `#ffe0d6` (no separation)
- Radius: 9999px
- Padding: 2px 8px
- Font: 12px Inter weight 500
- Use: status badges, "New" / "Beta" / category tags inside marketing copy

### Navigation

**Header (light)** (`nav-header`)
- Background: `#ffffff`
- Text: `#000000`
- Height: `85px` (from `--header-height: 85px` CSS var)
- Border-bottom: transparent (no consistent hairline at top)
- Behaviour: sticky on scroll; the `.nav-initial` and `.nav-invisible` states swap CTA colours when the header is over a dark background

**Header (dark / takeover)** (`nav-header-dark`)
- Background: `#070033` (deep purple) at full opacity (`rgb(7 0 51 / 1)`)
- Text: `#ffffff`
- Height: `85px`
- Use: sticky header when scrolled past a video / takeover hero

**Sub-nav** (`subnav`)
- Sticky height: `56px` (from `--subnav-sticky-height: 56px`)
- Used on product pages and pricing — anchored under the main header

**Selection Bar** (`selection-bar`)
- Background: `linear-gradient(to right, #fbad41, #ff6633)` (the brand gradient)
- Used as a 2-3px tall bar under the active tab indicator — reads as a small orange flag rather than a thick rule

### Decorative Elements
- **Gradient text** (`.dynamic-title-gradient`): `linear-gradient(to right, #fbad41, #f63)` clipped to `-webkit-background-clip:text` with transparent fill. One headline keyword per section, never a whole headline block.
- **Gradient border** (`.border-gradient`): `border:8px solid; border-image-source: linear-gradient(to left, #fbad41, #ff6633); border-image-slice:1; border-radius:8px`. Used to flag the most important card per section.
- **Cloud illustration**: solid `#070033` deep-purple fills (`.fill-deep-purple`), no outline, drawn at scale.
- **Mask gradient on carousels**: `--var-mask-gradient` produces left/right fade-out edges via opacity gradient — used to hide the edges of the logo ticker without hard cuts.

## 5. Layout Principles

### Spacing System
Base unit `4px`. Tailwind scale: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128`. Most-frequent block padding is `1rem` (16px) for compact and `1.5rem` (24px) for default cards. Hero containers have a fixed `--hero-container-padding-bottom: 32px` and a `--var-mrg-x: 60px` horizontal margin for the carousel ticker.

### Grid & Container
- **Max-width:** the most-common container caps at `1200px` and `1360px`, with `1000px` and `1024px` for prose-heavy sections (per container.json — top hits: `1000px ×4`, `1200px ×4`, `1360px ×3`, `1024px ×3`).
- **Hero pattern:** `text-start max-md:text-start col-span-4` — the hero uses a 12-col grid with the headline column spanning 4 (≈ 33%) on desktop, full-width below `md`.
- **Section vertical rhythm:** `py-16` to `py-24` typical for marketing sections.
- **Header offset:** `--header-height: 85px` is reserved at the top of the viewport; sticky `--subnav-sticky-height: 56px` adds another reservation on product pages.

### Whitespace Philosophy
Cloudflare's whitespace strategy is **flat and generous**. The page reads as a vertical sequence of distinct sections — each section is its own coloured band (white / gray-50 / deep-purple / video-takeover) with `py-16` to `py-24` of internal breathing room. Inside a section, content uses a 12-col grid with conservative col-span values (`col-span-4` for hero copy, `col-span-6` for two-up product blocks). The brand never crowds — when in doubt, Cloudflare adds vertical padding rather than tightening.

### Border Radius Scale
- **0px** (`rounded-none`): full-bleed sections, gradient bars, dividers
- **2px** (`rounded-sm`): inline tags, small chips
- **6px** (`rounded-md`): secondary controls, dropdown items
- **8px** (`rounded-lg`): default for buttons, inputs, gradient-bordered cards
- **12px** (`rounded-xl`): default card surface
- **9999px** (`rounded-full`): badges, avatar dots, status pills

## 6. Depth & Elevation

| Level | Treatment | Use |
|---|---|---|
| Flat | `box-shadow: none` | Default for buttons, cards, inputs, sections |
| Hairline | `1px solid #e5e7eb` (border-gray-200) | Default card edge, divider |
| Standard shadow | `0 4px 6px -1px #0000001a, 0 2px 4px -2px #0000000d` | The single elevation level — used for dropdowns, hovered featured cards, modals |
| Gradient frame | `border:8px solid; border-image-source: linear-gradient(to left,#fbad41,#ff6633)` | Reserved for the single most-featured card per section |
| Focus ring | `outline:2px solid transparent; outline-offset:2px; box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 #0000)` | All interactive controls (Tailwind preflight focus pattern) |
| Hero outline | `outline:4px solid; outline-offset:0px` | Hero "See pricing" CTA — 4px orange outline sits outside the box |

### Shadow Philosophy
Cloudflare runs a **one-shadow design system**. Only one resolved box-shadow value (`0 4px 6px -1px #0000001a, 0 2px 4px -2px #0000000d`) appears across the entire stylesheet, and it occurs twice. Depth is communicated through **border + colour**, not through layered shadows. When a card needs to feel "lifted", Cloudflare wraps it in an 8px orange-gradient `border-image` — the brand uses *colour* as elevation. Don't add `shadow-lg` or `shadow-2xl` to a Cloudflare-styled component; that's not the brand's depth language.

## 7. Do's and Don'ts

**Do:**
- ✅ Use `#ff6633` (or `#f63`) as the resolved fill for primary CTAs, with `#222` text — Cloudflare keeps near-black on orange, never white.
- ✅ Apply the brand gradient `linear-gradient(to right, #fbad41, #ff6633)` to a single headline keyword via `-webkit-background-clip:text` — that's the brand's signature typographic gesture.
- ✅ Use 8px (`rounded-lg`) on buttons and 12px (`rounded-xl`) on cards — that ratio is the brand's surface vocabulary.
- ✅ Set Inter at weight 600 / line-height 1 for headlines — that combination is the Cloudflare voice.
- ✅ Use `#070033` deep purple for cloud illustrations and dark takeover sections — it's the only colour permitted to share weight with orange.
- ✅ Add `outline-4 outline-offset-0` (4px outline outside the box) for hero secondary CTAs — that's how Cloudflare differentiates "Start for free" vs "See pricing".
- ✅ Drop into `Noto Sans JP/SC/TC/KR/Arabic` siblings for international locales — the type system is built for the global edge.

**Don't:**
- ❌ Don't use `#000000` for body text — Cloudflare body anchor is `#222`. Pure black reads cold next to the orange CTA.
- ❌ Don't use white text on the orange CTA — Cloudflare's `.update-primary-button` and `.secondary-button` both resolve `color:#222`. White-on-orange is an Anthropic/Stripe move, not a Cloudflare move.
- ❌ Don't reach for a serif display face or a second sans (Söhne, GT America, Geist) — Inter does the whole hierarchy. Adding a second face is a brand violation.
- ❌ Don't use weight 700 for headlines — Cloudflare headlines are weight 600. 700 reads "shouty marketing"; 600 is the brand's voice.
- ❌ Don't apply the orange gradient to a whole headline block — only one keyword per headline gets the `-webkit-background-clip:text` treatment.
- ❌ Don't add layered shadows or `shadow-lg`/`shadow-2xl` — there is exactly one elevation in this system. Depth comes from border + colour.
- ❌ Don't use the `--accent` purple ramp (`#883aea`, `#e0ccfa`, `#310a65`) outside developer/AI sections — it's sandboxed to product surfaces that need to read "code, AI, build", and bleeding it into core marketing dilutes the orange.
- ❌ Don't use letter-spacing tighter than `0em` on display sizes — Inter at 60px stays at default tracking. Negative tracking is a Stripe move, not a Cloudflare move.
- ❌ Don't add backdrop-blur or glassmorphism — there's no `backdrop-filter` declaration in the stylesheet. The visual language relies on solid surfaces and borders.
- ❌ Don't fill cards with `#f8f8f8` / `#f7fafc` by default — Cloudflare cards are white with a 1px gray-200 border, not tinted surfaces.
- ❌ Don't pair the brand orange with red (`#fc3d2e`) anywhere except error states — red and orange clash and `#fc3d2e` is reserved for `.outline-red-danger`.
- ❌ Don't use `rounded-full` on rectangular CTAs — pill-shaped buttons are not Cloudflare. The brand's button is square-ish at 8px radius.

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|---|---|---|
| xs | 320px | hero copy collapses, header logo only |
| sm | 375px | mobile baseline (iPhone SE / standard) |
| md | 720–768px | tablet — grid drops from 12-col to 4-col, nav becomes hamburger |
| lg | 1000px | desktop entry — container starts to lock at max-width |
| xl | 1200–1280px | full desktop — hero `col-span-4` engages |
| 2xl | 1360px | large desktop — container caps |
| max | 1440–1920px | XL displays — hero illustration scales |

### Touch Targets
Minimum CTA height resolves to ~44px (py-3 = 24px vertical padding + 16px line-height = 40px content-box plus 1px borders). Hero CTAs run taller (py-3 + larger px). Tap zones inside dropdowns use py-2 + px-3 (32px content-box, slightly under the 44px ideal but compensated by full-width row hitareas).

### Collapsing Strategy
- **Below `md`:** 12-col grid collapses to single-column stack. `col-span-4` hero copy becomes full-width. Nav collapses to a hamburger trigger that opens a full-page overlay (the language switcher and mega-menu both nest inside).
- **Typography downscale:** display-hero (60px) drops to display-large (48px) at `md` and to section-heading (36px) at `sm`. Body sizes hold steady — Cloudflare doesn't shrink body to <16px on mobile.
- **CTA stack:** hero "Start for free" + "See pricing" stack vertically on mobile, full-width with consistent 8px gap. Primary is always on top.
- **Sub-nav:** sticky 56px sub-nav remains sticky on mobile but compresses content (icons/abbreviations) to fit.
- **Cloud illustration:** scales by viewport height via `--fixedImageHeight: auto` and `--image-url` (the hero globe-bg PNG), with a `--var-mask-gradient` softening edges on horizontal carousels.

### Image Behavior
Hero takeover image (`Hero-globe-bg-takeover-xxl.png`) is set via CSS var (`--image-url`) with a horizontal mask gradient (`--var-mask-gradient` — `60px` margin-x, fading edges to transparent). Logo carousels use the same mask treatment. Product/dashboard imagery is delivered through `cf-assets.www.cloudflare.com/...` and follows a 16:9 ratio at desktop, switching to 4:3 or square crops at mobile.

## 9. Agent Prompt Guide

### Quick Color Reference
- Primary CTA fill: Cloudflare Orange (`#ff6633` resolved, `#f6821f` brand book)
- CTA Hover: Brand Orange (`#f6821f`)
- Outlined CTA hover wash: Peach Tint (`#ffe0d6`)
- Background: Pure White (`#ffffff`)
- Body text: Near-Black (`#222222`)
- Muted text: Gray-500 (`#6b7280`)
- Border: Gray-200 (`#e5e7eb`)
- Input border: Gray-300 (`#d1d5db`)
- Brand gradient: `linear-gradient(to right, #fbad41, #ff6633)`
- Dark surface / cloud fill: Deep Purple (`#070033`)
- Developer accent: Accent Purple (`#883aea`)
- Error: Red Danger (`#fc3d2e`)
- Success: Green (`#269b7f`)

### Example Component Prompts

> "Build a Cloudflare-style marketing hero on white background. Container max-width 1200px, content in a 12-col grid, headline column spanning `col-span-4` on desktop and full-width below md. Headline at 60px (3.75rem) Inter weight 600, line-height 1, letter-spacing 0, color `#222`. Apply `linear-gradient(to right, #fbad41, #ff6633)` clipped to text via `-webkit-background-clip:text` on the single keyword 'build'. Subtitle below at 20px Inter weight 400, line-height 1.75rem, color `#6b7280`. Two CTAs side-by-side, stacked below md: primary 'Start for free' background `#ff6633` text `#222`, padding `12px 24px`, radius 8px, font Inter weight 500 16px, hover background `#f6821f`. Secondary 'See pricing' background transparent, text `#222`, `outline:4px solid #ff6633` with `outline-offset:0`, same padding and radius."

> "Create a Cloudflare-style feature card (default). Background `#ffffff`, `1px solid #e5e7eb` border, `border-radius:12px`, padding 24px, no shadow. Title at 24px Inter weight 600 line-height 2rem color `#222`. Body at 16px Inter weight 400 line-height 1.5rem color `#6b7280`. Optional small orange icon (24×24, fill `#f6821f`) above the title."

> "Create a Cloudflare-style featured card with gradient border. Background `#ffffff`, `border:8px solid; border-image-source: linear-gradient(to left, #fbad41, #ff6633); border-image-slice:1; border-radius:8px`, padding 24px, no shadow. Same internal typography as the default card. Use this only once per section — it's the brand's 'pay attention' flag."

> "Build a Cloudflare-style top navigation. Height fixed at 85px. Background `#ffffff` initially, transitions to `rgba(7, 0, 51, 1)` (deep purple `#070033`) when sticky over a dark hero. Logo on the left (orange Cloudflare cloud SVG). Center nav: 5–6 ghost-buttons at 16px Inter weight 500 color `#000000` (black on light) flipping to `#ffffff` on the dark sticky variant. Right side: 'Log in' link + primary 'Sign up' button (background `#ff6633` text `#222` radius 8px padding `8px 16px`). Below the main bar, a sticky sub-nav at 56px tall when on product pages."

> "Build a Cloudflare-style status badge. Pill shape (`border-radius:9999px`), padding `2px 8px`, font 12px Inter weight 500. Default variant: background `#f7fafc`, text `#222`, `1px solid #e5e7eb`. Orange variant (for 'New' / category): background `#ffe0d6`, text `#f6821f`, no border."

> "Build a Cloudflare-style dark takeover section. Background `#070033` (deep purple). Headline at 48px Inter weight 600 line-height 1, color `#ffffff`. Body at 20px Inter weight 400 line-height 1.75rem, color `rgba(255,255,255,0.8)` (Tailwind text-white/80). Primary CTA on this surface: background `#ffffff` text `#222` (NOT orange — orange flips to white when sitting on the deep-purple band), radius 8px, padding `12px 24px`. Hover background `#070033` with text `#ffffff` (the orange CTA's takeover-region hover variant). Optional orange-gradient horizontal bar (`linear-gradient(to right, #fbad41, #ff6633)`, 2–3px tall) flag at the top of the section."

### Iteration Guide
1. The brand orange is a triad — `#ff6633` (CTA fill), `#f6821f` (brand book / hover), `#fbad41` (gradient warm-end). Never use one without considering whether you should be using one of the other two.
2. Keep CTA text at `#222`, never white. `color:#222; background:#f63` is the Cloudflare button signature.
3. Headlines are Inter weight 600, line-height 1.0, letter-spacing 0. Don't soften, don't compress, don't track tighter — that combination is the brand voice.
4. The gradient `linear-gradient(to right, #fbad41, #ff6633)` belongs to one keyword per headline (text-clip), one card per section (border-image), and the active tab indicator. Don't spread it onto whole blocks.
5. Cards are white with `1px solid #e5e7eb` and `border-radius:12px` — no shadow by default. The single elevation step is `0 4px 6px -1px #0000001a, 0 2px 4px -2px #0000000d`. Don't reach past it.
6. Header height is locked at `85px`, sub-nav at `56px`. When you build sticky logic, those are the reservations to honour (`scroll-padding-top: 141px` covers both).
7. The `--accent` purple ramp (`#883aea`, `#e0ccfa`, `#310a65`) is sandboxed to developer / AI surfaces. If your section is about networking, security, performance, or pricing, do not reach for it.
8. International scripts swap to `Noto Sans` family variants (`Noto Sans JP/SC/TC/KR/Arabic`). Tag your locale and let the cascade handle the swap — don't hardcode CJK in the global stylesheet.
9. Outlined CTAs come in two flavours: `border:1px solid #ff6633` for in-section pairings, and `outline:4px solid #ff6633; outline-offset:0` for hero pairings. The outline variant sits *outside* the box — that's the Cloudflare hero pattern.
10. Don't add backdrop-blur, glass-morphism, or layered shadows. The brand's depth language is border + colour, not elevation. If the page feels "flat", it's working as designed.

---
<!-- migrated from apps/design/src/data/designs/cloudflare/DESIGN.md -->