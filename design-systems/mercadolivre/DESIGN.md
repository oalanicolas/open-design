# Mercado Livre

> Category: E-commerce
>
> Ecommerce Marketplace · Source Homepage. Compre produtos com Frete Grátis no mesmo dia no Mercado Livre Brasil. Encontre milhares de marcas e produtos a preços incríveis.

## Palette

- **primary:** `#3483fa`
- **secondary:** `#ffe600`
- **tertiary:** `#00a650`
- **neutral:** `#666666`
- **surface:** `#ffffff`
- **text:** `#1a1a1a`
- **text-muted:** `#737373`
- **border:** `#e6e6e6`
- **error:** `#f23d4f`
- **success:** `#00a650`
- **blue-600:** `#2968c8`
- **blue-700:** `#1f4e96`
- **blue-300:** `#4189e6`
- **blue-loud-hover:** `#1259c3`
- **yellow-brand:** `#ffe600`
- **green-success:** `#00a650`
- **red-error:** `#f23d4f`
- **orange-warning:** `#ff7733`

## Overview

Mercado Livre is the Andes Design System surface — Latin America's largest e-commerce, dressed in the optimistic, conversion-first language of marketplace retail. The brand pairs an unmistakable **#ffe600 yellow header** with an **action blue** (`#3483fa`) that drives every "Comprar", "Frete grátis", and call-to-action moment on the page. The visual tone is **polaris-friendly**: warm, dense, accessible, mobile-first, and biased toward speed and trust signals (free-shipping flags, install-buy buttons, savings badges) rather than glossy minimalism.

## Colors

The palette is built on the Andes color scale, namespaced under `--andes-color-*`. Each role below maps to the most-referenced ground-truth values in the CSS.

- **Primary (`#3483fa`)** — Andes blue-500. The single dominant interactive color (148 raw usages). All "loud" CTAs, links, focus rings, and hover-reveal underlines pull from this token. Hover collapses to `#2968c8` (blue-600, 139 usages); active to `#1f4e96` (blue-700, 15 usages); a darker hover `#1259c3` is used on the loud buttons specifically.
- **Secondary (`#ffe600`)** — Mercado Livre brand yellow. Reserved for the global header strip and selected promotional ribbons. NEVER used as a CTA fill — its job is brand recognition, not action.
- **Tertiary (`#00a650`)** — "Frete grátis" green. Used for shipping benefits, success snackbars, MELI+ benefits, and "guardado" state. Pairs with white text.
- **Neutral (`#666666`)** — Default mid-gray for icon strokes, search-icon resting state, and de-emphasized labels.
- **Surface (`#ffffff`)** — The dominant background. Cards, modals, popovers, and the page itself sit on white. There is no light-mode/dark-mode duality declared in CSS (`has_dark_mode: false`).
- **Text (`#1a1a1a`)** — Body and product-title color. The source uses `rgba(0,0,0,.9)` (13× on cards) which collapses to a near-black for spec-clean output. Always check contrast against `surface` and `gray-200` — both pass AAA.
- **Text-muted (`#737373`)** — Captions, helper text, "X vendidos" labels. Source uses `rgba(0,0,0,.55)`; the alpha is dropped per spec but the design intent is "55% black on white".
- **Border (`#e6e6e6`)** — Hairlines on cards and inputs. The source frequently uses `rgba(0,0,0,.1)` outlines, but the most stable solid hex equivalent is `#e6e6e6` (14 raw usages).
- **Error (`#f23d4f`)** — Form-validation red, "Liquidação" badge fill, urgency callouts. Subtle red `#ff5a5f` exists as a secondary clearance variant.
- **Success (`#00a650`)** — Same as `tertiary` (the brand collapses these intents into one token in source).

**Extended named tokens** (`blue-600`, `blue-700`, `blue-300`, `gray-100`–`700`, `yellow-brand`, `green-success`, `red-error`, `orange-warning`, `pink-clearance`, `gold-mlpoints`, `blue-loud-hover`) carry the actual scale used by Andes. When implementing a component, prefer the named token over the semantic slot if you need state (hover/active) or deal-specific accents (orange `#ff7733` for promotions, gold `#a47b2e` for MELI+ points).

**On alpha:** the source heavily uses RGBA for hover/focus halos and translucent overlays. The frontmatter emits only solid hex per `@google/design.md` lint, but in production, depth layers should re-introduce alpha — see `## Elevation & Depth`.

## Typography

A single typeface — **Proxima Nova** — carries the entire system, served from `http2.mlstatic.com/ui/webfonts/v3.0.0/` and `v4.2.0/` in five weights: 300 (light), 400 (regular), 600 (semibold), 700 (bold), 800 (extra-bold). The fallback chain is `-apple-system, Roboto, Helvetica Neue, Arial, sans-serif`. A separate **`navigation`** icon-font (EOT/WOFF2 from the `ml-web-navigation` bundle) ships glyphs for the global navbar — treat it as Andes' equivalent of a Material Icons drop, never as a body face.

Hierarchy is dense and conversion-tuned. Product cards are the smallest legible unit, so the system biases toward 14px body and 12px metadata, with 20px and 24px reserved for section titles and hero deal banners.

- **`h1`** (28px / 600) — page-level hero, product detail title, "Hot Sale" landing.
- **`h2`** (24px / 600) — homepage section breaks ("Ofertas do dia", "Recommended").
- **`h3`** (20px / 600) — card-cluster titles, modal headlines.
- **`h4`** (18px / 600) — Search input rest size and dialog-step titles.
- **`body-lg`** (16px / 400) — Card primary copy, expanded product names.
- **`body-md`** (14px / 400) — DEFAULT for the entire surface. Buttons, links, list items, prices.
- **`body-sm`** (12px / 400) — Captions, "X vendidos", micro-metadata, badges.
- **`label`** (12px / 600) — Small uppercase tags, "FRETE GRÁTIS", urgency labels.

Number-heavy contexts (price, quantity, ratings) inherit Proxima Nova; the system has **no dedicated mono face** — `mono` is documented above as a fallback contract for tabular data and may be implemented with `Roboto, monospace` if your context requires column alignment.

## Layout

The grid stretches across a `1200px` container max-width (15 declarations — the canonical desktop measure), narrowing to `1180px` and `1140px` on mid-range devices. Major breakpoints are `768px` (tablet), `1024px` (small desktop), `1180px` / `1200px` (full grid), and `1600px` (ultra-wide).

The spacing scale is octave-based: `4 → 8 → 16 → 24 → 40`. Inline-padding on cards is most commonly `16px`; section padding on home is `24px–40px`; inter-card gaps default to `8px–16px`. Unusual values (`13px 16px` for buttons, `0 .3333333333em` for badges) reflect Andes' habit of using `em`-based intra-component padding so badges and tags scale with the surrounding text.

**Radius** philosophy is gently rounded, never pill:
- `0px` for inline-flat surfaces (image edges, full-bleed gradients).
- `3px` for inputs (search bar, form fields).
- `5px` for buttons (the primary CTA radius — softer than a card, sharper than a modal).
- `6px` for cards (the dominant value, 11 usages).
- `9999px` for circular badges (notification dots, avatar masks — `50%` collapsed to spec-clean px).

## Components

### Button

The component matrix discovers **four BEM variants** — `loud`, `quiet`, `mute`, plus search-specific subclasses (`header`, `search-btn`, `search-close-btn`, `header-lite-supply`). The `loud` variant is the primary CTA and the source of `preview_tokens.button_primary_*`.

- **Loud (primary)** — fill `#3483fa`, text `#ffffff`, hover fill `#1259c3` (or `#2968c8` via Andes scale), active fill `#1f4e96`. Border-radius `5px`, font-weight `600`, font-size `14px`, padding `13px 16px`. Used for "Comprar agora", "Adicionar ao carrinho", "Continuar".
- **Quiet (secondary)** — fill `rgba(65,137,230,.15)` (light-blue tint), text `#3483fa`. Same dimensions as loud. Used for paired secondary actions.
- **Mute (tertiary)** — fill `transparent`, text `#3483fa`. Used inside cards and toolbars where chrome must disappear.
- **Search button (header)** — sits inside the search bar, no fill (`rgba(0,0,0,0)`), `#666` icon-color, `22px` icon-font size, distinctive right-only radius `0 2px 2px 0`.

Disabled state collapses fill to `rgba(0,0,0,.1)` and text to `rgba(0,0,0,.25)` — see `## Don'ts` for the alpha discussion.

### Card

The Andes card is the system's workhorse. Default profile: `background-color: #ffffff`, `border-radius: 6px`, `box-shadow: 0 1px 2px 0 rgba(0,0,0,.12)` (7 usages — the canonical resting elevation). On hover it lifts to `0 7px 11px 0 rgba(0,0,0,.1), 0 2px 4px 0 rgba(0,0,0,.1)`; recommendation cards swap to `0 8px 16px 0 rgba(0,0,0,.1)`. Padding tracks density — `16px` for compact cards, `24px–40px` for hero/marketing cards. A `grid-anchor` variant carries the focus-visible halo used across linked cards. Card titles default to `font-weight: 600`, `font-size: 16px`.

A "free-shipping" promo card variant flips `background-color: #00a650` with white text — that is the only context in which green appears as a fill instead of an accent.

### Input

Search and form inputs default to `border-radius: 3px`, `font-size: 18px`, `padding: 0` (Andes collapses padding to its outer chrome), `color: rgba(0,0,0,.55)` for placeholder, transparent background. Focus produces no ring on the input itself — the surrounding `andes-form-control` element receives the multi-layer halo (see `## Focus & Accessibility`). Input has detected states `default, hover, focus, focus-within, focus-visible`.

### Badge / Tag

Badges run on **circular geometry** (`border-radius: 50%` collapsed to `9999px`) for notification dots, and **rounded-rect** for promotion tags. Default font-size `12px`, font-weight `600`, padding `0 .3333333333em` (so the pill scales with surrounding text). Variants: `pill`, `dot`, `notification`, `accent`. Promo color rotation: yellow `#ffe600`, red `#f23d4f`, orange `#ff7733`, green `#00a650`, gold `#a47b2e`.

### Link

Links are `#3483fa` resting, `#2968c8` hover (with a 200ms color transition), `#1f4e96` active. Default weight is `600` — heavier than body — and font-size matches the surrounding context (most often 14px). Visited links are NOT styled distinctly (Andes does not differentiate, by design — every link is "fresh").

### Nav

The global navbar is a **yellow strip** (`background-color: #ffe600`) with `rgba(0,0,0,.9)` text. It is the visual anchor of the brand: fixed-position on desktop, collapsing to a sticky toolbar on mobile. The icon font `navigation` provides the cart, account, and category glyphs. Header buttons inherit `padding: 20px` (logo block) or `0 10px` (utility actions) and disable hover lift (`box-shadow: none, cursor: default` for the brand block).

### Tab

Tabs detected with default font-size `14px`, font-weight `600`, padding `8px 0`. Selected state pulls `color: #3483fa` with a 2px bottom-border underline; unselected state is `#737373`. There is no pill or filled tab variant — emphasis is via underline + weight only.

### Tooltip / Modal / Alert

`tooltip` z-index is `12000` (the stack ceiling); `modal` is `1001`; toast/snackbar is `1022`. Modals use `0 -1px 30px 0 rgba(0,0,0,.2), 0 2px 3px 0 rgba(0,0,0,.1)` for their floating shadow — the only multi-layer shadow in the system. Snackbars animate in with `cubic-bezier(0.15,0,0.05,1)` (the canonical Andes motion curve).

## Elevation & Depth

The system runs on a **three-step elevation ladder**:

1. **Resting** — `0 1px 2px 0 rgba(0,0,0,.12)` (cards, persistent surfaces).
2. **Hover/lifted** — `0 7px 11px 0 rgba(0,0,0,.1), 0 2px 4px 0 rgba(0,0,0,.1)` or `0 8px 16px 0 rgba(0,0,0,.1)` (interactive cards).
3. **Floating** — `0 -1px 30px 0 rgba(0,0,0,.2), 0 2px 3px 0 rgba(0,0,0,.1)` (modals, action sheets).

Although the frontmatter emits only solid hex, **shadows are intrinsically alpha-based** in this system — alpha values `.1, .12, .2, .3` carry the entire shadow vocabulary. The system has **no glassmorphism** (`backdrop-filter` is absent — `has_backdrop_blur: false`). Depth is communicated via shadow + outline + surface contrast, not blur.

## Focus & Accessibility

The Andes focus ring is unmistakable and **layered**: `0 0 0 2px #fff, 0 0 0 3px var(--andes-color-blue-600,#2968c8), 0 0 0 5px var(--andes-color-blue-300,rgba(65,137,230,.3))` — a white spacer, a solid 1px `#2968c8` ring, and a translucent `rgba(65,137,230,.3)` outer halo. It appears 79 times in the CSS and 18 inset variants for inverted surfaces. NEVER replace it with `outline: 1.5px solid #3483fa` (which exists only as the focus-ring DOCS default — production uses the 3-stack box-shadow).

The focus halo respects `prefers-reduced-motion` — most state transitions disable themselves under reduced-motion, but the focus ring itself is always rendered (no transition).

## Motion

Durations cluster around `200ms` (16 uses) and `300ms` (14 uses) for small UI transitions, with `1s–3s` reserved for keyframe animations (button spinner, snackbar entrance, page-viewer dot rotation). The signature easing is `cubic-bezier(0.15, 0, 0.05, 1)` (10 usages — Andes' "snappy decelerate"), supplemented by `cubic-bezier(0, 0, 0.3, 1.5)` for a gentle overshoot on entrance animations and standard `ease-in-out` for color tweens. Twenty-plus named keyframes are declared (`andes-snackbar-show`, `translateInButtonSpinner`, `andes-pi-circular-rotate`, `modal-translate-in`) — they are the **vocabulary** of system motion. When adding new animation, name it within this convention (`andes-{component}-{action}`) rather than inventing a new curve.

## Don'ts

- **Don't add backdrop-blur** — the visual language relies on solid surfaces and hairline shadows. Glassmorphism would break with the dense card grid.
- **Don't use `#ffe600` as a button fill** — yellow is the brand-header anchor only. CTAs are always Andes blue.
- **Don't replace the layered focus ring** with a single outline. The 3-stack `#fff → #2968c8 → rgba(65,137,230,.3)` halo is the system's accessibility signature.
- **Don't introduce a dark theme** without explicit brand approval — `has_dark_mode: false` and the source contains no `[data-theme="dark"]` selector. Inverting surfaces would require re-deriving every alpha shadow against a dark base.
- **Don't pill the buttons** — radius is `5px`, not `9999px`. Mercado Livre buttons are softly rounded rectangles; pill geometry is reserved for tags and notification dots.
- **Don't introduce visited-link styling** — links remain `#3483fa` regardless of `:visited`. The system reads as "everything is current".
- **Don't use a serif or display face** — Proxima Nova carries the entire hierarchy. The optional `Roboto` fallback exists for system-font situations only.
- **Don't drop alpha when implementing shadows** — the lint-clean frontmatter shows 6-digit hex, but in code, alpha-on-rgba is what gives the system its sense of depth. Re-introduce `rgba(0,0,0,.12)` etc. when authoring components.

## Agent Implementation Contract

**Primary goal.** Recreate Andes/Mercado Livre as a marketplace utility system: white canvas, blue CTAs, yellow brand header, Proxima Nova, 5px controls, layered focus rings, and dense product-card rhythm. Yellow is brand presence, not action.

**Tailwind/shadcn conversion.** Map `--background` to `#ffffff`, `--foreground` to `#1a1a1a`, `--primary` to `#3483fa`, `--primary-foreground` to `#ffffff`, `--secondary` to `#ffe600`, `--accent` to `#00a650`, `--muted` to `#f5f5f5`, `--muted-foreground` to `#737373`, `--border` to `#e6e6e6`, `--ring` to `#2968c8`, and `--radius` to `0.3125rem`. Override shadcn focus rings with the Andes three-layer ring and keep button hover at the darker Andes blue.

**Responsive behavior.** Product/card grids collapse to one or two columns while retaining price hierarchy, shipping badges, and blue action affordance. Do not create a dark mode; this system is light-only.

**Use.** Blue for CTAs and links, yellow for header/brand, green for positive commerce signals, Proxima Nova, solid cards, and alpha shadows.

**Avoid.** Yellow buttons, pill CTAs, dark themes, serif/display fonts, glass blur, and replacing the focus halo with a simple outline.

**Known gaps for agents.** Marketplace-specific product imagery, price formatting edge cases, and full Andes component taxonomy are not completely represented. Use the captured components as a faithful sample, not the whole Andes library.

---
<!-- migrated from apps/design/src/data/designs/mercadolivre/DESIGN.md -->