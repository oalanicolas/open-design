# Vercel

> Category: Dev Tools
>
> Frontend cloud platform for web apps, AI products, and deployment workflows.

## Palette

- **primary:** `#171717`
- **secondary:** `#0070f5`
- **tertiary:** `#7820bb`
- **neutral:** `#8f8f8f`
- **surface:** `#ffffff`
- **text:** `#171717`
- **text-muted:** `#4d4d4d`
- **border:** `#ebebeb`
- **error:** `#cc2a2a`
- **success:** `#297a3a`
- **blue:** `#0070f5`
- **blue-deep:** `#0061d2`
- **amber:** `#a35200`
- **amber-bg:** `#ffd60a`
- **teal:** `#077a6e`
- **purple:** `#7820bb`
- **pink:** `#bd2864`
- **background-200:** `#fafafa`

## Overview

Vercel's web surface is a textbook execution of **marketing-gradient** archetype on top of the **Geist Design System** (Vercel's open-sourced React + token library). The visual language alternates between two registers: **product-confident monochrome** — black-on-white type, hairline borders, square-ish 6px radii — and **gradient-saturated marketing moments** where the full semantic palette (electric blue, amber, teal, purple, pink) lights up CTAs, hero compositions, and gradient overlays. Geist (sans) and Geist Mono carry the entire type system; pixel fonts (GeistPixel Square / Grid / Circle / Triangle / Line) appear as decorative display assets. Spacing is intentionally roomy, anchored to a single 24px gap unit (`--geist-space-gap`).

## Colors

The palette is **monochrome-anchored, semantically-extended**.

- **`primary` (`#171717`, `--ds-gray-1000`)** is the most-referenced token in the entire system (221 references). It carries body text, primary CTA fills, and high-contrast surfaces. In dark theme it inverts to `#ededed` (hsl(0,0%,93%)).
- **`secondary` (`#0070f5`, `--ds-blue-700`)** is the electric blue accent — link color (`--geist-link-color`), focus ring (`--ds-focus-color`), and the most prominent saturated accent across the marketing surface.
- **`tertiary` (`#7820bb`, `--ds-purple-900`)** appears in gradient compositions and product accents (often paired with blue and pink for marketing hero gradients).
- **`neutral` (`#8f8f8f`, `--ds-gray-700`)** governs placeholder text and muted UI affordances.
- **`surface` (`#ffffff`, `--ds-background-100`)** and **`background-200` (`#fafafa`)** form the two-level surface system — base canvas vs. elevated card.
- **`text-muted` (`#4d4d4d`, `--ds-gray-900`)** carries supporting copy and badge foregrounds.
- **`border` (`#ebebeb`, `--ds-gray-200`)** is the canonical hairline. Vercel uses 1px borders with low-opacity black (`#00000014`) layered as `--ds-shadow-border-base` for surface separation — the document's inline value is the resolved-flat hex; the live system layers RGBA over it via the shadow tokens.
- **Semantic spectrum** (`amber`, `green`, `red`, `teal`, `purple`, `pink`) — each scales 100→900 and exists in both **filled** (saturated bg + white fg) and **subtle** (200-tier bg + 900-tier fg) badge variants. The light theme uses 900-tier text on 200-tier fill; dark theme inverts to 500/600-tier fill.
- **Alpha tokens** (`--ds-gray-alpha-100` through `-600`, `--ds-shadow-border-base` carrying `#00000014`): the source CSS uses 8-digit hex extensively for shadow + border layers. The flat 6-digit values above strip the alpha because the spec accepts only 6-digit hex; consumers who need the layered effect must reference `--ds-shadow-border-small`, `--ds-shadow-menu`, etc.

## Typography

Two custom faces carry everything:

- **Geist** (variable, weight `100 900`, `font-display: swap`) — sans-serif workhorse for headings, body, labels. Three subset shards cover Latin, Latin-extended, and Cyrillic.
- **Geist Mono** (variable, weight `100 900`, `font-display: block`) — monospace for code snippets, pricing tables, technical detail.

Five **GeistPixel** display faces (`Square`, `Grid`, `Circle`, `Triangle`, `Line`, weight 500) ship as decorative pixel-art assets used in marketing animations and brand moments — they are not body type.

Fallback chains (`--font-sans-fallback`, `--font-mono-fallback`) carry the legacy Inter / Roboto Mono stacks for FOUT mitigation. Roboto Mono and Space Mono are also loaded for select code-block contexts.

The hierarchy is **tight, weight-driven, and tracking-negative on display sizes** — typical of Geist marketing pages. Use `h1`–`h2` with `letter-spacing: -0.03em` to -0.04em for headlines; body and form copy ship at 0.875rem (`--geist-form-font`) with `font-weight: 400`. Labels and badges step down to 11–14px with a slight positive tracking (~0.2px) to maintain legibility at small sizes.

## Layout

- **Radius philosophy:** `--geist-radius: 6px` is the canonical atom. Inputs land at 6px, large inputs step up to 8px, pill switches use `9999px`. Buttons inherit 6px in the Geist primitive but are aggressively rectangular at the marketing layer (footer legal buttons drop to 2px). The system favors **soft squares** over rounded corners — a deliberate developer-tool aesthetic.
- **Spacing system:** Built on `--geist-space-gap: 24px` with declared `-half (12px)` and `-quarter (~6px)` derivatives. The `--cell-padding` token governs table density and is referenced 85 times — second-most-used spacing token.
- **Grid:** A 24px gap, very roomy, with hero sections expanding to 48–96px between primary blocks (consistent with `marketing-gradient` archetype).
- **Shadows:** Layered, multi-stop. `--ds-shadow-small` (`0px 2px 2px #0000000a`) is the base lift; `--ds-shadow-menu` adds `0px 1px 1px #00000005, 0px 4px 8px -4px #0000000a, 0px 16px 24px -8px #0000000f` for popovers and dropdowns. Shadow + 1px hairline border are always combined via `--ds-shadow-border-small` to give surfaces the characteristic Vercel "lifted card" feel without dominant elevation.
- **Focus ring:** `--ds-focus-ring` is `0 0 0 2px var(--ds-background-100), 0 0 0 4px var(--ds-focus-color)` — a double-ring (background spacer + 2px solid blue) that produces the floating "halo" focus state used everywhere.

## Components

### Button

Geist buttons inherit the canonical **6px radius** (`--geist-radius`). The primary variant uses **`--ds-gray-1000` background** with **`--ds-contrast-fg` (#fff) text** — the most prominent CTA shape on the surface. Secondary buttons are outlined: white background, `--ds-gray-200` (1px) hairline border, `--ds-gray-1000` text. Tertiary / ghost buttons drop the border entirely and use `--geist-link-color` (`--ds-blue-700`) for text. Footer "legal" buttons compress to a tight 2px radius.

The component-properties scan reports `border-radius: 2px` as the sample in the legal-button selector, but the canonical Geist button surface uses `--geist-radius: 6px` (12 references) and pill tab buttons use `64px`. The preview should render **6px** for the canonical button radius.

Typical sizes: `font-size: 14–16px`, `font-weight: 400` (regular CTAs) or `500` (active tabs), `padding: 0 16px` for medium tabs.

### Card

There is no `--card-*` token block in the Geist primitives surfaced in the scan; cards are composed via `--ds-background-200` background + `--ds-shadow-border-small` (border + small shadow). Marketing cards typically use a **12px** radius (heuristic, matching Vercel's marketing surface norm and the `very-roomy` density signal); product UI cards stay at **6px** to align with the input radius.

### Input

Inputs are the most rigorously tokenized component. Default radius **6px** (5/12 declarations); large size steps to **8px**; rounded variant uses **9999px** (pill). Padding is `0 var(--geist-gap-half)` (12px lateral). Typography is Geist 14px / weight 400. Placeholder color is `--ds-gray-700` (#8f8f8f). Disabled state pulls text to `--ds-gray-700` and placeholder to `--accents-3` (#999). Prefix/suffix slots carry the 6px outer radius and split into half-rounded inner segments. Switch controls and field toggles share the 6px radius. Focus state activates the `--ds-focus-ring` double-halo.

### Badge

The richest semantic component in the system. Three sizes: `sm` (11px text, 20px height, 6px x-padding), `md` (12px text, 24px height, 10px x-padding), `lg` (14px text, 32px height, 12px x-padding). A `pill` variant adds `9999px` radius and inherits foreground from `--geist-foreground`. **Eight color families** (`amber`, `blue`, `green`, `pink`, `purple`, `red`, `teal`, `gray`) each ship in two flavors:

- **Filled:** 800–900 tier background, `--ds-contrast-fg` (#fff) text. Example: `--ds-blue-800` bg, white text.
- **Subtle:** 200–300 tier background, 900-tier text. Example: `--ds-blue-200` bg, `--ds-blue-900` text.

A special `inverted` variant flips entirely: `--ds-gray-1000` bg, `--ds-gray-100` fg. Brand-specific badges (`trial`, `turbo`) use white text on proprietary fills. Dark theme remaps each family's bg to a 500–800 tier (e.g. `pink → --ds-pink-600`) for contrast preservation.

### Navigation

The header is a flat horizontal bar driven by `--header-height` (referenced 26 times — second most-used layout token). Tab navigation uses the `tabs-module` with a 14px font, 500 weight when active, and a `--ds-gray-1000` left-decor accent on the active tab. The pill tab radius is 64px — a marketing flourish distinct from the 6px norm.

### Code blocks

A dedicated syntax-highlight palette uses `--ds-blue-900` for tags/functions, `--ds-teal-900` for strings, and `--ds-gray-900` for directives. Code blocks render in **Geist Mono** at body-md scale with the standard 6px radius and `--ds-shadow-border-small` lift.

## Do's and Don'ts

- **DO** anchor the surface in `--ds-gray-1000` for primary content and `--ds-blue-700` for accent. These two tokens carry 60%+ of Vercel's visual weight.
- **DO** use the badge subtle/filled pair pattern — never invent a third semantic variant.
- **DO** layer `--ds-shadow-border-small` on cards and inputs. The combination of 1px hairline + small shadow is the Vercel signature lift.
- **DO** keep input + button radius at **6px**. The 8px and 9999px variants are size-specific (large / pill), not defaults.
- **DON'T** use the legacy `--accents-2/3/5/8` tokens for new UI — they are remnants of the pre-Geist Vercel system. Prefer `--ds-gray-200/700/900/1000`.
- **DON'T** introduce a new accent hue. The semantic spectrum (`amber`, `green`, `red`, `teal`, `purple`, `pink`) is closed; product surfaces should pick from these eight families.
- **DON'T** stack heavy shadows. Vercel's shadow intensity is intentionally moderate — `--ds-shadow-small` for cards, `--ds-shadow-menu` for popovers, never both.
- **DON'T** use Geist Mono for body copy. It is reserved for code, pricing tables, and technical detail callouts.

## Implementation

**Stack:** Next.js 14+ + Radix UI primitives + Tailwind CSS (utility layer) + Geist Design System (token + component layer). Hosting is Vercel (self-served).

**Tailwind config:** assumed at `tailwind.config.{js,ts}` extending the Geist palette. The `--tw-*` token cluster (149 references for `--tw-text-opacity`) confirms Tailwind is the utility framework.

**Geist tokens (canonical):** Use `@vercel/geist-ui` or the open-sourced `geist` npm package. Tokens are exposed as CSS custom properties in the `@layer geist` cascade — never hardcode the resolved hex values; always reference via `var(--ds-*)`.

**Token → utility mapping (illustrative):**

| Intent | Geist token | Tailwind utility (assumed) |
|---|---|---|
| Primary text | `--ds-gray-1000` | `text-gray-1000` |
| Surface | `--ds-background-100` | `bg-background-100` |
| Card surface | `--ds-background-200` | `bg-background-200` |
| Hairline | `--ds-gray-200` | `border-gray-200` |
| Accent | `--ds-blue-700` | `text-blue-700` |
| Focus ring | `--ds-focus-ring` (composite) | custom plugin |
| Standard radius | `--geist-radius` (6px) | `rounded-md` |

**Component source root:** `node_modules/geist/` (or vendored fork). Custom components live in `apps/{name}/components/`.

**Regenerate command:** Geist tokens are shipped as a frozen package; there is no local build step required. To consume, install `geist` and import `import 'geist/font'` + `import 'geist/css'` at the app root.

**Dark theme:** Toggled via `.dark-theme` body class. The `--ds-*-value` HSL tuples remap inside the `.dark-theme` selector (e.g. `--ds-gray-1000-value` flips from `0,0%,9%` to `0,0%,93%`). The `hsla(var(--ds-*-value), 1)` indirection layer is what enables single-source theme inversion.

## Agent Implementation Contract

**Primary goal.** Recreate Vercel/Geist as monochrome-first developer infrastructure: black/white contrast, Geist typography, small-radius controls, command-like density, and restrained accent gradients. Vercel is dark-capable and often dark-default in marketing hero sections, but the token system supports light surfaces too.

**Tailwind/shadcn conversion.** Map `--background` to `#000000` for dark marketing sections or `#ffffff` for product docs, `--foreground` to the inverted Geist text, `--primary` to `#171717` on light or `#ffffff` on dark, `--primary-foreground` to the inverse, `--secondary` to `#f2f2f2` or dark gray, `--accent` to `#0070f5`, `--muted-foreground` to `#8f8f8f`, `--border` to `#ebebeb` on light or a dark gray border, `--ring` to `#0070f5`, and `--radius` to `0.375rem`. For shadcn, override buttons to match Geist hover/focus and avoid oversized rounded pills.

**Responsive behavior.** Collapse dense developer cards and code blocks into single-column sections while retaining compact labels, monospace snippets, and strong CTA contrast. Dark hero sections should remain dark on mobile.

**Use.** Geist Sans/Mono, monochrome CTAs, blue as technical accent, small radii, thin borders, and code-like rhythm.

**Avoid.** Purple-first branding, soft SaaS cards, heavy shadows, large pill buttons, and generic shadcn hover states.

**Known gaps for agents.** The live Geist system uses HSL tuple variables and theme inversion. If the target cannot preserve tuple vars, define explicit light and dark shadcn variable blocks instead of flattening everything into one theme.

---
<!-- migrated from apps/design/src/data/designs/vercel/DESIGN.md -->