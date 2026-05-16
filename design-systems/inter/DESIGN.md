# Inter

> Category: Fintech
>
> Banco digital brasileiro com conta, cartão, investimentos e marketplace.

## Palette

- **primary:** `#ff7a00`
- **secondary:** `#194a69`
- **tertiary:** `#ea7100`
- **neutral:** `#f5f6fa`
- **surface:** `#ffffff`
- **text:** `#161616`
- **text-muted:** `#6a6c72`
- **border:** `#dedfe4`
- **error:** `#f56a50`
- **success:** `#00aa4f`
- **warning:** `#ffc700`
- **info:** `#0277bd`
- **orange-100:** `#fff2e7`
- **orange-200:** `#ffdab7`
- **orange-300:** `#ffb46e`
- **orange-400:** `#ff9d42`
- **orange-500:** `#ff7a00`
- **primary-100:** `#f1f6f9`

## Overview

Inter is the digital banking super-app for Brazil — its visual language is optimistic, friendly, and pragmatic. The system pairs a high-energy orange (`#ff7a00`) with calm neutrals and rounded geometry to make a financial product feel approachable rather than austere. Components are flat-with-light-shadow: rounded 8 px corners, generous white surfaces, and a single dominant CTA color drive the e-commerce-style "polaris-friendly" cadence.

## Colors

The palette is built around a single hero orange and a deep navy support, with five-step ramps for every accent:

- **Primary (`#ff7a00`, `--orange500`)** — Inter's brand orange. Drives every primary CTA, link emphasis, focus halo (`rgba(255,122,0,0.5)` ring), and `--highlight-color` resolution on the public site. The hover step is `#e66e00` and the pressed step is `#d16500`.
- **Secondary (`#194a69`, `--primary500`)** — A deep teal-navy used as the institutional anchor (default `:root` primary). It rarely fills CTAs on the public homepage but appears in dashboards, executive surfaces, and brand lockups.
- **Tertiary (`#ea7100`, `--primary500` under `theme~=pf`)** — The Pessoa Física (retail) sub-theme primary, also reflected in the `<meta name="theme-color">`. Use it when targeting the consumer banking product surface specifically.
- **Neutrals (gray-100 → gray-500)** — A six-step ramp from `#f5f6fa` (chip / quiet surface) through `#dedfe4` (border) and `#6a6c72` (muted text) down to `#161616` (body text). All neutrals are tuned slightly cool to keep the orange vibrant.
- **Status** — `success #00aa4f`, `error #f56a50`, `warning #ffc700`, `info #0277bd` (raspberry alias). Status colors carry a 100-step subtle background pair for inline messaging.
- **Auxiliary "fruit" palette** — Strawberry, pitaya, grape, mirtilo, raspberry, avocado, lime, pear, toranja, coconut, turquoise — each in 100/200/300/400/500. These power data viz, category badges, and merchant tags. They are *intentionally not* required for product chrome.
- **Brand expressives** — `sand #fdf8ee`, `graphite #3c3331`, `clay-orange #943d15`, `dark-orange #72370e`, `light-orange #ffca96` plus a small "candy" set (`yellow`, `pink`, `green`, `blue`) used in marketing illustrations.

Inter ships translucent overlay tokens (`--dark-opacity100..500` at 8/16/48/64/80% black, plus `--light-opacity100..500`). The Google `design.md` lint rejects 8-digit hex / rgba, so those overlays are documented here in prose rather than emitted as frontmatter colors. Apply them via `rgba()` against `#161616` (dark) or `#f5f6fa` (light).

The site declares a multi-theme architecture (`:root`, `:root[theme~=pf]`, `:root[theme~=pj]`, `:root[theme~=id]`, `:root[theme~=wm]`, `:root[theme=ia]`, `:root[theme~=dark]`). The `id` (Inter Digital, public site) theme aliases primary onto orange — that is the canonical face of the brand.

## Typography

Inter pairs three families:

- **Sora** (display, weights 300–800, Google Fonts) — All headings (`h1`–`h4`). Geometric, slightly futuristic, ideal for short hero phrases like "Simplifica a vida."
- **Inter** (body, weights 300–800, Google Fonts) — All body copy, labels, captions, and component text. Optimized for screen legibility at 14 px and 16 px.
- **Citrina** (display reserve, weights 400/500, self-hosted woff2) — Inter's proprietary brand serif/display face. Reserved for editorial moments, brand campaigns, and the occasional anchor headline. Loaded from `static.bancointer.com.br/fonts/`.
- **System mono** (`SFMono-Regular, Menlo, Monaco, Consolas, …`) — Inherited from Bootstrap base; used only inside code/numeric runs (account numbers, copy-blocks).

Hierarchy convention: Sora 700 for hero (`h1` ~40 px / `h2` ~32 px), Sora 600 for section heads (`h3` ~24 px / `h4` ~18 px), Inter 400 for body, Inter 600 for labels and button text. Card titles run Inter 700 at 14 px against muted-gray `#6a6c72` body copy at the same size — a deliberately tight rhythm that keeps cards information-dense without feeling busy. Citrina is allowed for one moment per page, never as default body.

The base body size is 16 px (`--bs-body-font-size: 1rem`) with 1.5 line-height (`--bs-body-line-height`). The system makes heavy use of 14 px / 12 px / 10 px for UI text, supporting compact dashboards and mobile-first layouts.

## Layout

Spacing follows a **4 px base grid** with the canonical steps emitted in the frontmatter (4 / 8 / 16 / 24 / 32 / 48). Card interiors prefer 24 px padding; tooltips and chips prefer 16 px; small badges/tags fall to 8 px. Section gaps in the marketing surface tend toward 48 px–96 px to let the orange CTA "breathe" against white.

Radii follow the documented `--radiiXsm/Sm/Md/Lg/Xlg` scale (2 / 4 / 8 / 16 / 24 px). The dominant value is **8 px** — buttons, cards, inputs all default there. A pill variant (`50px` / `--bs-border-radius-pill: 50rem`, normalized to `9999px` for spec compliance) is reserved for chips, progress bars, and the "rounded" button modifier. Cards occasionally take 16 px or 40 px for hero surfaces. There is no harsh `0px` corner anywhere in product chrome — Bootstrap's reset (`button{border-radius:0}`) is overridden everywhere.

Breakpoints (most-used → least): 768 px (sm/md split), 992 px (md/lg), 1200 px (lg/xl), 1600 px (xxl), with 576 px and 320 px as small-mobile floors. Grid is fluid `container` based on the inherited Bootstrap 5 layer, but hero sections and product cards are routinely full-bleed.

Z-index uses three tiers: `100` (minimum), `500` (medium / sticky), `1000` (maximum / modals).

## Components

### Button
- **Default radius:** 8 px (most common — 9 of 21 declarations). Variants: `.rounded` → 50 px (pill), `.btn-lg` → `.3rem`, `.btn-sm` → `.2rem`.
- **Primary (orange):** background `#ff7a00`, text `#ffffff`, font-weight 600, font-size 14 px. Hover background `#e66e00`, pressed `#d16500`, disabled `opacity .65` keeping fill. Focus outline is `2px solid #ff7a00` plus a `0 0 0 .2rem rgba(255,122,0,.5)` halo.
- **Secondary (`white-hover-black`):** background `#ffffff` → hover `#ececec`, text `#161616` → `#212529`. Used for inverse contexts (over orange hero panels) or as a quieter peer to the primary CTA.
- **Tertiary (link):** orange text `#ff7a00`, transparent background, no border — promoted in body copy and inline navigation cues.
- **Variants detected:** `check`, `link`, `sm`, `lg`, `rounded`, `rounded-2`, `rounded-3`, `orange`, `white-hover-black`, `orange--extra` — Inter offers a multi-variant button system; default to `orange` for primary CTAs and `white-hover-black` for inverse surfaces.

### Card
- **Default radius:** 8 px (3 of 7 declarations; 16 px also common for hero / product cards).
- **Surface:** `#ffffff` (most common, 6 of 10). Tonal alternates: `#f5f5f5` and `#f6f6f5` for nested cards.
- **Padding:** 24 px (most common). Body color `#6a6c72` at 14 px; titles run 700-weight at 14 px.
- **Elevation:** `box-shadow: 0 2px 8px hsla(0,0%,9%,.08)` at rest. On hover, lifts via `translateY(-2px)` and deepens to `0 4px 16px hsla(0,0%,9%,.12)`. On active, returns to `translateY(0)`.
- **Focus-visible:** `2px solid #ff7a00` outline at `2px` offset — the orange brand color reused as a single accessible focus signal.

### Input
- **Default radius:** 8 px (4 of 12 declarations).
- **Surface:** `#f5f5f5` (most common quiet fill); white `#ffffff` is the alternate for cards-on-cards.
- **Padding:** `12px 16px` is the canonical sized form; smaller inline inputs collapse to `0` padding with parent gutter handling spacing.
- **Text color:** `#161616` (active), placeholder `rgba(0,0,0,.3)` or `#b6b7bb`.
- **Checked state (radios/checkboxes):** orange fill `#ff8700` with white check-mark glyph; matches the brand-orange CTA logic.
- **Focus:** `outline: none` paired with the same `#ff7a00` halo as buttons.

### Badge / Chip / Tag
- **Pill radius default** (`var(--bs-border-radius-pill)` → `9999px`); `40px` for explicit `.badge` variants.
- **Tag system** carries dual swatches per status (`tag-{color}-background-{dark|light}-color`), so a "warning" chip can be `--alert500` on dark theme or `--alert100` on light theme automatically.
- **Counter badge:** circular (`50%`), `#ffffff` over the brand orange, with `0 3px 11px 0 rgba(0,0,0,.1)` lift.
- **Chip height:** 30 px, padding `0 16px`, label 10 px Inter — designed for filter rails and dense category navigation.

### Link
- **Default:** `#ff7a00` (orange) for in-content links; inline `inherit` color for navigation breadcrumbs.
- **Hover:** opacity `.6` with `transform: var(--bs-icon-link-transform, translate3d(.25em, 0, 0))` for icon-links — a small horizontal nudge that is one of the system's signature micro-interactions.
- **Variants:** `primary`, `secondary`, `success`, `info`, `warning`, `danger` colored ramps via Bootstrap link emphasis tokens.

### Navigation / Tab
- Top nav is white-on-orange or orange-on-white depending on context, with hover decay to `opacity: .9`. Tabs share the `--tab-panel-border-color: transparent` rule, meaning underline indicators carry the entire active-state semantic — keep underline weight thick (≥ 2 px) and tinted `--orange500`.

### Tooltip
- Background `--gray500` (`#161616`), white text, radius `--radiiMd` (8 px), padding 16 px, max-width 248 px, arrow tip 2 px corner. Action text inside the tooltip uses `--primary500`.

### Coverage notes
- **No glassmorphism / no `backdrop-filter`:** the system relies on solid surfaces and subtle shadows, not blur layering. Don't introduce frosted-glass effects.
- **Single-color CTA:** there is exactly one heroed action color (orange). Don't introduce a competing hero. Emphasis between actions is communicated through `orange` vs. `white-hover-black` variants and placement, not through introducing a second saturated color.
- **No icon-font dependency for product UI:** the page references a `revicons` data-URI font for legacy icon glyphs (review widgets, partner integrations only). New components should use the SVG icon library, not glyph fonts.
- **Multi-theme switching is intentional:** `:root[theme~=pf|pj|id|wm]` and `[theme=ia]` rotate the primary ramp without touching neutrals. If you build a new product surface inside Inter, choose your theme attribute and inherit — do not redeclare ramps.
- **Dark mode exists but is product-internal:** `:root[theme~=dark]` declares its own gray ramp (`#252628 → #f0f1f6`). The public marketing surface is light-only; only dashboard / app surfaces opt into dark.

## Don'ts

- Don't add layered shadows. The system is intentionally low-elevation: `0 2px 8px` rest, `0 4px 16px` hover, nothing heavier in product chrome.
- Don't add `backdrop-filter: blur(...)`. The visual language is solid surface + subtle shadow, not glass.
- Don't introduce a second hero color. Orange is the single CTA primary; navy and graphite are support, not peers.
- Don't ship 0-radius corners in product chrome. The 8 px floor is non-negotiable for buttons, cards, and inputs.
- Don't use Citrina as default body. It is a hero/editorial face; one moment per page maximum.
- Don't use the `revicons` glyph font for new components — it is a legacy review-widget asset.
- Don't redeclare the auxiliary fruit ramps inside product surfaces; reuse the existing `--auxiliary-{flavor}-{100..500}` tokens for badges and category color so that theme switching propagates correctly.
- Don't bypass the `theme~=` attribute for sub-brand variation; declare the theme on the document root and let primary/secondary cascade.

## Agent Implementation Contract

**Primary goal.** Recreate Inter as a Brazilian financial product system: white app surfaces, orange action color, navy support, 8px rounded controls, low elevation, and explicit multi-theme support. It should feel like disciplined banking, not crypto or generic fintech.

**Tailwind/shadcn conversion.** Map `--background` to `#ffffff`, `--foreground` to `#161616`, `--primary` to `#ff7a00`, `--primary-foreground` to `#ffffff`, `--secondary` to `#194a69`, `--accent` to `#ea7100`, `--muted` to `#f5f6fa`, `--muted-foreground` to `#6a6c72`, `--border` to `#dedfe4`, `--ring` to `#ff7a00`, and `--radius` to `0.5rem`. For shadcn, keep default buttons rectangular-rounded and reserve Citrina/display moments for hero copy only.

**Responsive behavior.** Keep product chrome simple on mobile: one-column cards, 24px internal rhythm, and one orange CTA per view. Use theme attributes for PF/PJ/dark variation instead of overriding individual components.

**Use.** Orange as the single hero CTA, navy as support/link structure, low shadows, clear form controls, and the declared theme cascade.

**Avoid.** Competing CTA colors, pill-only buttons, heavy elevation, glass blur, and decorative auxiliary color ramps in routine product UI.

**Known gaps for agents.** Sub-brand themes rotate primary/secondary identity. If a generated page targets a specific Inter business line, set the root theme first, then derive tokens from it.

---
<!-- migrated from apps/design/src/data/designs/inter/DESIGN.md -->