# Semrush

> Category: Marketing
>
> Consumer Product · Glass Surface. The leading platform to grow and measure brand visibility across virtually every digital channel.

## Palette

- **primary:** `#c190ff`
- **secondary:** `#181e15`
- **tertiary:** `#dceeeb`
- **neutral:** `#6c6e79`
- **surface:** `#ffffff`
- **text:** `#181e15`
- **text-muted:** `#6c6e79`
- **border:** `#d1d2d5`
- **error:** `#ed2d2d`
- **success:** `#4fae33`
- **lavender-dark:** `#b072ff`
- **light-mint:** `#f7fbfa`
- **light-grey:** `#f0f1f2`
- **medium-grey:** `#d1d2d5`
- **aqua:** `#18f0bf`
- **lime:** `#89ff75`
- **focus-ring:** `#008ff8`
- **focus-border:** `#006dca`

# Semrush — Design System

> Source: https://www.semrush.com/
> Detected stack: Custom marketing CSS (`mp-` prefix) on top of `srf-` shared design system. Static HTML with Svelte component islands. No CSS framework detected.
> Visual archetype: apple-glass — premium consumer voice, generous whitespace, mint→lavender→white gradient hero.
> Default theme: light.

## 1. Visual Theme & Atmosphere

Semrush's 2026 marketing surface is built on a **dark monochrome anchor** softened by **lavender + mint pastels**. The hero gradient drifts from `#dceeeb` (mint) at the top, through `#e8e1ff` (a barely-there lavender wash), to pure `#ffffff` at the base — a sky-to-cloud move that gives every page a calm, AI-research lab feel. Pairing this gradient with stark `#181e15` headlines and pill-shaped black CTAs creates the contrast that brand calls "AI-credible, not AI-hype."

The typography is **Lazzer** — a contemporary humanist with weight 500 as its workhorse, set with `letter-spacing: -0.02em` on body and `-0.04em` on display sizes. Headings push to 84px (hero), 64px (h1), 48px (section), all set tight to `line-height: 1.0–1.1`. The display sizes lean almost narrow because of the negative tracking. Inter is a global fallback for the legacy `srf-` shell (header/footer), and `Factor A Variable` carries the data-display numerals seen in the stat counters (variable font, `1..1800` weight axis).

Surface treatment is **flat-with-glass**. There are no layered card shadows; the only ambient elevation is `0 2px 12px 0 rgba(0,0,0,0.05)` on glass-like containers. The marketing surface uses `backdrop-filter: blur(20px)` on the sticky header and on translucent panels — a lightweight glassmorphism cue, not a heavy frost. Borders are 1px hairlines in `#d1d2d5` doing most of the structural work.

The single most distinctive choice is the **pill-radius CTA** (`100px → 9999px`). Every primary action — sign-up, log-in, "Try Semrush One for Free" — is a fully-rounded capsule. Combined with the `#181e15` (almost-but-not-quite black) fill and the lavender-dark hover, it lands as the brand's typographic-equivalent of a button-shaped logo: fully-pill, dark, with a small white wordmark inside.

**Key Characteristics:**
- Mint → lavender → white hero gradient is the brand presence (`linear-gradient(180deg, #dceeeb 0%, #e8e1ff 75%, #ffffff 100%)`)
- Lazzer (weight 500) is the body voice; weight 600 is reserved for buttons, links, and section-heading captions
- Display headlines track tight (`-0.04em`) and pack tight (`line-height: 0.9–1.1`)
- Primary CTA is pill-radius (100px) on `#181e15` (off-black, never pure black)
- Pastel accent palette (mint, lavender, light-mint, light-grey) for backgrounds; saturated lavender (`#c190ff`) only for hover/active emphasis
- Borders are 1px `#d1d2d5` hairlines; shadows are restrained (`0 2px 12px 0 rgba(0,0,0,0.05)`)
- 84px (`#181e15`) hero headlines balanced by 18px weight-500 subtitles
- Glass header at 84px desktop / 70px mobile with `backdrop-filter: blur(20px)` and mint variant for product-overview pages
- Two-token gradient family — `--mp-product-gradient` (mint→lavender) and `--mp-hero-gradient` (mint→lavender→white) — deployed as the only large-canvas color moves
- Container max-width 1440px with vertical-padding scaling from 60px (mobile) to 120px (desktop)

## 2. Color Palette & Roles

### Primary
- **Lavender** (`#c190ff`): `--color-lavender` / `--mp-lavendar`. Brand accent — appears in `--mp-product-gradient`, `--mp-hero-gradient`, button active state, and table-header background. The single saturated color the brand allows itself.
- **Lavender Dark** (`#b072ff`): `--color-lavender-dark` / `--mp-lavendar-hover`. Hover state for primary actions.

### Brand & Dark
- **Off-Black / Monotones Black** (`#181e15`): `--color-monotones-black` / `--mp-off-black`. Default heading + body color, primary CTA fill, focus inset shadow color. Note: not pure `#000` — the slight green-tinted black `#181e15` is intentional brand voice.
- **Pure White** (`#ffffff`): `--color-white` / `--mp-white`. Default surface and primary-CTA text.

### Accent Colors
- **Mint** (`#dceeeb`): `--color-mint` / `--mp-mint`. Brand-immersive section background; hero gradient anchor; product-page header variant.
- **Light Mint** (`#f7fbfa`): `--mp-light-mint`. Tertiary surface (zone separator).
- **Aqua** (`#18f0bf`): `--mp-aqua`. Decorative gradient ingredient — never used as a fill or text color.
- **Lime** (`#89ff75`): `--mp-lime`. Decorative gradient ingredient.

### Interactive
- **Focus Ring** (`#008ff8`): `--color-focus-ring` (alpha 0.5 dropped — spec accepts only 6-digit hex). The full ring is `0 0 0 3px rgba(0,143,248,0.5)`.
- **Focus Border** (`#006dca`): `--mp-focus-border`. Saturated focus outline color used when `inset 0 0 0 3px` style is applied.
- **Inset Focus** (`#181e15`): `inset 0 0 0 2px #181e15` is the brand's preferred keyboard-focus signature on links and buttons.

### Neutral Scale
- **Dark Grey** (`#6c6e79`): `--color-dark-grey` / `--mp-dark-grey`. Muted text, disabled-button color, secondary-tab inactive color.
- **Medium Grey** (`#d1d2d5`): `--mp-medium-grey`. Default 1px hairline border.
- **Light Grey** (`#f0f1f2`): `--mp-light-grey`. Quiet surface for table rows, expandable panel backgrounds.

### Surface & Borders
- **White** (`#ffffff`): default page surface and card surface.
- **Light Mint** (`#f7fbfa`): zone tint for "tools / resources" sections.
- **Medium Grey** (`#d1d2d5`): 1px hairline — the only border color in the system.

### Shadow Colors
- **Glass shadow**: `0 2px 12px 0 rgba(0,0,0,0.05)` (`--mp-shadow-glass`). The single canonical elevation rgba.
- **Active inset**: `inset 0 2px 0 #00000040` on pressed buttons — a subtle 25%-opacity black bevel that simulates a press without changing the bg.
- **Focus inset**: `inset 0 0 0 2px #181e15` on keyboard focus — uses the brand off-black, not pure black.

### Color Philosophy
The system runs on **one accent and three neutrals**. Lavender is the only saturated color allowed to appear at full strength, and it's earned: hero gradient, product gradient, button hover, table header. Everything else is a mint or grey wash. The decision to ship `#181e15` instead of pure `#000000` for headings, body, and CTAs is the warmth signature — it pulls the dark anchor toward sage-paper rather than pitch-black, which keeps the page feeling editorial rather than enterprise. The pastel ingredients (mint, light-mint, light-grey) carry the color load on whitespace; the dark anchor carries the contrast load on type and CTAs.

## 3. Typography Rules

### Font Family
- **Primary face**: `Lazzer, sans-serif` — set on `main-page`, the marketing surface root. Weight 500 is the workhorse; 600 is reserved for buttons/links/captions.
- **Variable**: `Lazzer VF` (weight axis `1..1800`) is loaded for fine-grained variable-weight control. Use it for animated weight transitions.
- **Numeric / data display**: `Factor A` and `Factor A Variable` (weight axis `100..900`) are loaded for stat counter numerals (the AI-Visibility-Index hero stats).
- **Legacy shell**: `Inter, sans-serif` is set on `body` and on the `.srf-` legacy header/footer wrappers. It's a fallback voice — only present in chrome.
- **Stylistic sets** (Factor A): `'frac' on` (`--srf-factor-a-frac`) for diagonal fractions, `'ss01' on` (`--srf-factor-a-funk-up-latin`) for funk-up Latin alts, `'ss03' on` (`--srf-factor-a-curly-arrows`) for curly arrows. Apply via the `.srf-factor-a-*` utility classes.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Features | Notes |
|---|---|---|---|---|---|---|---|
| display-hero | Lazzer | 84px | 500 | 0.9 | -0.02em | — | `.mp-hero__title` — desktop hero only |
| display-large | Lazzer | 64px | 500 | 1.1 | -0.04em | — | `h1` desktop; mobile collapses to 56px |
| section-heading | Lazzer | 48px | 500 | 1 | -0.04em | — | `h2` desktop / `.mp-promo-cards__title` |
| subheading-large | Lazzer | 32px | 500 | 1 | -0.04em | — | `h2` mobile (uppercase, max-width 15em) |
| subheading | Lazzer | 18px | 500 | 1.4 | -0.02em | — | `.mp-hero__subtitle` |
| body-large | Lazzer | 18px | 500 | 1.4 | -0.02em | — | `.srf-header__menu-item` mobile |
| body | Lazzer | 16px | 500 | 1.5 | -0.02em | — | `main-page` baseline |
| body-small | Lazzer | 14px | 500 | 1.4 | -0.28px | — | `.srf-footer`, header dropdowns |
| button | Lazzer | 16px | 600 | 1.2 | -0.32px | — | Primary CTA |
| button-small | Lazzer | 14px | 600 | 1.4 | -0.28px | — | Header inline buttons |
| link | Lazzer | 14px | 500 | 1.4 | -0.28px | — | Footer + dropdown links |
| caption | Lazzer | 12px | 600 | 1 | 0.02em | — | `.mp-toolkit__title` (uppercase eyebrow) |
| caption-small | Lazzer | 11px | 500 | 1 | 0em | — | Marquee / disclaimers |
| body-numeric | Factor A Variable | 16px | 400 | 1.5 | 0em | `'frac', 'ss01'` | Stat counters / data tables |
| fallback-sans | Inter | 16px | 400 | 24px | 0em | — | Legacy `.srf-` chrome (skip-to-content, header) |

### Principles
- **Lazzer at weight 500 is the body voice** — never weight 400 in marketing copy; weight 400 is the Inter fallback voice only.
- **Negative letter-spacing scales with size**: -0.02em on body (16-18px), -0.04em on display (48px+). The tighter tracking is the brand's premium-editorial signature.
- **Display sizes pack tight**: line-height 0.9 on the 84px hero, 1.0 on 32-48px headings. Never set display to `line-height: 1.4` or larger.
- **Caption is uppercase**: `.mp-toolkit__title` and section eyebrows use 12px weight 600 with `text-transform: uppercase` and `letter-spacing: 0.02em` (positive tracking, only at this size).
- **Factor A is for numerals only** — load it when stat counters, tables, or financial figures appear. Do not set body copy in Factor A.
- **Inter is legacy chrome only** — header (`.srf-layout__header`), footer (`.srf-footer`), and the skip-to-content button. New marketing components should pull from Lazzer.

## 4. Components

### Buttons

**Primary Black Pill** (`button-primary`)
- Background: `#181e15`
- Text: `#ffffff`
- Border: `#181e15`
- Padding: `16px 24px`
- Radius: `9999px` (canonical pill — `--mp-border-radius: 100px` resolves to a fully-rounded capsule)
- Font: 16px Lazzer weight 600, line-height 1.2, letter-spacing -0.32px
- Hover: `#b072ff` background (lavender-dark)
- Active: `#c190ff` background (lavender)
- Disabled: opacity 0.5, color `#6c6e79`
- Use: Primary CTA — "Sign Up", "Try Semrush One for Free", "Talk to Sales"

**Primary Hover** (`button-primary-hover`)
- Background: `#b072ff`
- Text: `#ffffff`
- Use: hover state of primary — note the bg flips to a saturated brand lavender, not a darkened black

**Primary Active** (`button-primary-active`)
- Background: `#c190ff`
- Use: pressed/active state — slightly lighter than hover for tactile feedback

**Secondary Outlined** (`button-secondary`)
- Background: `#ffffff`
- Text: `#181e15`
- Border: 1px `#181e15`
- Radius: `9999px`
- Padding: `16px 24px`
- Hover: `#dceeeb` background (mint wash)
- Use: secondary CTA — "Log In", "View Plans"

**Ghost** (`button-ghost`)
- Background: `transparent`
- Text: `#181e15`
- Border: none
- Radius: `9999px`
- Padding: `16px 24px`
- Use: tertiary action inside dense UI (header dropdown, dialog dismiss)

### Cards & Containers

**Glass Card** (`card`)
- Background: `#ffffff`
- Border: 1px `#d1d2d5`
- Radius: `5px` (the resources-section value; `var(--mp-card-border-radius)` resolves to 5px)
- Shadow: `0 2px 12px 0 rgba(0,0,0,0.05)` (`--mp-shadow-glass`)
- Padding: `32px 12px`
- Use: resource cards, testimonial cards, knowledge-base list items

**Promo Glass Panel**
- Background: `#ffffff`
- Border: 1px `#d1d2d5`
- Radius: `12px` (`--mp-border-radius` at desktop ≥1024px)
- Padding: `40px 40px 60px`
- Use: feature highlight panels, promo cards on homepage

### Inputs & Forms

**Text Input** (`input-text`)
- Background: `#ffffff`
- Text: `#181e15`
- Border: 1px `#d1d2d5`
- Radius: `6px`
- Padding: `0 6px` (height-driven layout — relies on parent height, not vertical padding)
- Focus border: `#008ff8` (full ring `0 0 0 3px rgba(0,143,248,0.5)`)
- Focus outline: `none` (replaced by box-shadow ring)
- Disabled: opacity 0.5

**Search Input (Pill)**
- Background: `#ffffff`
- Border: 1px `#d1d2d5`
- Radius: `30px` (mobile) / `100px` (desktop ≥768px) — `.mp-search__container --mp-border-radius`
- Padding: `0 16px`
- Use: hero search bar

### Badges / Tags / Pills

**Default Pill Badge** (`badge-default`)
- Background: `#dceeeb` (mint wash)
- Text: `#181e15`
- Border: none
- Radius: `9999px`
- Padding: `8px`
- Font: 12px Lazzer weight 600, line-height 1
- Hover: `transform: scale(1.2)` (bigification — the badge grows, no color change)
- Use: feature tags, "New" labels, language switcher chips

### Navigation

**Sticky Glass Header** (`nav-header`)
- Background: `#ffffff` (default) / `#dceeeb` (with `[variant=mint]` attr — product overview pages)
- Text: `#181e15`
- Border bottom: 1px `#d1d2d5` (when expanded)
- Backdrop filter: `blur(20px)`
- Height: `84px` desktop / `70px` mobile (`--header-height` responsive)
- Padding: `max(24px, (100% - 1440px + 48px)/2)` desktop / `16px` mobile
- Z-index: 500 (`--z-index-header`)

**Tabs**
- Background: `#ffffff`
- Color: `#181e15` (active) / `#6c6e79` (inactive)
- Radius: `16px`
- Padding: `32px 32px 52px` (panel) / `0` (label)
- Font: 14px weight 400 / 18px weight 500 / 14px weight 600 (3 size+weight pairs across panels)

### Decorative Elements

- **Hero gradient mesh**: a repeated SVG pattern (`/static/images/pattern-hero.svg`) layered on `--mp-hero-gradient`. The pattern adds subtle horizontal rays without breaking the mint→lavender→white drift.
- **Logo marquee**: `--mp-logos-gap: 44px` mobile / `12px` desktop; `--mp-logos-duration: 100s` mobile / `120s` desktop. Animation runs `0% → -50%` translateX (`--mp-logos-scroll-end: -50%`) for a continuous infinite scroll.
- **Stat counter arrow accents**: `--mp-stats-arrow-width` and `--mp-stats-arrow-height` scale per breakpoint and per-language (en/es/pt scale up; zh/ko/sv shrink). The arrow size moves from 34px (mobile) → 51px → 60px → 74px (desktop hero).
- **Focus inset signature**: `inset 0 0 0 2px #181e15` on links and buttons — the brand off-black inset is the keyboard-focus indicator across the whole surface.

## 5. Layout Principles

### Spacing System
Base unit **8px**. Scale: `4, 8, 12, 16, 24, 32, 48, 60`.
- `--mp-grid-margin`: `16px` mobile → `24px` (≥768px) → `32px` (≥1024px) — controls horizontal page gutter.
- `--mp-vertical-padding`: `60px` mobile → `120px` (≥1024px) — controls section vertical rhythm.
- `--mp-section-margin-top`: `32px` mobile → `60px` (≥1024px).

### Grid & Container
- **Max width**: `1440px` (`--mp-max-container-width`). The main marketing container is hard-capped — content above 1440px viewports gets symmetric whitespace, never stretched copy.
- **Hero pattern**: full-bleed gradient, content centered, `max-width: 12.5em` on title, `max-width: 540px` on subtitle. Hero video wrapper centers at `max-width: 1140px`.
- **Promo cards**: 6-column grid (`grid-column: 1/7`), title spanning full row, video/illustration following.
- **Toolkit grid**: 2-column `grid-template-columns: 1fr 64px` with title-area + button-area split.

### Whitespace Philosophy
Whitespace is the second-most-saturated thing on the page (after lavender). Section padding scales from 60px (mobile) to 120px (desktop), and `--mp-section-margin-top` adds another 60px gap between sibling sections. The brand favors **fewer, larger sections** over dense pages; an entire viewport-height block dedicated to a single hero claim is normal. Card padding is also generous (32px 12px on resources, 40px 40px 60px on promo panels).

### Border Radius Scale
- `0px` — none (button reset baseline, h1/h2 reset)
- `2px` — xs (legacy SVG strokes)
- `4px` — sm (table cells, small chips)
- `5px` — card (`--mp-card-border-radius`, the canonical card radius)
- `6px` — md (inputs, video wrappers `--mp-border-radius` mobile)
- `12px` — lg (`--mp-border-radius` desktop)
- `16px` — xl (tab panels)
- `9999px` — full (CTAs, search bar, pill badges; converted from `100px`)

## 6. Depth & Elevation

| Level | Treatment | Use |
|---|---|---|
| Flat | `box-shadow: none` | Default — body, sections, hero, headlines, copy blocks |
| Hairline | 1px solid `#d1d2d5` | Card borders, footer dividers, dropdown panel separators |
| Glass | `0 2px 12px 0 rgba(0,0,0,0.05)` (`--mp-shadow-glass`) | Sticky header on scroll, glass-card promo panels |
| Standard | `0 1px 12px rgba(25,27,35,0.15)` | Floating tooltips, dropdown menus |
| Pressed | `inset 0 2px 0 rgba(0,0,0,0.25)` | Active button state — interior bevel, no exterior change |
| Ring | `0 0 0 3px rgba(0,143,248,0.5)` | Default focus ring — exterior outset |
| Ring (inset) | `inset 0 0 0 2px #181e15` | Keyboard focus on links/buttons — interior brand-color inset |

### Shadow Philosophy
The system is intentionally **low-elevation**. Depth is communicated via border + surface contrast and subtle 5%-opacity glass shadows, not stacked drop shadows. The only shadow with measurable opacity (`0 1px 12px rgba(25,27,35,0.15)`) is reserved for floating dropdown panels — and even that uses `#191b23` instead of pure black to keep the system warm. The `inset 0 2px 0 #00000040` press state is the brand's tactile-feedback signature: pressed buttons sink visually without ever changing color.

## 7. Do's and Don'ts

✅ **Do**
- Set body and headlines in **Lazzer at weight 500**. Reserve weight 600 for buttons, links, eyebrows, and section captions.
- Use `#181e15` for headings and primary CTA fills — never pure `#000`. The slight green-tinted dark is the warmth signature.
- Apply `letter-spacing: -0.04em` on display sizes (48px+) and `-0.02em` on body. The negative tracking is non-negotiable on the marketing surface.
- Keep CTAs at `9999px` border-radius (pill). Every primary action — Sign Up, Log In, Talk to Sales — is fully rounded.
- Use `linear-gradient(180deg, #dceeeb 0%, #e8e1ff 75%, #ffffff 100%)` (`--mp-hero-gradient`) for any hero-scale brand presence.
- Reserve saturated lavender (`#c190ff`) for hover/active states and gradient anchors only — never as a body link or large fill.
- Use `inset 0 0 0 2px #181e15` for keyboard focus on links and buttons (not the default `#008ff8` outline).
- Set `Factor A Variable` on stat counters and tables — never on body copy.

❌ **Don't**
- Don't use **pure black `#000000`** for headings, body, or buttons — Semrush uses `#181e15` (off-black with green tint). Pure black breaks the warmth.
- Don't use **Inter for marketing copy** — Inter is reserved for the legacy `.srf-` shell (header, footer, skip-to-content). All `mp-` marketing components are Lazzer.
- Don't apply **positive letter-spacing on body or display** — only the 12px caption (`.mp-toolkit__title`) gets `+0.02em`. Body and display always go negative.
- Don't use **lavender (`#c190ff`) as a body link color or heading color** — lavender is brand presence (gradient, hover, active). Body links inherit `#181e15`.
- Don't reach for **rectangular CTAs** (radius 4-12px) — primary CTAs are pill (9999px). Small interior buttons (badge, nav item) can use 4-8px, but every "real" CTA is a capsule.
- Don't add **layered drop shadows** — the system uses only `0 2px 12px 0 rgba(0,0,0,0.05)` for glass containers and `0 1px 12px rgba(25,27,35,0.15)` for floating menus. Never stack three shadows.
- Don't use **mint (`#dceeeb`) as a CTA fill** — mint is a section background color and a badge wash. CTAs are off-black or outlined.
- Don't override the **84px hero size** with a smaller display value — the hero scale is part of the brand voice. Mobile auto-collapses via fluid typography; do not hard-cap below 56px.
- Don't apply **`box-shadow` to inputs by default** — inputs are flat with a 1px `#d1d2d5` border. The shadow ring (`0 0 0 3px rgba(0,143,248,0.5)`) appears only on focus.

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|---|---|---|
| Mobile | `< 768px` | `--header-height: 70px`, `--mp-grid-margin: 16px`, `--mp-vertical-padding: 60px`, hero title scales down, search radius 30px |
| Tablet | `≥ 768px` | `--mp-grid-margin: 24px`, search radius 100px (pill), logos-gap 12px, h1 64px, h2 48px |
| Desktop | `≥ 1024px` | `--header-height: 84px`, `--mp-grid-margin: 32px`, `--mp-vertical-padding: 120px`, `--mp-button-height: 60px`, `--mp-border-radius: 12px`, hero title 84px |
| Wide | `≥ 1440px` | `--mp-glass-padding: 12px` (was 6px), container reaches max-width 1440px |

### Touch Targets
- Buttons: minimum `48px` height mobile / `60px` desktop (`--mp-button-height`).
- Header profile button: `48px × 48px` square (header chrome).
- Tap target padding: `8px` minimum on links and small buttons.

### Collapsing Strategy
- **Hero title**: 84px → 56px (mobile fluid scale).
- **Section heading (h2)**: 48px → 32px (mobile uppercase).
- **Grid margin**: 32px → 24px → 16px (desktop → tablet → mobile).
- **Vertical padding**: 120px → 60px (desktop → mobile).
- **Header**: full menu desktop → hamburger + slide-in drawer mobile (`srf-header-2026:not([mobile-view=hidden])` activates mint surface).
- **Logo marquee gap**: 12px desktop → 44px mobile (mobile shows fewer logos with more breathing room).
- **Stat counter sizing**: number font-size scales 44px → 95px → 112px → 137px across mobile/tablet/desktop/active states; each language has its own scaling factor.

### Image Behavior
- Hero video: `aspect-ratio: 16/9`, `border-radius: 6px` mobile / `12px` desktop, `max-width: 1140px` desktop.
- Pattern hero (`pattern-hero.svg`): `repeat-x` horizontal at `2px calc(50% - 20px)` on tablet, `2px calc(50% - 100px)` on desktop.
- Promo card video: padded inset (`var(--mp-glass-padding)` 6px → 12px wide-screen) with rounded corners at `var(--mp-border-radius)`.

## 9. Agent Prompt Guide

### Quick Color Reference

```
- Primary CTA (background): Off-Black (#181e15)
- Primary CTA (text): White (#ffffff)
- CTA Hover: Lavender Dark (#b072ff)
- CTA Active: Lavender (#c190ff)
- Background (default): White (#ffffff)
- Background (brand presence): Mint→Lavender→White gradient
- Heading text: Off-Black (#181e15)
- Body text: Off-Black (#181e15)
- Muted text: Dark Grey (#6c6e79)
- Border (hairline): Medium Grey (#d1d2d5)
- Card surface: White (#ffffff)
- Tag/Pill background: Mint (#dceeeb)
- Focus ring (default): Sky Blue (#008ff8) at 0.5 alpha
- Focus inset (keyboard): Off-Black (#181e15) inset 2px
```

### Example Component Prompts

> "Create a hero section with `linear-gradient(180deg, #dceeeb 0%, #e8e1ff 75%, #ffffff 100%)` background, 84px Lazzer weight 500 headline in `#181e15` with `line-height: 0.9` and `letter-spacing: -0.04em`, max-width 12.5em centered, an 18px Lazzer weight 500 subtitle in `#181e15` with `letter-spacing: -0.02em` max-width 540px, and a single pill CTA — `#181e15` background, `#ffffff` text, 16px weight 600, padding 16px 24px, border-radius 9999px, hover background `#b072ff`."

> "Build a promo glass card on a white surface: 1px solid `#d1d2d5` border, 12px border-radius (desktop), 40px 40px 60px padding, `0 2px 12px 0 rgba(0,0,0,0.05)` shadow. Headline 48px Lazzer weight 500 line-height 1.0 letter-spacing -0.04em color `#181e15`. Body 16px Lazzer weight 500 line-height 1.5 color `#181e15`. Include a mint pill badge (background `#dceeeb`, 12px Lazzer weight 600, padding 8px, radius 9999px) above the headline."

> "Create a sticky glass nav header: 84px height, white background with `backdrop-filter: blur(20px)`, 1px solid `#d1d2d5` bottom border, padding `max(24px, (100% - 1440px + 48px)/2)` left/right, z-index 500. Logo on left, menu items in Lazzer 16px weight 600 with letter-spacing -0.32px and 16px 24px padding. Right side: `Log In` ghost button (transparent, `#181e15` text) and `Sign Up` primary pill (`#181e15` bg, `#ffffff` text, 9999px radius, 16px 24px padding)."

> "Build a mint-band testimonials section: `#dceeeb` full-bleed background, 60px (mobile) → 120px (desktop) vertical padding, 32px section heading in Lazzer weight 500 letter-spacing -0.04em line-height 1.0 uppercase max-width 15em color `#181e15`, then a 6-column grid of testimonial cards with 5px border-radius, white background, 1px `#d1d2d5` border, 32px 12px padding, `0 2px 12px 0 rgba(0,0,0,0.05)` shadow."

> "Create a stat counter row: 4 columns, each with a large numeral set in Factor A Variable, weight 400, font-size 80px desktop / 44px mobile, color `#181e15`. Below each numeral: a 14px Lazzer weight 500 label in `#6c6e79` with letter-spacing -0.28px and line-height 1.4. Active state expands the column with an animated arrow accent (60px wide, 63px tall) and bumps the numeral to 180px."

> "Build an outlined dark search bar: white background, 1px `#181e15` border, 100px border-radius, 60px height (desktop), 14-16px Lazzer placeholder color `#6c6e79`, an 18px input value color `#181e15`. On focus: replace outline with `0 0 0 3px rgba(0,143,248,0.5)` ring. The submit affordance is a `#181e15` pill button inset on the right."

### Iteration Guide
1. **Lazzer weight 500 is the default voice.** Do not switch to weight 400 for body — that's the Inter fallback for legacy chrome only. Weight 600 is reserved for buttons, links, captions, and section eyebrows.
2. **Negative letter-spacing is mandatory**: -0.02em on body and 16-18px UI text, -0.04em on display 32px+. The tracking math is part of the brand voice.
3. **Display headlines pack tight**: line-height 0.9 on the 84px hero, 1.0 on 32-48px h2 sections, 1.1 on 56-64px h1. Never go above 1.2 on display sizes.
4. **The pill is the CTA**: every primary action gets `border-radius: 9999px`. If you find yourself reaching for 4-12px on a CTA, you're styling a secondary control, not a CTA.
5. **`#181e15` is the dark anchor — never `#000000`**. The off-black warmth is the brand's quietest but most consistent signature. This applies to headings, body, button fills, and inset focus rings.
6. **Lavender is rationed**: full-saturation `#c190ff` only appears in `--mp-hero-gradient`, `--mp-product-gradient`, button hover/active, and the table-header background. Body links and headings stay `#181e15`.
7. **Shadow formula is `0 2px 12px 0 rgba(0,0,0,0.05)`** for glass containers and `0 1px 12px rgba(25,27,35,0.15)` for floating dropdowns. Don't stack shadows; the brand has no "elevated card" tier above glass.
8. **Spacing scale is base-8**: 8 / 16 / 24 / 32 / 48 / 60 / 120. Vertical section rhythm scales 60→120 across the mobile→desktop breakpoint; horizontal grid margin scales 16→24→32. Stick to these stops; do not introduce 28px or 36px.

## Agent Implementation Contract

**Primary goal.** Recreate Semrush as a warm off-black and lavender marketing system: Lazzer typography, pill CTAs, mint/lavender gradient ingredients, tight tracking, and soft glass containers. It should feel like brand analytics, not a generic purple SaaS app.

**Tailwind/shadcn conversion.** Map `--background` to `#ffffff`, `--foreground` to `#181e15`, `--primary` to `#181e15`, `--primary-foreground` to `#ffffff`, `--secondary` to `#c190ff`, `--accent` to `#18f0bf`, `--muted` to `#f0f1f2`, `--muted-foreground` to `#6c6e79`, `--border` to `#d1d2d5`, `--ring` to `#008ff8`, and `--radius` to `9999px` for CTAs. For cards, use softer 16px/24px radii and the captured low-alpha shadows.

**Responsive behavior.** Reduce display type aggressively on mobile but keep tight tracking and pill actions. Stack glass containers and preserve the 8px spacing ladder.

**Use.** Off-black instead of pure black, rationed lavender, mint/aqua gradient accents, Lazzer at weight 500, and pill CTAs.

**Avoid.** Overusing lavender as a primary fill, square CTAs, pure black, stacked shadows, and loose line-height on display text.

**Known gaps for agents.** This run is incomplete for render artifacts. The DESIGN.md is useful for agents, but `tokens.json`, `preview.html`, and `quality-score.json` still need backfill before gallery/render regression use.

---
<!-- migrated from apps/design/src/data/designs/semrush/DESIGN.md -->