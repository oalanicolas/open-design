# Notion

> Category: Consumer Product
>
> Consumer Product · Glass Surface. Notion agents keep work moving 24/7. They capture knowledge, answer questions, and push projects forward—all while you sleep.

## Palette

- **primary:** `#191918`
- **secondary:** `#f6f5f4`
- **tertiary:** `#097fe8`
- **neutral:** `#78736f`
- **surface:** `#ffffff`
- **text:** `#191918`
- **text-muted:** `#78736f`
- **border:** `#dfdcd9`
- **error:** `#f64932`
- **success:** `#1aae39`
- **black:** `#000000`
- **white:** `#ffffff`
- **gray-100:** `#f9f9f8`
- **gray-200:** `#f6f5f4`
- **gray-300:** `#dfdcd9`
- **gray-400:** `#a39e98`
- **gray-500:** `#78736f`
- **gray-600:** `#615d59`

# Notion — DESIGN.md

> Source: https://www.notion.so/ · Stack: Next.js + Contentful + Vercel · Archetype: apple-glass (84% confidence)
> Hero: "Meet the night shift." · Brand voice: calm, neutral, founder-prose

## 1. Visual Theme & Atmosphere

Notion's marketing surface is a **monochrome editorial canvas** built around three permanent commitments: a warm, off-white page (`#ffffff` over a near-imperceptible `#f9f9f8` grain), near-black ink (`#191918`) instead of pure black, and a tightly-tracked NotionInter sans that has been engineered to feel hand-set rather than algorithmic. Color is rationed — full palette ramps for gray, red, orange, yellow, teal, blue, purple, green, pink, and brown all exist in the token system, but the homepage spends 90% of its visual budget on warm-neutral surface and ink, treating saturated hues as moments rather than language.

The signature move is **typographic restraint at scale**. The hero headline ("Meet the night shift.") prints at 76px / weight 600 with a `-0.25rem` letter-spacing — letters compress so tightly they almost overlap, which is what gives Notion its signature "edited document" look. Buttons use the medium weight 500 at 15px, never the semibold or bold. Display sizes sit on a custom Inter cut (NotionInter) that the team self-hosts in eight files (regular, medium, semibold, bold × normal/italic) plus i18n diacritic subsets — this is the level of investment that signals "we treat type like a product surface."

Surfaces have **glassy translucency at the chrome layer**: the global navigation rides `rgba(255,255,255,0.85)` with a 12px `backdrop-filter: blur(12px)`, lifting it just above the canvas without using a hard shadow. Cards use a six-step elevation shadow (`--shadow-300`) tuned so the umbra is only ~4% black at the deepest stop — depth is communicated by edge contrast, not by shadow weight. The radius scale is mid-soft: buttons at 8px, cards at 12px, badges at 4px, inputs at 5px, with a `--border-radius-round` (≈9999px) reserved for full-pill chips.

The single most distinctive visual choice is the **warm-neutral grayscale ramp** — every gray step has a yellow-brown undertone (`#f9f9f8` → `#f6f5f4` → `#dfdcd9` → `#a39e98` → `#78736f` → `#191918`). Pure cool-gray and pure black are reserved for codeblocks and emoji. This warmth is what makes Notion feel like paper instead of a workspace IDE.

**Key Characteristics:**
- Primary CTA is monochrome black (`#191918`), not the link blue — Notion's brand identity is type-on-paper, not a corporate accent color
- Warm-neutral grayscale ramp (yellow undertone) on every surface step — never pure cool gray
- NotionInter (custom Inter cut) self-hosted in 8+ weight/italic files plus i18n diacritic subsets
- Display headlines compress to `-0.25rem` letter-spacing — tightly-tracked, near-overlapping
- 9 full color ramps (gray, red, orange, yellow, teal, blue, purple, green, pink, brown × 100–900) but homepage uses ~3
- Glass-translucent global nav: `rgba(255,255,255,0.85)` + `backdrop-filter: blur(12px)`
- Card elevation is a 6-step soft shadow (`--shadow-300`) maxing out at ~4% black umbra
- Border-radius scale steps every 0.0625rem: 4 / 5 / 6 / 8 / 10 / 12 / 14 / 16px
- Spacing system snaps to a 4px base, scaled to 160px section gutter (`--spacing-section`)
- Lyon Text serif and iA Writer Mono ride alongside NotionInter for editorial / code moments

## 2. Color Palette & Roles

### Primary

- **Notion Ink** (`#191918`): `--color-gray-900`. Resolves `--color-button-primary`, `--color-text`, `--color-text-dark`, `--color-checkbox-background-checked`. The page's near-black — warmed away from pure `#000` to feel like printed ink rather than CRT pixel. Primary CTA fill, all body and heading text, dark surface elements.
- **Page White** (`#ffffff`): `--color-white`. Resolves `--color-page`, `--color-button-secondary`, `--color-checkbox-background`, `--color-navigation-dropdown`. The default canvas; never broken with a tint outside designated dark-surface sections.

### Brand & Dark

- **Slate 800** (`#31302e`): `--color-gray-800`. Resolves `--color-button-primary-hover`, `--color-checkbox-border`. Primary CTA hover state — slightly lifted near-black. Also used for inverted surface bodies in dark sections.
- **Slate 700** (`#494744`): `--color-gray-700`. Resolves `--color-button-primary-active`. CTA active/pressed state.

### Accent Colors

- **Link Blue** (`#097fe8`): `--color-blue-500`. Resolves `--color-link`, `--color-icon`. Hyperlinks, system icons, the only true "color" used on the homepage outside campaigns.
- **Link Blue Deep** (`#005bab`): `--color-blue-700`. Resolves `--color-link-hover`, `--color-badge-tertiary-text`.
- **Focus Blue** (`#0075de`): `--color-blue-600`. Resolves `--color-interaction-focus-ring`. Outline color for keyboard focus across buttons, cards, inputs.
- **Notion Red** (`#f64932`): `--color-red-500`. Resolves `--color-text-error`. Error messaging only — never decorative.
- **Notion Green** (`#1aae39`): `--color-green-500`. Success states.
- **Campaign Indigo** (`#607df6`, `#455dd3`, `#394ea3`): `--color-campaigns-agents-launch-blue-300/400/500`. Reserved for the Agents launch campaign — never reused as global accent.
- **Campaign Yellow** (`#ffb600`): `--color-campaigns-agents-launch-yellow`. Sticker/marker accent, paired with Permanent Marker font.

### Interactive

- **Hover Wash** (`#0000000d`): `--color-alpha-black-100` (10% black overlay). Resolves `--color-alpha-hover` and `--color-icon-button-background-hover`. Subtle wash behind icon-button hover.
- **Active Wash** (`#0000001a`): `--color-alpha-black-200` (10% black). Resolves `--color-alpha-active`, `--color-button-secondary-border`. Pressed state, secondary button border on white.

### Neutral Scale

- **Cloud** (`#f9f9f8`): `--color-gray-100`. Lightest warm-neutral — page tint, soft card surface.
- **Paper** (`#f6f5f4`): `--color-gray-200`. Primary card / chip / nav-dropdown surface, also `--color-button-secondary-hover`, `--color-navigation`, `--color-notification-banner`.
- **Hairline** (`#dfdcd9`): `--color-gray-300`. Resolves the visible equivalent of `--color-border` (alpha-black-200 over white). Default divider.
- **Slate 400** (`#a39e98`): `--color-gray-400`. Disabled icon, low-emphasis text.
- **Slate 500** (`#78736f`): `--color-gray-500`. Secondary body text, captions, footer link.
- **Slate 600** (`#615d59`): `--color-gray-600`. Resolves `--color-icon-button-hover`. Tertiary text.
- **Slate 700** (`#494744`): `--color-gray-700`. Reserved for dark-surface text.

### Surface & Borders

- **Border Hairline** (`#dfdcd9`): default border on cards, inputs, secondary buttons.
- **Border Hover** (`#0000001a` over surface ≈ `#dfdcd9` darker): `--color-border-hover`. Subtle border lift on hover.
- **Black 100 Overlay** (`#0000000d`): scrim under modals and dropdowns.

### Shadow Colors

Notion's shadow stack uses **graduated black at micro alphas** (1-4% over six layered umbras) — there is no chromatic tint. The cumulative effect is a soft ambient lift, not a directional drop.

- `--shadow-100`: 2-layer soft, used on flat cards and small chips
- `--shadow-200`: 4-layer medium, used on raised cards and button-on-card
- `--shadow-300`: 6-layer deep, used on hero cards and modal containers

### Color Philosophy

Notion's palette is built on the conviction that **a workspace should feel like paper, not a control panel**. Every gray is warmed with a yellow-brown undertone so a wall of body text reads as a printed page rather than an LCD readout. Color is reserved for affordance (`#097fe8` link blue, `#0075de` focus ring, `#f64932` error) and never used decoratively on the marketing surface. The full 9-ramp palette (red/orange/yellow/teal/blue/purple/green/pink/brown × 100–900) exists in the token system because Notion documents themselves let users color-tag — but the marketing site exercises that latent capability with monk-like restraint. The rare campaign accent (the Agents launch indigo, the campaign yellow) lives in a namespaced `--color-campaigns-*` slot precisely so it can never bleed into the global system.

## 3. Typography Rules

### Font Family

- **Sans (primary):** `NotionInter` — a self-hosted Inter cut shipped in 8 base files (regular/medium/semibold/bold × normal/italic) plus i18n subsets for Latin Extended (`u+0300-036f, u+00c0-00ff, u+0100-017f, u+1ea0-1ef9`). Fallback chain: `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji"`.
- **Serif:** `Lyon Text` — self-hosted, used for editorial/quote moments. Two weights (400, 600) × normal/italic. Fallback: `Georgia, YuMincho, "Hiragino Mincho ProN", serif`.
- **Mono:** `iA Writer Mono S` — self-hosted, used for code blocks and tabular data. Regular/bold × normal/italic. Fallback: `Nitti, Menlo, Courier, monospace`.
- **Handwriting:** `Permanent Marker` — single-weight decorative face for sticker/quote accents (notable on Agents campaign).
- **Script for Arabic:** `Noto Sans Arabic` (variable 100–900). For Hebrew: `Noto Sans Hebrew` (variable 100–900).
- **OpenType features:** No `font-feature-settings` declared on body text. NotionInter ships with default OpenType features baked into the variable-weight axis (`--font-weight-variable-regular: 420`), so contextual alternates and stylistic kerning come from the typeface itself, not toggled via CSS.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Features | Notes |
|------|------|------|--------|-------------|---------------|----------|-------|
| display-hero | NotionInter | 4.75rem (76px) | 600 | 5rem (80px) | -0.25rem | — | Hero headline ("Meet the night shift."). Letter-spacing = -0.25rem from `--font-letter-spacing-sans-1000-regular`; semibold variant uses similar tight track. |
| display-large | NotionInter | 4rem (64px) | 600 | 4rem (64px) | -0.1328125rem | — | Section opener / 1-up callouts. |
| section-heading | NotionInter | 2.625rem (42px) | 600 | 3rem (48px) | -0.09375rem | — | "Keep work moving 24/7." style page sections. |
| subheading-large | NotionInter | 2rem (32px) | 600 | 2.5rem (40px) | -0.046875rem | — | Card headline. |
| subheading | NotionInter | 1.625rem (26px) | 600 | 2rem (32px) | -0.0390625rem | — | List-item title, "See what Custom Agents can do". |
| body-large | NotionInter | 1.125rem (18px) | 400 | 1.75rem (28px) | -0.0078125rem | — | Hero lead paragraph. |
| body | NotionInter | 1rem (16px) | 400 | 1.5rem (24px) | 0em | — | Default running text. |
| body-small | NotionInter | 0.875rem (14px) | 400 | 1.25rem (20px) | 0em | — | Card body, footer prose. |
| button | NotionInter | 0.9375rem (15px) | 500 | 1.25rem (20px) | 0em | — | Default CTA — note weight 500 (medium), not 600. |
| button-small | NotionInter | 0.875rem (14px) | 500 | 1.25rem (20px) | 0em | — | Compact CTAs, secondary nav. |
| link | NotionInter | 1rem (16px) | 500 | 1.5rem (24px) | 0em | — | Inline links and nav items. Color `#097fe8`. |
| caption | NotionInter | 0.75rem (12px) | 400 | 1rem (16px) | 0.0078125rem | — | Image captions, fine print. Note positive tracking — only on caption sizes. |
| caption-small | NotionInter | 0.75rem (12px) | 500 | 1rem (16px) | 0.0078125rem | — | Badge/pill text. |
| code-body | iA Writer Mono | 0.875rem (14px) | 400 | 1.25rem (20px) | 0em | — | Inline code, snippet bodies. |
| serif-display | Lyon Text | 2.625rem (42px) | 400 | 3rem (48px) | -0.09375rem | — | Editorial pull-quote, "thoughtful long-form" moments. |
| handwriting | Permanent Marker | 2rem (32px) | 400 | 2.5rem (40px) | 0em | — | Sticker/quote accents on campaign pages. |

### Principles

- **Weight 500 is the button voice, weight 600 is the heading voice, weight 400 is the body voice** — Notion never uses weight 700 (bold) on marketing surfaces. Bold is reserved for in-document emphasis only.
- **Letter-spacing tightens as size grows**: 0em at body, `-0.0078125rem` at body-large, `-0.0390625rem` at 26px, `-0.09375rem` at 42px, `-0.25rem` at the 76px hero. The display-hero compresses tightly enough that the headline almost reads as a single typographic mark.
- **Captions track positive** (`+0.0078125rem`): the only place in the system where letter-spacing is positive — done to keep 12px legibility.
- **Line-height is grid-locked to spacing tokens** — every `--font-line-height-*` aliases to a `--spacing-*` value, so vertical rhythm aligns with the 4px spacing grid: 16/20/24/28/30/32/40/48/56/64/80px.
- **Italics are first-class, not synthetic**: NotionInter, Lyon Text, and iA Writer Mono all ship native italic files at every active weight. Browsers never have to slant the upright cut.

## 4. Components

### Buttons

**Primary Black** (`button-primary`)
- Background: `#191918` (`--color-gray-900`)
- Text: `#ffffff` (`--color-white`)
- Border: `transparent` (`--color-transparent`)
- Padding: 11px 20px (`.6875rem 1.25rem`)
- Radius: 8px (`--border-button-radius` → `--border-radius-500`)
- Font: 15px NotionInter weight 500
- Hover: `#31302e` background (`--color-gray-800`)
- Active: `#494744` background (`--color-gray-700`)
- Use: Hero CTAs ("Get Notion free"), primary-action buttons across all sections.

**Secondary White** (`button-secondary`)
- Background: `#ffffff`
- Text: `#191918`
- Border: `#dfdcd9` (visible equivalent of `--color-alpha-black-200`)
- Padding: 11px 20px
- Radius: 8px
- Font: 15px NotionInter weight 500
- Hover: `#f9f9f8` background (`--color-gray-100`)
- Use: Paired secondary CTAs ("Request a demo"), card footers.

**Tertiary** (`button-tertiary`)
- Background: `#ffffff`
- Text: `#191918` (`--color-alpha-black-900` resolved on white)
- Border: `#dfdcd9`
- Hover: `#f6f5f4` (`--color-gray-200`)
- Use: Less-emphasized actions on dense surfaces; visually similar to secondary but with `--color-alpha-black-900` text spec.

**Ghost** (`button-ghost`)
- Background: `transparent`
- Text: `#191918`
- Border: `transparent`
- Hover: `#f6f5f4` background wash
- Use: Nav items, dropdown rows, icon-button containers.

**Disabled state** (any variant)
- Color: `#78736f` (`--color-text-muted`)
- Cursor: `auto` (most_common in disabled state) or `not-allowed` for explicit blocks
- Opacity: 0.5
- Box-shadow: `none`

**Focus-visible** (any variant)
- Outline: `2px solid #0075de` (`--color-interaction-focus-ring` → `--color-blue-600`)
- Outline-offset: `var(--decoration-focus-ring-outline-offset)` (custom slot, ~2px)

### Cards & Containers

**Card** (`card`)
- Background: `#ffffff`
- Border: `#dfdcd9`
- Radius: 12px (`--border-card-radius` → `--border-radius-700`)
- Shadow: 6-layer soft (`--shadow-300`) — `0px 0.667px 3.502px rgba(0,0,0,0.012), 0px 2.933px 7.252px rgba(0,0,0,0.016), 0px 7.2px 14.462px rgba(0,0,0,0.020), 0px 13.867px 28.348px rgba(0,0,0,0.024), 0px 23.333px 52.123px rgba(0,0,0,0.030), 0px 36px 89px rgba(0,0,0,0.040)`
- Padding: 32px (`--spacing-32`, resolves `--block-spacing-padding-inline`)
- Use: Hero cards, "Custom Agents" feature cards, customer-story tiles.

**Soft Card** (`card-soft`)
- Background: `#f9f9f8` (`--color-gray-100`)
- Border: `transparent`
- Radius: 12px
- Padding: 32px
- Use: Quiet feature blocks where the card needs to recede into the page.

### Inputs & Forms

**Text Input** (`input-text`)
- Background: `#ffffff`
- Text: `#191918`
- Border: `#dfdcd9`
- Radius: 5px (`--border-radius-300` — observed default; smaller radius than buttons)
- Padding: 8px 12px
- Focus border: `#0075de` (focus-ring blue)

This is a marketing surface — `label`, `helper-text`, `form-error` tokens are not heavily exercised here. If your context requires them, derive: label = `caption-small` weight 500, helper = `caption` regular `#78736f`, error = `caption` regular `#f64932`.

### Badges / Tags / Pills

**Default Badge** (`badge-default`)
- Background: `#f6f5f4` (`--color-gray-200`)
- Text: `#191918`
- Border: `transparent`
- Radius: 4px (`--border-radius-200`, most_common)
- Padding: 1px 7px (most_common); also seen at 4px 12px and 3px 10px for larger pill variants
- Font: 14px NotionInter weight 500

**Info Badge** (`badge-info`) — used for `--color-badge-tertiary` slot
- Background: `#f2f9ff` (`--color-blue-100`)
- Text: `#005bab` (`--color-blue-700`)
- Border: `transparent`
- Radius: 4px

**Pill / Chip** (badge variant)
- Radius: 20px or 12px when the badge is rendered as a full pill (observed values, `--border-radius-round` reserved for the round-end extreme).

### Navigation

**Header / Top Nav** (`nav-header`)
- Background: `#ffffffd9` — alpha-white-800 over the page (`rgba(255,255,255,0.85)` resolved)
- Text: `#191918`
- Border-bottom: `#dfdcd9`
- Backdrop-filter: `blur(12px)` (md tier from `backdrop-blur.json`)
- Height: derived from content (no explicit height token; section padding ~24px 16px on the nav row)

**Nav Item**
- Padding: 8px (resting), 6px 0 (compact)
- Radius: 8px (most_common)
- Font: inherit (size from parent)
- Color: `#191918` default, `#78736f` muted/secondary
- Hover: `--color-background-base-hover` background wash (alpha-black-100)
- Focus-visible: `--color-background-base-focus`
- Active: `--color-background-base-active`
- Disabled: opacity 0.5, cursor not-allowed

### Decorative Elements

- **Sticker / Marker accent** — Permanent Marker font on a `#ffb600` campaign-yellow disc, used on Agents launch hero. Not a global motif.
- **Backdrop blur tiers** (4px / 12px / 16px) — layered glass on nav, dropdown, lightbox.
- **Logo wall marquee** — repeats customer SVG logos in a scrolling gutter at hero base ("Trusted by 98% of the Forbes Cloud 100").

## 5. Layout Principles

### Spacing System

Notion uses a **4px-base linear scale**, snapping to: `0, 4, 8, 12, 16, 20, 24, 28, 30, 32, 40, 48, 56, 64, 72, 80, 96, 128, 160`. This produces 19 discrete steps from zero to a 160px section gutter. The semantic aliases (`--spacing-block-s/m/l`, `--spacing-section`, `--spacing-section-inner`) ride on top of this raw scale.

- Default block padding: 32px inline / 28px block (`--block-spacing-padding-inline / -block`)
- Section gap (vertical): 160px (`--spacing-section` → `--spacing-160`)
- Section internal gap: 32px (`--spacing-section-inner`)
- Card internal padding: 32px

### Grid & Container

- Max content width: typically resolved via `--layout-padding-horizontal` and breakpoint-driven container queries (no single `max-width` token in `:root`).
- Hero pattern: full-width section, content stack with 24-28px gap between hero copy / CTA pair (`gap-24 md:gap-28` Tailwind classes observed).
- Card grid: 2-up to 4-up, depending on breakpoint, with 32px internal card padding and 24px outer gap.
- Footer gutter: 80px vertical, scaled via `--footer-gutter`.

### Whitespace Philosophy

Notion **buys whitespace deliberately at the section level** — `--spacing-section: 10rem` (160px) between marketing sections is roughly 2-3× what a typical SaaS marketing page uses. Inside a section, density returns to a productive 32px / 24px / 16px rhythm. The combined effect is that each section reads as its own complete page-spread, while the inside of a section reads as scannable density. This matches Notion's editorial DNA — pages within pages, whitespace as structural punctuation.

### Border Radius Scale

Eight radius steps step every 0.0625rem (1px):
- 0 (none) — full-bleed media, cell dividers
- 4px (`--border-radius-200`) — badges, tag chips
- 5px (`--border-radius-300`) — inputs, small media buttons
- 6px (`--border-radius-400`) — secondary surfaces
- 8px (`--border-radius-500`) — buttons (`--border-button-radius`), nav items
- 10px (`--border-radius-600`) — hoverable cards
- 12px (`--border-radius-700`) — cards (`--border-card-radius`), modals
- 14px (`--border-radius-800`) — large media containers
- 16px (`--border-radius-900`) — bento boxes, extra-large surfaces
- 9999px (`--border-radius-round`) — full pills (chip CTAs)

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Flat | `box-shadow: none` | Raw page surfaces, sections without affordance |
| Hairline | `0 1px var(--color-border-base)` | Header bottom edge, table-row dividers |
| Ambient (`--shadow-100`) | 2-layer: `0px 0.7px 1.46px rgba(0,0,0,0.015), 0px 3px 9px rgba(0,0,0,0.031)` | Inline tags, micro-cards |
| Soft (`--shadow-200`) | 4-layer ramp from 0.175px to 18px blur, 1-3% black umbras | Default card lift, button-on-card |
| Deep (`--shadow-300`) | 6-layer ramp from 0.667px to 89px blur, 1-4% black umbras | Hero cards, modal containers |
| Glass nav | `rgba(255,255,255,0.85)` + `backdrop-filter: blur(12px)` | Sticky header, dropdown panels |
| Focus ring | `outline: 2px solid #0075de` + 2px outline-offset | Keyboard focus on every interactive |

### Shadow Philosophy

Notion's shadow system is **cumulative-soft, not directional-hard**. Each elevation level layers 2-6 micro-shadows at incrementally larger blur radii (0.7px → 89px) and incrementally smaller alphas (1.5% → 4%). The total perceived depth is generous, but no single layer dominates — the result is the "ambient lift" of a sheet of paper hovering over another sheet, never the "pop" of a Material elevation. Directional cues (drop-shadow with a Y-offset bias) are absent; shadows are nearly axis-symmetric. This is a deliberate match to the editorial archetype: pages don't have lights and shadows like UI surfaces do — they have presence.

## 7. Do's and Don'ts

**Do's:**
- ✅ **Do** use `#191918` (gray-900) for primary CTAs — Notion's primary action is monochrome black, never blue
- ✅ **Do** use weight 500 (medium) for buttons and links, weight 600 (semibold) for headings, weight 400 (regular) for body — never weight 700 on marketing
- ✅ **Do** apply tight letter-spacing as size grows: `0em` at body, `-0.09375rem` at 42px, `-0.25rem` at 76px hero
- ✅ **Do** use `#dfdcd9` (gray-300) for borders — this is the visible alpha-black-200 equivalent and the canonical hairline
- ✅ **Do** keep section gutters at 160px (`--spacing-160`) — Notion's editorial whitespace is part of the brand
- ✅ **Do** use the warm-neutral grayscale ramp (yellow-brown undertone): `#f9f9f8` → `#f6f5f4` → `#dfdcd9` → `#a39e98` → `#78736f` → `#191918`
- ✅ **Do** layer the 6-step `--shadow-300` for hero cards — the cumulative soft lift is signature
- ✅ **Do** apply `backdrop-filter: blur(12px)` on the global nav with `rgba(255,255,255,0.85)` background
- ✅ **Do** use 8px button radius and 12px card radius — these are the canonical `--border-button-radius` / `--border-card-radius` aliases

**Don'ts:**
- ❌ **Don't** make the primary CTA blue — `#097fe8` (blue-500) is the LINK color, not the action color. Blue links inside a black-CTA system is the brand pattern
- ❌ **Don't** use pure cool gray (`#888`, Tailwind `gray-500` `#6b7280`) — every Notion gray has a yellow undertone; cool gray reads as "wireframe"
- ❌ **Don't** use pure black `#000000` for body text — Notion uses `#191918` (warmed near-black) so text reads as printed ink, not screen black
- ❌ **Don't** use weight 700 (bold) on marketing surfaces — bold is reserved for in-document emphasis only. Headings are weight 600, buttons are weight 500
- ❌ **Don't** apply positive letter-spacing at heading sizes — Notion tracks tight at scale (`-0.09375rem` and below)
- ❌ **Don't** use directional drop-shadows with a Y-bias > 4px on a single layer — Notion's depth is cumulative-soft (6 layers of 1-4% alpha), not directional-hard
- ❌ **Don't** use Geist, Inter, or system-ui directly — the body font is `NotionInter` (a Notion-cut Inter); falling back to vanilla Inter loses the type optimization
- ❌ **Don't** introduce a saturated brand accent on the homepage — saturated hues (red, orange, yellow, teal, purple, pink, brown) are documents-only; the marketing surface stays monochrome with the link blue as the only true color
- ❌ **Don't** apply a backdrop-blur to non-chrome surfaces (cards, modals interiors) — blur is reserved for sticky chrome (nav, dropdown, lightbox)
- ❌ **Don't** round buttons to a pill — Notion's button radius is 8px, not 9999px. Pills are reserved for badge/chip rendering

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|------|-------|-------------|
| xs | < 600px | Mobile portrait. Single-column, hamburger nav, hero headline drops from 76px → 42-48px, section gutter shrinks 160px → 64px |
| sm | 600px | Mobile landscape / phablet. Two-up cards become one-up with stacked content |
| md | 840px | Tablet. Nav remains hamburger; hero retains larger type but body sizes drop one step |
| lg | 1080px | Desktop default. Inline nav appears, multi-up card grids unlock |
| xl | 1280px | Large desktop. Card grids expand to 4-up |
| 2xl | 1440px | Max content width capped; outer gutter expands |

(Additional breakpoints at 800px, 1200px, and 839px appear sparingly for component-specific overrides.)

### Touch Targets

- Minimum tap target: 32px height (`.mediaButton_playIconContainer__bvS_I` `height: 32px`); buttons render at 40-48px effective height.
- Nav items: 8px padding all sides + inherited line-height ≥ 24px → ≥ 40px effective tap target.
- Icon buttons: square ratio with `--icon-button-padding-vertical / -horizontal` (typically 8-12px) → ≥ 32px effective.

### Collapsing Strategy

- **Type**: hero `display-hero` (76px) downscales to ~48px on mobile via responsive `clamp()` derivatives (Tailwind `text-3xl/4xl` substitutes observed). Section headings step from 42px → 32px → 26px.
- **Grid**: 4-up customer logo grid → 2-up at md → 1-up at sm. Card stacks collapse from horizontal-flex to vertical-stack at 600px.
- **Nav**: inline horizontal nav → hamburger overlay. Backdrop-blur preserved across modes.
- **Spacing**: section gutter `--spacing-section` (160px) clamps down at smaller breakpoints to ~64-80px equivalents to keep mobile pages from running absurdly tall.

### Image Behavior

- Product / dashboard imagery is responsive via Next.js `<Image>` with `_next/image?url=...&w=...&q=75` and 384/768/1920 width breakpoints.
- Customer logos in the wall are SVG, fixed-color (white on dark band, monochrome on light band), no responsive scaling beyond container width.
- Hero illustration / device mock uses `--mac-shadow` and `--safari-shadow` tokens — single-instance branded shadow recipes for the device frames only.

## 9. Agent Prompt Guide

### Quick Color Reference

- Primary CTA: Notion Ink (`#191918`) — gray-900
- Primary CTA Hover: Slate 800 (`#31302e`) — gray-800
- Primary CTA Text: Pure White (`#ffffff`)
- Background: Page White (`#ffffff`)
- Soft Surface: Cloud (`#f9f9f8`) — gray-100
- Card / Chip Surface: Paper (`#f6f5f4`) — gray-200
- Heading text: Notion Ink (`#191918`)
- Body text: Notion Ink (`#191918`)
- Muted text: Slate 500 (`#78736f`) — gray-500
- Border / Hairline: Hairline (`#dfdcd9`) — gray-300
- Link: Link Blue (`#097fe8`) — blue-500
- Link Hover: Link Blue Deep (`#005bab`) — blue-700
- Focus Ring: Focus Blue (`#0075de`) — blue-600
- Error: Notion Red (`#f64932`) — red-500
- Success: Notion Green (`#1aae39`) — green-500

### Example Component Prompts

> "Create a hero section on white background `#ffffff`. Headline at 76px NotionInter weight 600, line-height 80px, letter-spacing -0.25rem, color `#191918`. Lead paragraph at 18px weight 400, line-height 28px, letter-spacing -0.0078125rem, color `#191918`, max-width ~640px, 24-28px gap below headline. Two-CTA pair: primary button (`#191918` background, white text, 8px radius, 11px 20px padding, 15px NotionInter weight 500, 'Get Notion free') paired with secondary button (white background, `#191918` text, `#dfdcd9` border, 8px radius, same padding, 'Request a demo'). Section vertical gutter 160px above and below."

> "Create a feature card on white. 32px internal padding, 12px border-radius, 1px solid `#dfdcd9` border. Apply 6-layer cumulative shadow: `0px 0.667px 3.502px rgba(0,0,0,0.012), 0px 2.933px 7.252px rgba(0,0,0,0.016), 0px 7.2px 14.462px rgba(0,0,0,0.020), 0px 13.867px 28.348px rgba(0,0,0,0.024), 0px 23.333px 52.123px rgba(0,0,0,0.030), 0px 36px 89px rgba(0,0,0,0.040)`. Card heading 32px NotionInter weight 600 letter-spacing -0.046875rem color `#191918`, body 16px weight 400 line-height 24px color `#78736f`, optional inline icon at 24px."

> "Create a default badge: 14px NotionInter weight 500 medium, color `#191918`, background `#f6f5f4`, transparent border, 4px border-radius, 1px 7px padding. For info-state badge variant, use `#f2f9ff` background and `#005bab` text. For pill chip variant, set border-radius to 20px and padding 4px 12px."

> "Build the global nav header: full-width sticky bar, background `rgba(255,255,255,0.85)` with `backdrop-filter: blur(12px)`, 1px bottom border `#dfdcd9`. Logo on left (Notion N mark, `#191918`). Nav items: NotionInter 16px weight 500, color `#191918`, 8px horizontal padding 8px vertical, 8px hover background `rgba(0,0,0,0.05)`. Right-side: secondary 'Log in' link in weight 500 followed by primary CTA 'Get Notion free' (`#191918` bg, white text, 8px radius, 11px 20px padding)."

> "Create an editorial pull-quote on a page. Use Lyon Text serif at 42px weight 400 italic, line-height 48px, letter-spacing -0.09375rem, color `#191918`, max-width ~720px, centered. Optional 60px Permanent Marker accent (`#ffb600` color) above as kicker."

> "Create a dark-section hero band: full-width strip with `#191918` background, customer logo wall in white SVG marquee. Above the wall, NotionInter 18px weight 400 white text 'Trusted by 98% of the Forbes Cloud 100' centered. Section vertical padding 80px-128px."

### Iteration Guide

1. **Default to monochrome.** Notion's primary CTA is black, headings are warm near-black, body is warm near-black. If your composition uses any color besides `#191918`, `#ffffff`, or the warm-neutral grays for fill — pause and confirm it's intentional (link, focus, error, success, or campaign accent only).
2. **Match weight to role, never improvise**: weight 600 for headings, weight 500 for buttons/links/nav, weight 400 for body. Weight 700 (bold) is forbidden on marketing surfaces.
3. **Tighten tracking as you scale up**: 0em at body → -0.0078125rem at 18px → -0.0390625rem at 26px → -0.046875rem at 32px → -0.09375rem at 42-64px → -0.25rem at 76px hero. Negative values only.
4. **Border-radius is mid-soft, never pill-extreme**: buttons 8px, cards 12px, badges 4px, inputs 5px. The `--border-radius-round` (≈9999px) exists, but applies only to micro-pill chips, not buttons.
5. **Shadows are layered-soft, never directional-hard**: when you need depth, reach for the 6-layer `--shadow-300` formula instead of inventing a single `0 4px 12px rgba(0,0,0,0.1)`. If you only need a hint of lift, use `--shadow-200` (4-layer) or `--shadow-100` (2-layer).
6. **Use `--color-page` (`#ffffff`) as the canvas, `--color-gray-200` (`#f6f5f4`) as the warm-paper card surface, and `--color-gray-100` (`#f9f9f8`) for the softest tonal break.** Never use a tinted page (no faint blue or purple wash).
7. **Section gutters are 160px (`--spacing-section`)** — generous by SaaS standards. Don't compress to 80px unless you're collapsing for mobile. Internal section gaps stay at 32px.
8. **Glass-blur is for chrome only** — global nav, sticky headers, dropdown menus, lightboxes. Never apply `backdrop-filter` to a static card or modal body. Use the 12px (md) blur as the default; reserve 4px and 16px for tighter or hero-scale moments.

---
<!-- migrated from apps/design/src/data/designs/notion/DESIGN.md -->