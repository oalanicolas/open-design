# GitHub

> Category: Dev Tools
>
> AI-powered developer platform for code collaboration, open source, and software delivery.

## Palette

- **primary:** `#1f883d`
- **secondary:** `#f6f8fa`
- **tertiary:** `#0969da`
- **neutral:** `#59636e`
- **surface:** `#ffffff`
- **text:** `#1f2328`
- **text-muted:** `#59636e`
- **border:** `#d1d9e0`
- **error:** `#d1242f`
- **success:** `#1a7f37`
- **accent:** `#0969da`
- **emphasis:** `#25292e`
- **on-emphasis:** `#ffffff`
- **attention:** `#9a6700`
- **canvas-dark:** `#0d1117`
- **fg-on-dark:** `#f0f6fc`
- **accent-muted:** `#ddf4ff`
- **bg-muted:** `#f6f8fa`

## Overview

GitHub's marketing surface is rendered through Primer, the design system that governs every product, doc, and dotcom touchpoint at GitHub. The look is dev-tooling at scale: Mona Sans across the type stack, the canonical Primer green for primary CTAs, the canonical Primer blue for accents and links, and a flat 6px corner-radius applied uniformly across buttons and cards. There is no glassmorphism, no gradient hero pattern, no radical scale jumps — the system trades visual flair for reliability under dense information layouts (repo trees, diffs, pull request lists, marketing comparison tables). Voice tracks the visual: terse, function-over-form, dev-tooling vocabulary.

## Colors

The palette is functional, not decorative. Every slot is named by *role* (`bgColor-default`, `fgColor-muted`, `borderColor-default`, `bgColor-accent-emphasis`) rather than by hue, so the same component renders correctly in light and dark mode by re-targeting the same token to a different hex.

- **Primary `#1f883d`** — Primer green, sourced from `--button-primary-bgColor-rest` which resolves to `--bgColor-success-emphasis`. Reserved for the most prominent CTA on a surface (Sign up, Get started, primary commit action). Pairs with `#ffffff` foreground.
- **Tertiary / Accent `#0969da`** — Primer blue. The canonical link, ghost-button text, and selected-state color (`--fgColor-accent`, `--bgColor-accent-emphasis`). The accent doubles as the system's brand-recognition anchor.
- **Neutral `#59636e`** — Muted text and icons (`--fgColor-muted`). Used for secondary metadata: timestamps, file counts, helper text below inputs.
- **Surface `#ffffff`** and **canvas-dark `#0d1117`** — light- and dark-mode page surfaces. The dark canvas is sourced from a literal hex declaration on `.global-banner--universe_26_cfs` — Primer's actual dark token resolves through the same path.
- **Border `#d1d9e0`** — single hairline value across cards, inputs, button outlines. There is intentionally only one default border color — depth is communicated by surface contrast, not by varying border opacity.
- **Error / Success / Attention** — Primer's full semantic family is present: `--fgColor-danger` (#d1242f), `--fgColor-success` (#1a7f37), `--fgColor-attention` (#9a6700). All emphasis variants exist (`bgColor-danger-emphasis` #cf222e for destructive CTAs).
- **Alpha tokens** — Primer ships several alpha-bearing tokens (e.g. `--borderColor-muted: #d1d9e0b3`, `--header-fgColor-default: #ffffffb3` at 70% opacity, the marketing-mktg secondary action `#1f232866`). The `@google/design.md` spec accepts only 6-digit hex, so alpha was dropped in the frontmatter; consumers should re-apply the 70% / 40% opacity in CSS when reproducing those translucent surfaces.

## Typography

The stack is **Mona Sans** for everything UI and marketing, **Monaspace Neon** for code, with `Mona Sans Fallback` and `Mona Sans Header Fallback` declared as `local(Arial)` / `local(Arial Bold)` faces tuned with `size-adjust` and `ascent-override` to minimize CLS while the variable webfont loads. Mona Sans is a variable font (`200 900` weight, `75% 125%` stretch) — the system can dial weight, width, and optical size as a single axis sweep, but the rendered surface uses three discrete weights:

- **400 normal** — body copy, default form inputs.
- **500 medium** — button labels (`.btn` rule explicitly sets `var(--base-text-weight-medium, 500)`).
- **600 semibold** — headings, section titles, and marketing CTAs (`.btn-mktg`, `.btn-large-mktg`).

The size scale (`--base-text-size-xs/sm/md/lg/xl/2xl`) is geometric, anchored at 1rem (`md`):

| Token | px | Use |
|---|---|---|
| `--base-text-size-xs` | 12px | small body, captions, secondary metadata |
| `--base-text-size-sm` | 14px | default body, button labels, form inputs |
| `--base-text-size-md` | 16px | body-large, h4, large form input |
| `--base-text-size-lg` | 20px | h3 / `--text-title-size-medium` |
| `--base-text-size-xl` | 32px | h2 / `--text-title-size-large` |
| `--base-text-size-2xl` | 40px | h1 / `--text-display-size` |

Code is rendered in **Monaspace Neon**, a self-hosted variable font (`100 900`) tuned for source readability — used in code blocks and the file tree.

There are intentional non-rules: `font-size: inherit` is the most common declaration on `.btn`, `.btn-large`, `.btn-link` (3 occurrences each in the raw inventory) — buttons inherit size from their parent surface unless the marketing variants (`.btn-mktg` 1rem, `.btn-large-mktg` 1.25rem) override.

## Layout

Spacing is a powers-of-two ladder driven by the `--base-size-*` tokens, with values from `--base-size-4` (4px) through `--base-size-48` (48px). Container padding tokens (`--stack-padding-condensed: 8px`, `--stack-padding-normal: 16px`, `--stack-padding-spacious: 24px`) wrap the same scale at three semantic stops to drive component density variants without local overrides.

The radius philosophy is **moderate-flat**: `6px` (`--borderRadius-medium`) on buttons and cards, `3px` (`--borderRadius-small`) on inputs and tag chips, `12px` (`--borderRadius-large`) for elevated containers, and `9999px` for full-pill avatars and counters. Inputs are deliberately tighter (3px) than buttons (6px) — a long-standing Primer convention that makes form fields read as "input slots" rather than "card-like surfaces."

The grid is fluid: marketing surfaces use container widths set by `.container-xl`-style wrappers; product surfaces (repo, PR, issue lists) use a 12-column flex grid that reflows at `768px` and `1012px` breakpoints (Primer canonical). The implication for code generation: prefer flex / CSS Grid with `gap` instead of margin chains, and target the existing `--base-size-*` ladder rather than introducing new pixel values.

## Elevation & Depth

Primer is intentionally low-elevation. The system ships shadow tokens (`--shadow-resting-small`, `--shadow-resting-medium`, `--shadow-floating-small`, `--shadow-floating-medium`) that are used sparingly — popovers, dialogs, hovered cards. The marketing surface relies on:

1. **Border + surface contrast** as the dominant depth cue (default `#d1d9e0` border on `#ffffff` canvas).
2. **Background tonal shift** for recessed content (`--bgColor-muted` `#f6f8fa` for code blocks, table headers, callouts).
3. **Emphasis surfaces** (`--bgColor-emphasis` `#25292e`) for the dark global header and footer — the only large dark blocks on the otherwise light canvas.

Avoid layered shadows. Avoid glass / blur. The system's depth language is contrast and outline, not blur.

## Shapes

Corners are uniformly soft-rectangular at `6px`, with three exceptions:

- **Inputs at `3px`** — tighter, more form-like.
- **Counters, avatars, status pills at `9999px`** — full-pill (`--borderRadius-full` resolves to ~10000px in the source).
- **Marketing CTAs at `0.375rem` (6px) or `0.5rem` (8px) for `.btn-large`** — slight upscale on hero buttons.

Iconography uses **Octicons**, GitHub's open-source icon set, sized via the `.octicon` utility class at 16px / 24px / 32px. Icon color is functional: `--fgColor-muted` by default, `--fgColor-accent` on hover when inside `.btn-octicon`.

## Components

The CSS evidence is dominated by **buttons** (70 distinct `color` declarations, 32 distinct `background-color` declarations across `.btn` variants). Variants:

- **`.btn` (default)** — neutral fill `--button-default-bgColor-rest` (`#f6f8fa`), text `--button-default-fgColor-rest` (`#1f2328`), border `--borderColor-default` (`#d1d9e0`), radius 6px, padding `5px 16px`, font-weight 500. This is the *canonical secondary*.
- **`.btn-primary`** — green fill `#1f883d`, text `#ffffff`. The most prominent CTA, surfaced once or twice per page.
- **`.btn-outline`** — transparent fill, accent text `#0969da`, accent-tinted hover. Used for tertiary CTAs alongside a primary.
- **`.btn-danger`** — red fill `#cf222e` for destructive actions.
- **`.btn-link` / `.btn-invisible`** — zero background, accent text `#0969da`. Functions as inline link with button affordances.
- **`.btn-mktg`** — marketing variant. `0.375rem` radius, `0.9rem 1.5rem 1.1rem` padding (asymmetric vertical), font-weight 700 (heavier than product `.btn`'s 500), 1rem font-size. Used on the homepage hero. **Note:** `.btn-large-mktg` carries `16px 30px 20px !important` padding and 1.25rem font-size — explicit marketing-only overrides outside the standard ladder.
- **`.btn-signup-mktg`** — distinct white text on a darker background, used as a hero-CTA variant.

The `preview_tokens` block resolves the **default product `.btn-primary`** (`#1f883d` green) as `button_primary_bg` because that is the canonical CTA across product, docs, and authenticated surfaces. Marketing pages render the same brand green via the same token through `.btn-mktg.btn-primary-mktg`. Override locally if reproducing a hero with the white-on-dark `.btn-signup-mktg` variant.

**Cards** appear in the CSS only via `.card-filter-autocomplete-dropdown` rules — Primer's broader card surfaces are composed from `.Box` (`Box`, `Box--condensed`, `Box--spacious`) which carries `--borderRadius-medium` (6px), `--borderColor-default` border, and `--bgColor-default` background. Padding is driven by `--stack-padding-condensed` / `-normal` / `-spacious`. The `card_radius: 6px` in `preview_tokens` is sourced from this Box convention because the `.card-*` raw extraction matched only the autocomplete-dropdown selected-state, not a generic card. For component generation, treat `Box` as the canonical card primitive.

**Inputs** carry `border-radius: 3px` (most-common from raw inventory, sourced from `.input-parsed-symbol` and `.search-with-dialog`), padding `5px 12px` for medium, font-weight `--base-text-weight-semibold` (600) for labeled inputs in authentication forms. The `.input-contrast` modifier keeps the input white on `#fff` canvas — used when an input sits on a tinted background. Larger inputs use `.input-lg` (16px font-size); smaller use `.input-sm` (12px). Focus state is the canonical Primer focus ring: 2px solid `--focus-outlineColor` (resolves to `#0969da` accent in light mode).

**Navigation** is the dark `--bgColor-emphasis` `#25292e` global header (`.AppHeader`) with `--header-fgColor-default` text at 70% opacity (`#ffffffb3`), and the `--header-fgColor-logo` `#f0f6fc` for the GitHub mark. Search inside the header uses `.AppHeader-search` with `--bgColor-muted` background — recessed against the dark surrounding band.

**Badges, counters, tag chips** — Primer ships `.Counter`, `.Label`, `.IssueLabel`, `.topictag` — all at full-pill radius (`--borderRadius-full`), neutral `#f6f8fa` or accent-muted `#ddf4ff` background, semibold weight. The badge raw inventory is sparse (only 1 declaration matched `.tag-input-container`), so badge appearance was inferred from Primer convention rather than literal extraction.

### Implementation notes for code generation

- **Token namespace.** Use Primer functional names (`--bgColor-default`, `--fgColor-accent`, `--button-primary-bgColor-rest`) rather than coercing to Tailwind defaults. The system's identity *is* its token namespace.
- **Color mode.** Light mode is the default in extracted CSS. Dark mode resolves through `[data-color-mode=dark]` selectors; matching pairs exist for every token (e.g. `--bgColor-default: #fff` light → `#0d1117` dark).
- **Don't invent radii.** The system ships exactly four canonical values (3px, 6px, 12px, full-pill). New values should be the exception, justified by component anatomy.
- **Buttons are radius-6, not pill.** Despite `--borderRadius-full` existing, the most-common button radius in the extracted CSS is **6px** (4 occurrences) — not the pill or square. Reproduce buttons with 6px corners unless replicating a counter / avatar / status pill explicitly.
- **Stack: GitHub Pages + Contentful.** The hosting and CMS are detected, but the rendered HTML/CSS is hand-authored Primer. Don't generate Contentful adapters — generate clean Primer-tokenized components.

## Do's and Don'ts

**Do**

- Use `--button-primary-bgColor-rest` for the single most prominent CTA per surface; downgrade everything else to `.btn` (neutral) or `.btn-outline` (ghost).
- Use `--fgColor-muted` for secondary metadata; do not introduce a new gray.
- Reach for the existing `--base-size-*` ladder for any spacing decision; default to `--stack-padding-normal` (16px) when in doubt.
- Render code in Monaspace Neon at 14px / 1.5 line-height — that's the canonical Primer code rendering.
- Treat the dark `--bgColor-emphasis` `#25292e` as a navigation / footer convention, not a body content surface.

**Don't**

- Don't introduce a new green or blue. The Primer green and Primer blue are brand-recognition anchors — substituting them breaks the system identity even if the contrast ratio is similar.
- Don't put pill (`9999px`) corners on buttons. Buttons are 6px. Pill is reserved for counters, avatars, status indicators.
- Don't stack shadows. Primer's depth language is border + surface contrast.
- Don't override font-weight on `.btn` to 600 in product surfaces. Product `.btn` is weight 500; only marketing `.btn-mktg` jumps to 700.
- Don't substitute `--fontStack-system` on a product surface when Mona Sans loads. The system fallback (`-apple-system, BlinkMacSystemFont, "Segoe UI"…`) is for the brief pre-load window only — use `Mona Sans Fallback` and `Mona Sans Header Fallback` (declared `@font-face` faces) to keep the pre-load metrics close to the variable face.
- Don't introduce alpha-bearing colors in DESIGN.md frontmatter — re-apply the alpha (e.g. `#d1d9e0b3` = 70%) in CSS at the consumption site instead.

## Implementation

- **Stack**: GitHub Pages (hosting) + Contentful (CMS). Rendered HTML is hand-authored Primer-tokenized markup; the CSS is the Primer Stylesheet (Primer v8+ functional tokens) compiled into the dotcom bundle.
- **Tailwind**: not used. Primer ships its own CSS utility / token layer (`@primer/css`, `@primer/primitives`). Do not coerce to Tailwind class names; coerce to Primer class names (`.btn`, `.btn-primary`, `.Box`, `.Box--spacious`, `.color-fg-muted`, `.f4`, `.text-bold`).
- **Component source root**: external — Primer is published at `https://github.com/primer/css` and `https://github.com/primer/primitives`. Token resolution chain: `@primer/primitives` → `@primer/css` → dotcom CSS bundle.
- **Token build**: when porting, regenerate from `@primer/primitives` rather than hand-copying the hex values in this file. The hex values here are pinned to the snapshot extracted from `https://github.com` on 2026-04-27 and may drift on the next Primer release.
- **Self-hosted fonts**: `Mona Sans VF` (`/assets/MonaSansVF-wdth-wght-opsz-902d64c7ad02.woff2`), `Mona Sans Mono VF` (`/assets/MonaSansMonoVF-wght-04a1e3036ddf.woff2`), `Hubot Sans` (`/assets/hubot-sans-597e45ee1797.woff2`), `Monaspace Neon` (`/static/fonts/github/monaspace-neon.woff2`). All variable, all `font-display: swap`. Mirror the `Mona Sans Fallback` and `Mona Sans Header Fallback` faces (`size-adjust: 108.5%` / `102.7%`, `ascent-override: 82%`) to minimize CLS.
- **Token → utility mapping (canonical)**:
  - `--bgColor-default` → `.color-bg-default` / `.bg-default`
  - `--fgColor-default` → `.color-fg-default` / `.text-default`
  - `--fgColor-muted` → `.color-fg-muted`
  - `--fgColor-accent` → `.color-fg-accent`
  - `--borderColor-default` → `.color-border-default` / `.border`
  - `--borderRadius-medium` → `.rounded-2`
  - `--base-size-16` → `.p-3` / `.m-3` (Primer's spacing utility maps to a fixed scale; 16px = step 3)
  - `--bgColor-success-emphasis` → `.color-bg-success-emphasis`
- **Regenerate command**: this DESIGN.md is generated from a CSS extraction snapshot, not from the live Primer registry. To regenerate from Primer source, run the consumer's build against `@primer/primitives@latest` and re-export the resolved hex map.

## Agent Implementation Contract

**Primary goal.** Recreate Primer-backed GitHub: functional light canvas, Mona Sans, green primary CTA, blue links, 6px controls, muted borders, and developer tooling density. The UI should feel practical before it feels branded.

**Tailwind/shadcn conversion.** Map `--background` to `#ffffff`, `--foreground` to `#1f2328`, `--primary` to `#1f883d`, `--primary-foreground` to `#ffffff`, `--secondary` to `#f6f8fa`, `--accent` to `#0969da`, `--muted-foreground` to `#59636e`, `--border` to `#d1d9e0`, `--ring` to `#0969da`, and `--radius` to `0.375rem`. Override shadcn secondary buttons to look like Primer outline/default controls, not filled gray pills.

**Responsive behavior.** Preserve information density while stacking content predictably: repo-like cards become single column, nav condenses, and metadata remains visible. Use Primer breakpoints around 768px and 1012px when possible.

**Use.** Green only for primary commit/signup actions, blue for links and selected states, gray muted metadata, Octicon-style icons, and border-first depth.

**Avoid.** Large rounded SaaS cards, saturated gradients, purple accents, heavy shadows, centered marketing-only spacing on product surfaces, and non-Primer icon weights.

**Known gaps for agents.** Live Primer has many semantic aliases and dark-mode remaps. If generating with Tailwind/shadcn, prefer role slots over hard-coded one-off hexes so dark surfaces can be added later without rewriting components.

---
<!-- migrated from apps/design/src/data/designs/github/DESIGN.md -->