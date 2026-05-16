# Apple

> Category: Design System
>
> Discover the innovative world of Apple and shop everything iPhone, iPad, Apple Watch, Mac, and Apple TV, plus explore accessories, entert...

## Palette

- **primary:** `#0071e3`
- **secondary:** `#1d1d1f`
- **tertiary:** `#0066cc`
- **neutral:** `#86868b`
- **surface:** `#ffffff`
- **text:** `#1d1d1f`
- **text-muted:** `#6e6e73`
- **border:** `#d2d2d7`
- **error:** `#b64400`
- **success:** `#0066cc`
- **accent-orange:** `#ff791b`
- **accent-orange-deep:** `#b64400`
- **neutral-light:** `#d2d2d7`
- **neutral-dark:** `#424245`
- **button-bg-hover:** `#0077ed`
- **button-bg-active:** `#006edb`
- **focus:** `#0071e3`

## Overview

Apple's marketing system speaks in capital-D Display: enormous SF Pro Display headlines, vast white surfaces, and a single pill-shaped blue CTA repeated with hypnotic discipline. The design is consumer-premium — generous whitespace doing more rhetorical work than any color or border. Every screen reads as product photography first, then typography, then call-to-action; chrome (navigation, footer, badges) recedes to a near-invisible 12-pixel grey supporting cast. The system is proprietary (`--sk-*` namespace, "Storekit") and should not be coerced into shadcn or Material vocabulary — it predates both and treats them as borrowed regional dialects of its own.

## Colors

- **Primary `#0071e3`** — Apple Blue. The CTA fill, the focus ring, the link hover. Sourced canonically from `--sk-button-background`. This is the only saturated color most pages contain. Hover variant `#0077ed`, active variant `#006edb` — both 4–5 percent shifts, deliberately understated.
- **Secondary `#1d1d1f`** — near-black. The headline color, sourced from `--sk-headline-text-color`. Apple does not use pure `#000000` in marketing surfaces; the 29/29/31 mix reads warmer on white and slightly less harsh on retina displays.
- **Tertiary `#0066cc`** — link blue, deeper than the CTA fill. Sourced from `--sk-body-link-color`. Used for inline anchors in body copy. The two-blue system (CTA `#0071e3` vs link `#0066cc`) is intentional — they read as siblings, not duplicates.
- **Surface `#ffffff`** — every marketing page begins on pure white. Sourced from `--sk-body-background-color`. Cards introduce a warm-grey alabaster (`#f5f5f7`, captured in `preview_tokens.card_bg`) but the hero is always paper-white.
- **Text `#1d1d1f`** — body and headline share the color. Apple's hierarchy is built from size and weight, never from text color tinting.
- **Text-muted `#6e6e73`** — the secondary text grey for footnotes, captions, footer chrome. Inferred from Apple's well-known footer secondary grey; not declared as a `--sk-*` variable on this snapshot.
- **Border `#d2d2d7`** — the canonical hairline. Sourced from the dark-theme neutral badge color; this same value is reused as the divider color across the page.
- **Error `#b64400`** — Apple has no dedicated error red on this surface. The deep orange used for emphasis badges (`.theme-light .badge`) is the closest reserved alert color. The site relies on labeled language ("Out of stock", "Currently unavailable") more than colored signaling.
- **Success `#0066cc`** — Apple has no green. Positive confirmations reuse the link blue. This is intentional brand restraint, not a missing token.
- **Accent orange `#ff791b` / `#b64400`** — used in the badge family (`.badge`, `.badge-no-scrim`). The dark-theme variant `#ff791b` reads against black hero backgrounds; the light-theme variant `#b64400` reads against white. Reserved for "Just announced" / "New" callouts, never for body copy.

Note on alpha: Apple uses transparent overlays liberally (focus rings, scrims), but the spec's frontmatter accepts only 6-digit hex. Where alpha matters (focus ring `rgba(0, 113, 227, 0.5)`, badge scrim `rgba(0, 0, 0, 0.5)`), implementations should reach for the base hex `#0071e3` / `#000000` and apply opacity via the consuming property.

## Typography

The system is **all-SF**: SF Pro Display for anything 28px or larger, SF Pro Text for anything below, SF Pro Icons for inline glyphs, plus regional swap-ins (SF Pro JP, SF Pro KR, SF Pro AR, SF Pro SC/HK/TC/TH) that activate by `:lang()`. The `--sk-body-font-stack: text` variable encodes the convention as a string token consumed by class-level rules; the actual stack is inlined per declaration.

Hierarchy is built almost entirely from **size + weight + tracking**:

- **h1 (48px / 600 / -0.003em)** — hero headlines. SF Pro Display. Tracking goes negative at this scale to tighten the optical kerning.
- **h2 (40px / 600 / 0em)** — section headlines.
- **h3 (32px / 600 / 0.004em)** — sub-section. Tracking goes slightly positive at the mid-display range.
- **h4 (24px / 600 / 0.009em)** — card titles, inline headlines. Sourced from the global-nav search-field declaration.
- **body-lg (17px / 400 / -0.022em)** — Apple's signature body size. The default for product copy and CTA labels. SF Pro Text. Sourced from the canonical `.button-super` declaration.
- **body-md (14px / 400 / -0.016em)** — secondary body copy.
- **body-sm (12px / 400 / -0.01em)** — captions, fine print, nav submenu headers. Sourced from `.globalnav-submenu-header`.
- **label (12px / 400 / -0.01em)** — UI labels and the `.button-reduced` size. Same metrics as body-sm by design — Apple does not separate "label" from "small body" at this scale.

Negative letter-spacing on body and h1 is the system's most distinctive metric. Do not normalize it to `0em` when porting — the optical density of SF Pro at 17px relies on `-0.022em` to read as Apple, not as Helvetica.

## Layout

- **Spacing scale** in pixels: `xs=4`, `sm=9`, `md=16`, `lg=22`, `xl=31`. The values come directly from button padding declarations across the four button sizes (`.button-reduced`, default, `.button-elevated`, `.button-super`). The system is **vertically tighter than horizontally** (vertical 4/9/12/18 vs horizontal 11/16/22/31) — Apple's CTAs are wider than they are tall by design.
- **Radius philosophy**: pill or nothing. The canonical button radius is `980px` (sourced from `--sk-button-border-radius`), which renders as a fully-rounded pill at any realistic size; the spec accepts this as `9999px`. Cards use a moderate `18px`, inputs a tighter `12px`. Apple does not use `border-radius: 0` outside of full-bleed photography; sharp corners are reserved for the image, not the chrome.
- **Grid**: the `--sk-cssgrid-*` family of variables (column-gutter / row-gutter, inner / outer, large / default) drives a responsive 12-column grid with separately-tunable inner and outer gutters. Outer gutters compress at the page edge; inner gutters between cards stay constant. This is what gives Apple pages their "the page is breathing" quality.
- **Globalnav** has its own coordinate system — `--r-globalnav-flyout-rate`, `--r-globalnav-color-hover`, `--r-globalnav-safe-area-inset-start/-end`, `--globalnav-collective-height`. Treat the nav as a separate sub-system with its own tokens; don't fold it into the body system.

## Components

### Buttons

The single most important component. Pill-shaped, blue-fill primary; link-style secondary; no third style.

- **Primary CTA**: background `#0071e3`, text `#ffffff`, no border, radius `9999px` (the source declares `980px`). Hover `#0077ed`, active `#006edb`. Padding canonical at default size: `9px` vertical / `16px` horizontal. The disabled opacity is `0.42`, sourced from `--sk-link-disabled-opacity`.
- **Size variants**: `.button-reduced` (12px text, 4/11 padding), default (17px text, 9/16 padding), `.button-elevated` (17px text, 12/22 padding, mobile-canonical), `.button-super` (17px text, 18/31 padding, hero-canonical). All four sizes share the pill radius — only padding and font-size scale.
- **Secondary CTA**: rendered as a link, color `#0066cc`, no fill, no border. There is no "outline button" in Apple's vocabulary — when an action is secondary, it becomes a link with a chevron, not a bordered pill.
- **Focus ring**: `--sk-focus-color: #0071e3`, offset `1px` from the button edge, with a 3px container offset. This is the only consistently-rendered focus state in the system.

The component-properties extraction shows `padding: 0` and `color: inherit` as the most common values for the bare `<button>` element — this is Apple's CSS reset on raw buttons, not the resolved class-decorated state. The actionable values for porting are the `--sk-button-*` variables above, not the raw-button reset.

### Cards

Cards are not extracted as a class match in the parsed CSS, but the visual evidence is unambiguous: alabaster `#f5f5f7` background, `18px` radius, no border, optional shadow. The page is built from a vertical stack of cards, each one a product hero in miniature.

### Inputs

The global-nav search field (`#globalnav .globalnav-searchfield-input`) is the canonical input declaration: `24px` font, weight `600`, SF Pro Display, letter-spacing `0.009em`. This is unusual — Apple makes search a display-tier element, not a body-tier element. Form inputs in product flows use a smaller `17px` SF Pro Text variant; both share the `12px` radius captured in `preview_tokens.input_radius`.

### Badges

The `.badge` family is the second-most-extracted component in the CSS. Two color tracks: orange (`#ff791b` dark-theme, `#b64400` light-theme) for emphasis ("Just announced", "New"), and neutral (`#d2d2d7` dark, `#424245` light) for category labels. The `-no-scrim` and `-solid-scrim` variants control how the badge composites against background imagery. Always paired with hero photography, never with body text.

### Navigation

Globalnav and localnav are governed by their own variable namespaces (`--r-globalnav-*`, `--r-localnav-*`) and have a documented "stuck" / scrolled state (`--localnav-background-stuck`, `--r-globalnav-background-opened`). Treat them as a separate sub-system: their flyout animation rate, safe-area inset handling, and collective-height calculations don't share tokens with the body system.

## Implementation

- **Stack**: Apple Storekit (SK Design System) — proprietary, not a public framework. SK ships as a CSS variable namespace (`--sk-*`) plus a class taxonomy (`.button-super`, `.button-elevated`, `.button-reduced`, `.badge`, `.theme-light`, `.theme-dark`).
- **Token namespace**: Always preserve the `--sk-*` prefix when porting. Do not coerce to Tailwind defaults or shadcn tokens. The `--r-*` prefix is reserved for responsive / regional variants (`--r-sk-start`, `--r-sk-end`, `--r-globalnav-*`).
- **Theme**: Two themes via class swap on a parent — `.theme-light` (default white surface, dark text) and `.theme-dark` (black surface, light text). Badge colors swap between themes; button colors do not.
- **Internationalization**: Every typographic declaration carries a `:lang()` cascade for AR / JA / KO / TH / SC / HK / MO / TC. Porting to a smaller scope can drop these, but the SF Pro family list must remain a stack (not a single family) so font-fallback continues to work cross-platform.
- **Self-hosted icon fonts**: `Apple Legacy Chevron` (weights 100–900) and `Apple Icons` (matched ligature set, EOT-only). These are the chevron and glyph icons in the legacy footer; they're loaded by all marketing pages but are deprecated in favor of inline SVG for new components.
- **Variable to utility mapping**: there is no Tailwind here. Token consumption happens via `var(--sk-*)` referenced in component-class CSS, not via utility classes. When porting to a Tailwind-based environment, generate utilities from the variable names rather than the values, so future variable updates flow through.
- **Component source**: not visible from the public CSS. The class names suggest a Storekit component library internal to Apple, presumably with a Sass build emitting the variable declarations and class rules captured here.
- **Regenerate command**: not applicable — this is a captured snapshot, not a build.

## Do's and Don'ts

**Do** preserve the `--sk-*` namespace verbatim. **Do** keep the negative letter-spacing on body-lg (`-0.022em`) — it's the optical signature. **Do** treat the pill radius (`9999px`) as load-bearing; it carries half the brand identity. **Do** keep the two-blue system (`#0071e3` for buttons / `#0066cc` for links) — they are siblings, not duplicates. **Do** use whitespace as the primary spacer — Apple compositions are 60% empty by design.

**Don't** coerce SF Pro to Inter or Helvetica when porting; the metrics are not interchangeable. **Don't** introduce a third button style (no outline buttons, no ghost buttons). **Don't** reduce the radius to `8px` or `12px` "for consistency" — Apple buttons must read as pills. **Don't** add green for success states; reuse the link blue. **Don't** apply `letter-spacing: normal` to body copy — it removes the brand fingerprint. **Don't** treat the badge orange as a general-purpose accent; it's reserved for emphasis labels on imagery.

## Agent Implementation Contract

**Primary goal.** Recreate Apple's marketing clarity: white canvas, SF Pro metrics, large product-led whitespace, pill blue CTAs, and restrained copy. The system should feel premium through absence, not decoration.

**Tailwind/shadcn conversion.** Map `--background` to `#ffffff`, `--foreground` to `#1d1d1f`, `--primary` to `#0071e3`, `--primary-foreground` to `#ffffff`, `--secondary` to `#f5f5f7` if needed, `--muted-foreground` to `#6e6e73`, `--border` to `#d2d2d7`, `--ring` to `#0071e3`, and `--radius` to `9999px` for buttons while keeping cards at softer large radii. Override shadcn buttons so primary hover uses `#0077ed` and active uses `#006edb`.

**Responsive behavior.** Mobile should preserve centered product hierarchy, large type, and paired CTAs. Reduce hero size proportionally, but do not turn the layout into dense cards or left-heavy enterprise content.

**Use.** SF Pro, pill buttons, blue link/CTA split, strong whitespace, product-first composition, and subtle neutral borders.

**Avoid.** Outline-button systems, third accent colors, dark app chrome unless the source surface is dark, generic Inter font, card-heavy grids, and decorative gradients.

**Known gaps for agents.** Product imagery and exact Apple asset composition are not captured. If imagery is unavailable, keep the layout sparse rather than inventing illustration.

---
<!-- migrated from apps/design/src/data/designs/apple/DESIGN.md -->