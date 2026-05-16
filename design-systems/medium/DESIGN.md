# Medium

> Category: Digital Product
>
> Medium design extracted from public web surfaces.

## Palette

- **primary:** `#1a8917`
- **secondary:** `#191919`
- **tertiary:** `#156d12`
- **neutral:** `#6b6b6b`
- **surface:** `#ffffff`
- **text:** `#242424`
- **text-muted:** `#6b6b6b`
- **border:** `#242424`
- **error:** `#c41a16`
- **success:** `#1a8917`
- **cream:** `#f7f4ed`
- **near-black:** `#191919`
- **hover-black:** `#000000`

## Overview

Medium is a reading-and-writing platform whose design system reads like a quietly-confident editorial product: warm cream paper, near-black ink, and one assertive green accent that lights up every call to action. The visual voice is optimistic and community-polished — generous typographic scale paired with pill-shaped buttons, an unmistakable invitation to lean in and read.

## Colors

The palette is a four-note chord. **Primary green `#1a8917`** is Medium's signature — it is the green of "Start reading" and "Get started," the only chromatic note in an otherwise monochrome page. **Secondary `#191919`** (the near-black `rgba(25,25,25,1)` from `.ct`) carries authority CTAs like "Sign in" and "Write" without competing with the green. **Tertiary `#156d12`** is the hover destination of the primary green — a half-shade darker, signalling "you are about to commit" without changing hue.

Neutrals are intentionally narrow. **Text `#242424`** is a single off-black used for body copy, hairline borders, and SVG fills (`fill:#242424`). **Text-muted `#6b6b6b`** carries footer copy and disabled states (`.by:disabled`, `.fb`). The reading surface is split between **white `#ffffff`** for chrome and the warm **cream `#f7f4ed`** that wraps the article hero — the latter is the cue that turns the page from "homepage" into "reading room."

Borders are explicit and one-pixel: `border-bottom:solid 1px #242424` for the topbar divider, `border-top:1px solid #242424` for the footer rule. There is no use of CSS custom properties for color tokens — Medium ships values literally inside atomic utility classes, which means the brand-mark green appears as `#1A8917` in the stylesheet rather than as `var(--brand-primary)`. **Error `#c41a16`** is the only red present in the regex token sweep and is inferred as the destructive role; **success** intentionally collapses onto the primary green, since Medium reuses the brand accent for affirmative confirmation.

`error` and `success` slots emit their inferred hex without alpha; the spec accepts only 6-digit hex, so any rgba/8-digit traces from the broader sweep are dropped before serialisation.

## Typography

Three typefaces, three jobs. **`gt-super`** (Georgia fallback, weight 400, serif) is the editorial display face — it carries the homepage's "Human stories & ideas" at 70px / 74px with a tight `-0.05em` letter-spacing. It only ships at one weight, by design: display headlines speak once and clearly. **`charter`** (Georgia fallback, weights 400 and 700, regular and italic) is the article-body face — the typeface readers actually live in for ten minutes at a time. **`sohne`** (Helvetica Neue fallback, weights 400/500/700) is the UI face — navigation, buttons, footer, captions, every interactive label.

Hierarchy reads top-down: H1 at 70/74 in gt-super for hero display; H2 at 22/28 in sohne for section headings; H3 at 16/24 for sub-sections; body-large at 22/28 in charter for article reading; body-md at 14/20 in sohne for UI; body-sm at 13/20 for footer fine print; labels at 14/20 weight 500 for buttons. **`source-code-pro`** ships as the monospace face for inline code blocks. The supporting `fell`, `noe`, and `opendyslexic` faces in the @font-face manifest are reading-room options Medium offers individual readers, not part of the chrome system. **`medium-content-sans-serif-font`** is the brand-named system stack used as the safe-fallback default body in `.a`.

## Layout

Spacing follows an 8-point rhythm with a generous outer scale. `xs 8px` is the vertical padding inside CTAs (`.cr` and `.ek` both lead with `8px`); `sm 16px` and `xl 20px` are the horizontal CTA paddings; `md 24px` is the section gutter (`margin:0 24px`, `padding:24px 0`); `lg 48px` is the heading-to-subhead block gap (`.ec{margin-bottom:48px}`); `xl 64px` is the outermost container padding pulled from the `0 64px` token. Page width caps at 1192px (`max-width:1192px`), and the topbar holds at 75px tall with a 25px vertical padding ring.

Radius philosophy is binary. Most surfaces — cards, inputs, the cream reading frame — are flat-edged at `0px`; the regex sweep returns only two non-zero radii (`50%` for circular avatars, `99em` for pill CTAs). The pill is the only soft shape on the page and is therefore disproportionately legible: any rounded element on Medium is, by definition, a button. The `99em` value normalises to `9999px` for spec compliance without functional change.

Grid patterns are flex-based. The topbar uses `display:flex; align-items:center; justify-content:center` with horizontal flow; the hero column-stacks via `flex-direction:column`; transitions are uniformly `300ms linear` on background-color and color (`.ba`, `.bb button`).

## Components

**Buttons** are the most opinionated atom. They come in two shapes that share a chassis (pill `border-radius:9999px`, `1px` border, `display:inline-block`, `cursor:pointer`, no text-decoration, `300ms` background/color transition, opacity-based disabled state, `box-sizing:border-box`):

- *Primary* — green `#1a8917` background, `#ffffff` label, `#1a8917` border, `8px 20px` padding. Hover transitions to `#156d12` background and border. Used for "Get started" and "Start reading."
- *Secondary* — near-black `#191919` background, `#ffffff` label, `#191919` border, `8px 16px` padding. Hover transitions to pure `#000000` background with `#242424` border. Used for "Sign in" and "Write."
- *Tertiary* — text-only, no background or border, green `#1a8917` label that underlines on hover (`.fc:hover{text-decoration:underline}`). Used for footer links and inline references.

Disabled state is uniform across button variants: `cursor:not-allowed`, `color:#6B6B6B`, `fill:#6B6B6B`, `opacity:0.1` for secondary or `opacity:0.3` for primary, and the disabled hover is locked to the resting background to suppress motion. The label face is `sohne` at `font-size:20px` for the hero CTA scale (`.am button{font-size:20px}`) and `14px` at the chrome scale.

**Cards** as a pattern materialise in the cream reading surface (`.ao` / `.at` use `background:#F7F4ED`) — there is no boxed card component with rounded corners or shadows; instead, Medium builds editorial regions as flat cream blocks separated by 1px hairlines (`border-bottom:solid 1px #242424`). The "card" is a *zone*, not a *box*. No box-shadow tokens were detected anywhere in the stylesheet (the shadows.json input is empty), confirming an elevation-free aesthetic.

**Inputs** ship transparent by default (the `a, button, input { color:transparent }` reset is present and intentional — Medium relies on overriding utilities to colour each input contextually) and inherit body sohne typography at 14/20. Borders, when applied, are `1px solid #242424` matching the section-rule colour.

**Navigation** is a fixed topbar (`position:fixed`, `top:0`, `left:0`, `right:0`, `z-index:10`) over `#F7F4ED` with a `border-bottom:solid 1px #242424`. Links inside it use sohne at `14px / 20px`, `color:#242424`, no text-decoration; the spacing rhythm is `margin-right:25px` between nav items. The brand mark is a 25px-height SVG with `fill:#242424`, sitting flush-left at 75px container height.

**Footer** drops to `font-size:13px` in `#6B6B6B`, with `padding:24px 0`, `margin-right:20px` between links, and a `1px` top hairline (`border-top:1px solid #242424`). Links inherit the muted gray and reveal an underline on hover — the same tertiary-button affordance reused as the footer-link contract.

---
<!-- migrated from apps/design/src/data/designs/medium/DESIGN.md -->