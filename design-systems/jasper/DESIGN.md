# Jasper

> Category: AI & LLM
>
> AI marketing platform for brand-safe campaigns, content, and agentic workflows.

## Palette

- **primary:** `#fa4028`
- **secondary:** `#00063d`
- **tertiary:** `#ffe8e2`
- **neutral:** `#262627`
- **surface:** `#ffffff`
- **text:** `#00063d`
- **text-muted:** `#5e5d5f`
- **border:** `#00063d`
- **error:** `#801a10`
- **success:** `#207a00`
- **flame-100:** `#fffdfc`
- **flame-200:** `#fff7f5`
- **flame-300:** `#ffe8e2`
- **flame-400:** `#ffb3a3`
- **flame-500:** `#fa7560`
- **flame-600:** `#fa4028`
- **flame-700:** `#801a10`
- **flame-800:** `#410d07`

# Jasper — Design System

## 1. Visual Theme & Atmosphere

Jasper's marketing surface lives at the intersection of **pastel-blocked editorial** and **AI-tooling product chrome**. The palette anchors on a single hot signature — `#fa4028` flame-600, the iconic Jasper brand orange — and surrounds it with chunky, hand-mixed pastel cards in sky-blue, mint, coral, butter-yellow, pink, and violet. Every surface is hard-bordered in deep navy `#00063d`, then floated on a layered ten-stop drop shadow that gives the whole page a tactile, paper-cutout feel. The result is closer to a contemporary marketing magazine than to a SaaS dashboard.

Typography is split between a serif-leaning **variable display face** ("Feature", weight 100–900) for headlines and a clean **geometric sans** ("ABC ROM", weight 450/500/600/700 + italics) for everything else, with **ABC ROM Mono** reserved for eyebrows, labels, and badge text. Headlines lean into negative tracking (`-0.03em` for display, `-0.02em` for h2/h3) and tight 1.05–1.1 line-heights, which gives the type its premium-but-confident rhythm. The variable font's range across 100–900 weights is exposed only sparingly — most headlines settle around weight 450, treating mass as a quiet luxury rather than a shouted statement.

Surface treatment is the most distinctive choice: every card is **bordered in 1px deep navy**, fills with a flat pastel swatch, and stacks a multi-layer shadow that reads as ambient depth without ever turning glassy. There are no gradients on cards, no backdrop-blur, no glassmorphism — the depth is engineered entirely from layered hex-with-alpha shadow stops. Buttons are deliberately small-radius (5px), so the system reads as **flat-but-substantial** rather than soft.

The single most distinctive visual choice: **the deep-navy border + pastel fill + ten-stop shadow combo on cards.** Reproduce that, and the brand is unmistakable.

**Key Characteristics:**
- Flame-600 `#fa4028` is the only saturated color used at full intensity — everything else is either pastel or deep navy
- Deep navy `#00063d` (blue-800) does double duty as text, border, and dark surface
- Cards always carry a 1px navy border AND a layered shadow (never one without the other)
- Display type is a variable serif ("Feature"); body is a humanist sans ("ABC ROM")
- Tracking is tight at display sizes (`-0.03em`) and relaxes to `-0.01em` at body
- Border-radius sits between 5px (buttons) and 20px (cards) — there is no large rounding
- Fluid type via `clamp()` — display scales 40px → 80px across the viewport
- 12-column 90rem grid with `--site--gutter: 1rem` — generous whitespace, never cramped
- Inputs intentionally hard-edged (0px radius) — they read as legible structure, not decorative chrome
- No backdrop-blur, no glassmorphism — depth is engineered through shadow stacks, not transparency

## 2. Color Palette & Roles

### Primary

- **Jasper Flame** (`#fa4028`): `--swatch--flame-600`. Brand identity — primary CTA fill, text-selection background, link accent. Used sparingly but unmistakably.
- **Flame Hover** (`#801a10`): `--swatch--flame-700`. Primary CTA hover — burnt-down version of brand orange.
- **Flame Wash** (`#fffdfc`): `--swatch--flame-100`. CTA hover text — a near-white with the warmth of flame.

### Brand & Dark

- **Jasper Navy** (`#00063d`): `--swatch--blue-800`. Aliased as `--swatch--brand-text`. Primary heading, body text, and the hairline border that frames every card. The single most-referenced semantic color (156 references).
- **Deep Indigo** (`#0011a7`): `--swatch--blue-700`. Secondary brand-immersive sections, link visited states.
- **Deep Plum** (`#1b0e3c`): `--swatch--violet-800`. Used in dark-section illustrations.

### Accent Colors

- **Sky Pastel** (`#ceebff`): `--swatch--blue-300`. Default card fill — most-used card background (15 occurrences).
- **Coral Pastel** (`#ffe8e2`): `--swatch--flame-300`. Warm card / badge fill (12 occurrences).
- **Mint Pastel** (`#e6ffd9`): `--swatch--green-300`. Success-leaning card / badge fill (10 occurrences).
- **Butter Pastel** (`#fffbb7`): `--swatch--yellow-500`. Highlighter card.
- **Pink Pastel** (`#ffe6f3`): `--swatch--pink-400`. Soft creative card.
- **Lilac Pastel** (`#e7e3f7`): `--swatch--violet-400`. Tertiary creative card.
- **AI Green** (`#45ff00`): `--swatch--green-600`. Vivid AI-accent — used in product illustrations of agent activity.

### Interactive

- **Card Hover Sky** (`#81cbff`): `--swatch--blue-400`. Card background on hover — saturates the sky pastel one step.
- **Card Hover Butter** (`#fff67d`): `--swatch--yellow-600`. Yellow-card hover.
- **Card Hover Coral** (`#fa7560`): `--swatch--flame-500`. Coral-card hover.
- **Selection** (`#fa4028`): from `--selection--background` → `--swatch--flame-600`. Text-selection hue — the brand orange.
- **Focus Ring** (`#1378d1`): `--accessible-components--dodger-blue`. Accessibility focus accent (only used for outline color when keyboard-focused).
- **Input Focus Glow** (`#0095ff`): `--swatch--blue-500`. Soft glow on focused input via `box-shadow: 0 0 5px 0`.

### Neutral Scale

- **Off-White** (`#f9f9f9`): `--swatch--dark-50`. Subtle alternate surface.
- **Light-100** (`#ffffff`): `--swatch--light-100`. Page background.
- **Light-200** (`#f2f2f3`): `--swatch--light-200`. Background-secondary.
- **Dark-100** (`#f2f2f3`) → **Dark-200** (`#e0e0e1`) → **Dark-300** (`#cfcfd0`) → **Dark-400** (`#bbbabc`) → **Dark-500** (`#9b9b9b`) → **Dark-600** (`#7d7d7e`) → **Dark-700** (`#5e5d5f`) → **Dark-800** (`#515052`) → **Dark-900** (`#262627`). Full ten-step grayscale; `dark-700` is the canonical muted body, `dark-900` is the footer / dark-section text.

### Surface & Borders

- **Default border**: `#00063d` (`--border` resolves to `--swatch--blue-800`). Same hex as body text — borders read as engraved hairlines, not separations.
- **Border width**: `0.0625rem` (1px) via `--border-width--main`. Always 1px — there is no thicker default.
- **Background-secondary**: `#f2f2f3` (`--background-secondary` → `--swatch--light-200`). Used for muted alternating sections.

### Shadow Colors

Shadows on Jasper cards are NOT tinted — they're stacked layers of black at decreasing opacity, from 1% to 12.5%:
`#0000` → `#0001` → `#00000016` → `#00000018` → `#0000001a` → `#0000001d` → `#0000001e` → `#0000001f` → `#00000020` → `#0002`. The compounding produces a soft, neutral elevation that doesn't warm or cool the card fill underneath.

### Color Philosophy

Jasper's palette is built on a **single hot anchor** (`#fa4028` flame-600) surrounded by a **library of pastels** that are never used at full saturation. The only aggressively-saturated color on the page is the brand orange itself — and it appears only on primary CTAs, the selection state, and the wordmark. This is the signature: one loud color, dozens of quiet ones, all framed in the same deep navy. The pastel cards rotate through hues so that the page reads as a curated zine rather than a uniform product grid. Body text is never pure black — it's `#00063d` navy, which is warmer in tone and reinforces the editorial feel.

## 3. Typography Rules

### Font Family

**Display:** "Feature" (variable, 100–900, upright + italic). Self-hosted as a `.ttf` variable font. Falls back to Georgia, then sans-serif. Used exclusively for h1–h5 and display sizes.

**Body:** "ABC ROM" (450, 500, 600, 700 + italics for each weight). Self-hosted in `.woff2`/`.woff`/`.otf`. Falls back to Arial, then sans-serif. Used for everything that is not a heading.

**Mono:** "ABC ROM Mono" (450 only). Used for eyebrows, labels, badge text, and code. Adds a subtle "engineered" texture without breaking the editorial voice.

**OpenType features:** No `font-feature-settings` overrides detected on the source. The fonts ship with their default features (kerning, standard ligatures); the source does not opt into stylistic sets, tabular numerals, or contextual alternates explicitly.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Features | Notes |
|---|---|---|---|---|---|---|---|
| display-hero | Feature | 5rem (80px) — fluid from 2.5rem | 450 | 1.05 | -0.03em | — | `clamp(2.5rem, …, 5rem)`; reserved for above-the-fold hero |
| display-large (h1) | Feature | 3.375rem (54px) — fluid from 2.375rem | 450 | 1.05 | -0.03em | — | `clamp(2.375rem, …, 3.375rem)`; section opener |
| section-heading (h2) | Feature | 2.375rem (38px) | 450 | 1.1 | -0.02em | — | Fixed size — h2 does not scale fluid |
| subheading-large (h3) | Feature | 1.75rem (28px) | 450 | 1.1 | -0.02em | — | Fixed size |
| subheading (h4) | Feature | 1.5rem (24px) | 450 | 1.1 | -0.02em | — | Fixed size |
| subheading-small (h5) | Feature | 1.25rem (20px) | 500 | 1.2 | -0.01em | — | First role to bump weight to 500 |
| body-large | ABC ROM | 1.125rem (18px) | 450 | 1.4 | -0.01em | — | Lede paragraphs, key value-prop copy |
| body | ABC ROM | 1rem (16px) | 450 | 1.4 | -0.01em | — | Default body |
| body-small | ABC ROM | 0.875rem (14px) | 450 | 1.4 | -0.01em | — | Footnotes, dense list copy |
| button | ABC ROM | 1rem (16px) | 500 | 1.2 | -0.01em | — | Always weight 500 — only shipping bump above body |
| link | ABC ROM | 1rem (16px) | 500 | 1.4 | -0.01em | — | Same family as body, weight bump indicates affordance |
| caption | ABC ROM | 0.75rem (12px) | 450 | 1.3 | 0em | — | Tracking releases at small sizes |
| caption-small | ABC ROM Mono | 0.75rem (12px) | 450 | 1.2 | 0em | — | Mono eyebrows / labels |
| code-body | ABC ROM Mono | 0.875rem (14px) | 450 | 1.4 | 0em | — | Inline / block code |

### Principles

- Headlines use the variable serif "Feature" — body uses the geometric sans "ABC ROM". The pairing is intentional and the fonts NEVER swap: don't set body in Feature, don't set h1 in ABC ROM.
- Display weight is **450**, not 700. Weight 450 reads as the default expression of Feature; bolder weights (500–900) are reserved for accent words inside a heading.
- Tracking tightens as the type grows: `-0.03em` at display, `-0.02em` at h2/h3/h4, `-0.01em` at h5/body, `0em` at caption. This is a deliberate optical-correction ramp — never apply uniform tracking.
- Buttons jump to weight 500 (one step above body's 450). This is the system's only emphasis bump for interactive copy.
- ABC ROM Mono is for eyebrows and labels, not for prose. If a sentence is more than ~40 chars, switch back to ABC ROM.
- Display headlines always sit on tight line-heights (1.05). Body never goes below 1.4.

## 4. Components

### Buttons

The button system uses three explicit variants (primary, secondary, tertiary) plus an implicit ghost. Border-radius is **5px** across all variants — never pill, never sharp. The most-common padding for primary is `16px 20px`; secondary collapses to `11px 18px 12px` (asymmetric bottom-padding to optically center the cap-height).

**Jasper Flame** (`button-primary`)
- Background: `#fa4028` (flame-600)
- Text: `#ffffff`
- Border: `#fa4028` (1px solid)
- Padding: 16px 20px
- Radius: 5px
- Font: 16px ABC ROM weight 500
- Hover: background `#801a10` (flame-700), text `#fffdfc` (flame-100), border `#801a10`
- Use: Primary CTA — "Get a demo", "Free trial", "Start free"

**Outlined Navy** (`button-secondary`)
- Background: `transparent`
- Text: `#00063d` (blue-800 / brand-text)
- Border: `#00063d` (1px solid)
- Padding: 11px 18px 12px
- Radius: 5px
- Font: 16px ABC ROM weight 500
- Hover: background `#00063d` (fills navy on hover), text `#ffffff`, border stays navy
- Use: Secondary actions — "Watch overview", "Learn more"

**Solid Navy** (`button-tertiary`)
- Background: `#00063d` (blue-800)
- Text: `#ffffff`
- Border: `#00063d`
- Padding: 8px 16px (`.5rem 1rem`)
- Radius: 5px
- Font: 14px (`text-small`) ABC ROM weight 500
- Use: In-card pinned CTAs, dense nav items

**Ghost Navy** (`button-ghost`)
- Background: `transparent`
- Text: `#00063d`
- Border: `transparent`
- Padding: 12px 18px
- Radius: 5px
- Font: 16px ABC ROM weight 500
- Use: Tertiary actions, "Cancel" pairings

### Cards & Containers

The card is the **single most expressive component** in the system. It always combines four ingredients: a pastel fill, a 1px navy border, 20px corner radius, and a layered ten-stop shadow.

**Default Card** (`card`)
- Background: `#ceebff` (blue-300, sky pastel — most-used card fill)
- Border: `#00063d` 1px solid
- Radius: 20px
- Shadow: `0 0 #0000, 0 .3px #0001, 0 .6px .1px #00000016, 0 1px .2px #00000018, 0 1.8px .5px #0000001a, 0 8.1px 4px #0000001d, 0 13.2px 7px #0000001e, 0 22px 12.3px #0000001f, 0 38px 22.1px #00000020, 0 72.6px 43.4px #0002`
- Padding: 24px (`var(--_spacing---space--4)` is the most-common value at 11/99 occurrences)
- Hover: background steps up one shade — `#81cbff` (blue-400). Cards also scale to `scale(1.05)` on hover.

**Flame Card** (`card-flame`) — same anatomy, fill `#ffe8e2` (flame-300), hover `#fa7560` (flame-500).

**Mint Card** (`card-mint`) — same anatomy, fill `#e6ffd9` (green-300), hover `#96ff6f` (green-500).

**Butter Card** — fill `#fffbb7` (yellow-500), hover `#fff67d` (yellow-600). Pink, lilac, and coral cards follow the same pattern.

The XL variant (`card-2`) bumps radius to 32px (`2rem`) and uses fluid padding (`3.571vw` on desktop). This is reserved for hero cards.

### Inputs & Forms

This is a marketing surface with light form usage; inputs are intentionally **unstyled** in the editorial sense.

**Text Input** (`input-text`)
- Background: `#ffffff`
- Text: `#00063d` (blue-800)
- Border: `#00063d` 1px solid (typically rendered as `border-bottom` only on hero forms)
- Radius: 0px (hard edges — most-common input radius)
- Padding: 8px 12px
- Focus: border becomes `#0095ff` (blue-500), with a soft glow `box-shadow: 0 0 5px 0 #0095ff`
- Placeholder color: `#64748b` (slate)

Input radius being 0px is a deliberate choice — Jasper inputs read as legible text-fields, not decorative widgets.

### Badges / Tags / Pills

Badges run the rainbow of pastel fills, always paired with their deeper-tone text variant.

**Default Badge** (`badge-default`)
- Background: `#e6ffd9` (green-300)
- Text: `#103a00` (green-800)
- Border: `transparent`
- Radius: 9999px (pill — `var(--radius--round)`)
- Padding: 2px 8px
- Font: 12px ABC ROM Mono weight 450

**Flame Badge** (`badge-flame`) — fill `#ffe8e2`, text `#801a10` (flame-700).

Some product-zine badges rotate (`transform: rotate(-7deg)` or `rotate(-22deg)`) and stack on cards — this is decorative, not structural.

### Navigation

**Header Nav** (`nav-header`)
- Background: `#ffffff`
- Text: `#00063d`
- Border-bottom: `#00063d` 1px solid (engraved hairline that separates nav from page)
- Height: ~72px
- Padding: 16px 24px
- Active link color: `#fa4028` (flame-600) — the brand orange surfaces only on the active item
- Hover: background `#f2f2f3` (light-200) for nav-pills

There is no backdrop-blur on the header — it's a solid white bar that scrolls with the content.

### Decorative Elements

- **Layered card shadows** — the ten-stop shadow stack is the brand's elevation signature. Use it on elevated cards, never on flat list items.
- **Rotated badges** — `rotate(-7deg)` or `rotate(-22deg)` badges stuck to cards, mimicking sticker labels in a printed zine.
- **`scale(1.05)` to `scale(1.8)` on hover** — illustrative card images zoom on hover (`scale(1.8)` is the most-common transform), giving the page a tactile "lean in" feel.
- **Hand-mixed pastel grid** — the column-grid (12-col, 90rem max) breaks into pastel cards in a deliberately uneven rhythm.

## 5. Layout Principles

### Spacing System

Base unit is `0.5rem` (8px). The spacing scale is non-linear after `space--5`, jumping in larger steps to support generous editorial whitespace.

- `space--1` → 8px (0.5rem)
- `space--2` → 12px (0.75rem)
- `space--3` → 16px (1rem) — also the value of `--site--gutter`
- `space--3-5` → 20px (1.25rem)
- `space--4` → 24px (1.5rem)
- `space--5` → 32px (2rem)
- `space--6` → 32–40px (`clamp(2rem, …, 2.5rem)`) — fluid
- `space--7` → 48px (3rem)
- `space--8` → 64px (4rem)
- `space--9` → 80px (5rem)

### Grid & Container

- **Site width**: `90rem` (1440px) via `--site--width`.
- **Column count**: 12 via `--site--column-count`.
- **Site gutter**: 1rem (16px) via `--site--gutter`.
- **Site margin**: fluid via `--site--margin`. Generous on desktop; collapses on mobile.
- **Container--main**: the primary content max-width.
- **Hero pattern**: full-bleed background, content constrained to `container--main`, with the hero card breaking out via `--breakout-start` / `--breakout-end`.
- **Multi-column patterns**: 12-col (single-column hero), 6-col (split text/image), 4-col (three-up card row), 3-col (four-up card row).

### Whitespace Philosophy

Jasper's spacing density classifies as "very-roomy" — the page breathes. Section vertical rhythm is anchored by `--section-space--main` (fluid clamp), with `xsmall` (16–32px), `small`, `large`, and `page-top` variants. Whitespace is not "negative space" here — it's the silence between editorial blocks that lets each pastel card stand on its own. Never crush sections together to fit more above the fold; let the page scroll.

### Border Radius Scale

- `0px` (none): inputs, hard-edged structural elements
- `4px` (xs / `.25rem`): legacy buttons, inline pills
- `5px`: the canonical button radius — the system's signature interactive shape
- `8px` (sm / `--radius--small`): nav pills, small chips
- `16px` (md / `--radius--main`): mid-size containers
- `20px`: the default card radius — the system's most distinctive choice
- `32px` (xl): hero cards, brand-immersive blocks
- `9999px` (full / `--radius--round`): pill badges

## 6. Depth & Elevation

| Level | Treatment | Use |
|---|---|---|
| Flat | `box-shadow: none` | Default text, inline elements, hairline borders |
| Ambient | Single hairline 1px navy border | Cards-without-elevation, table rows, dividers |
| Standard | 1px navy border + 4-stop shadow `0 1px .4px #0000000d, 0 2.1px 1px #00000010, 0 3.7px 1.9px #0001, 0 6.4px 3.9px #00000012` | Standard content cards |
| Elevated | 1px navy border + 7-stop shadow (sub-stop variant) | Hover-state cards, pinned content blocks |
| Deep | 1px navy border + ten-stop shadow `0 0 #0000, 0 .3px #0001, 0 .6px .1px #00000016, 0 1px .2px #00000018, 0 1.8px .5px #0000001a, 0 8.1px 4px #0000001d, 0 13.2px 7px #0000001e, 0 22px 12.3px #0000001f, 0 38px 22.1px #00000020, 0 72.6px 43.4px #0002` | Hero cards, primary product cards — the signature elevation |
| Ring (focus) | `outline: 2px solid #1378d1` (or `#9b9b9b` accessible-grey) with 2px–4px offset | Keyboard-focused interactive elements |

### Shadow Philosophy

Shadows in Jasper are **engineered, not implied**. The ten-stop stack on the deep elevation level is the brand's signature — each stop adds a barely-perceptible darkening (1% → 12.5%) that compounds into a soft, neutral, paper-cutout feel. Shadows are **never tinted with brand color**: they stay neutral black-with-alpha so the pastel card fills underneath are not distorted. There is no `backdrop-filter`, no inset shadow, no glassmorphism — every elevation effect is pure layered drop-shadow on a solid surface. The system trades CSS-perf efficiency for tactile depth.

## 7. Do's and Don'ts

### Do's

- ✅ **Do use Feature variable serif at weight 450** for headlines — this is Jasper's display voice. Bolder weights (500–700) are reserved for one or two emphasis words inside an h1.
- ✅ **Do tighten tracking optically**: -0.03em at display, -0.02em at h2/h3/h4, -0.01em at h5/body, 0em at caption.
- ✅ **Do pair pastel card fills with the deep navy `#00063d` border** — every card should carry both. The combination is the brand's signature.
- ✅ **Do use the ten-stop layered shadow on hero / primary cards.** It's worth the CSS payload — it's the brand's tactile signature.
- ✅ **Do reserve `#fa4028` flame-600 for primary CTAs, the wordmark, link emphasis, and text-selection.** Use it sparingly so it stays loud.
- ✅ **Do use ABC ROM Mono for eyebrows and badge text** — the mono inflection is part of the editorial feel.
- ✅ **Do use fluid `clamp()` only on display + h1 + spacing.** h2–h6 are fixed-size — they do not scale.
- ✅ **Do use 5px border-radius on every button** — the small radius is intentional, not an oversight.

### Don'ts

- ❌ **Don't use Feature for body copy.** The variable serif belongs to headlines only — body is ABC ROM. Mixing them collapses the editorial pairing.
- ❌ **Don't set body in weight 500 by default.** Body is weight 450 (ABC ROM regular). Weight 500 is reserved for buttons and links.
- ❌ **Don't use pure black `#000000` for text.** Headings and body text are `#00063d` deep navy — the warmth is part of the brand voice.
- ❌ **Don't use the brand orange `#fa4028` for body links or large surfaces.** Flame is anchor-only. If you fill more than 5–8% of a viewport with flame-600, you've lost the contrast.
- ❌ **Don't use gradients on cards.** Card fills are flat pastel hexes. Adding a gradient destroys the editorial-zine feel.
- ❌ **Don't add `backdrop-filter: blur()`.** Jasper's depth is engineered through layered drop-shadows on solid surfaces — there is no glassmorphism here. The apple-glass archetype classification refers to layered shadow stacks, NOT to translucent surfaces.
- ❌ **Don't soften button corners past 5px.** Pill buttons (`9999px`) belong to badges, not buttons. 8px+ buttons read as a different brand.
- ❌ **Don't round inputs.** Input radius is 0px — hard edges are the structural choice. Rounded inputs read as a different system.
- ❌ **Don't apply uniform tracking across all type sizes.** The tracking ramp (`-0.03em → 0em`) is optical correction; flat tracking will make display sizes look loose and captions look pinched.
- ❌ **Don't pair pastel cards without the navy border.** A pastel fill alone reads as flat marketing — the navy hairline is what gives it editorial precision.
- ❌ **Don't stack cards without rotating them.** Many cards in product modules tilt `rotate(-7deg)` or `rotate(-22deg)` — the deliberate tilt is part of the zine voice.
- ❌ **Don't use the variable font's italic axis on UI copy.** Feature italics are reserved for editorial pull-quotes; ABC ROM italics handle in-line emphasis everywhere else.

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|---|---|---|
| Mobile | < 480px | 1-col stack; display drops to 2.5rem floor; site margin collapses; card padding shrinks via fluid clamps |
| Mobile-Large | 480–768px | 1–2 col; display ~3rem; nav becomes hamburger |
| Tablet | 768–991px | 2–3 col card grids; display ~4rem; sticky CTA pinned bottom-right |
| Desktop | 992–1439px | Full 12-col grid; display 4–5rem; full nav exposed |
| Desktop-Wide | ≥ 1440px | Site capped at 90rem (`--site--width`); side margins grow |

The fluid `clamp()` math means there is no hard breakpoint for type — display fluidly interpolates between 2.5rem and 5rem across the 20rem (320px) → 90rem (1440px) viewport range.

### Touch Targets

- Minimum interactive height: **40px** (`button` default padding `16px 20px` produces ~52px height with 16px text + 1.2 line-height; secondary at `11px 18px 12px` produces ~47px).
- Minimum tap area: 44px × 44px on mobile (icon-only buttons should be padded to meet this).

### Collapsing Strategy

- **Typography**: display + h1 scale fluid via `clamp()`. h2–h6 are fixed sizes that don't downscale; on mobile, h2 (38px) holds the same size as desktop and relies on shorter copy. Body stays 16px across all viewports.
- **Grid**: 12-col → 6-col → 3-col → 1-col, depending on the section pattern.
- **Nav**: full horizontal nav on tablet+, hamburger drawer on mobile. The drawer carries the same navy-on-white treatment.
- **Cards**: card-grids collapse from 4-up → 2-up → 1-up. Card padding shrinks fluidly via `clamp()`. Card border-radius stays 20px regardless of viewport.
- **Site margin**: fluid via `clamp()`. On mobile, content reaches 16px from the viewport edge; on desktop-wide, margin can grow to 64px+.

### Image Behavior

- Product imagery (Canvas, Grid, Studio screenshots) sits inside cards with `object-fit: cover` and scales `scale(1.4–1.8)` on card hover.
- Logos use SVG with the wordmark in `#00063d` (page top) or `#ffffff` (dark sections).
- Illustration images (`.avif` from Webflow CDN) carry no border — they sit flush in their card container.

## 9. Agent Prompt Guide

### Quick Color Reference

- Primary CTA: Jasper Flame (`#fa4028`)
- CTA Hover: Burnt Flame (`#801a10`)
- Background: Pure White (`#ffffff`)
- Heading text: Jasper Navy (`#00063d`)
- Body text: Jasper Navy (`#00063d`) — same as headings
- Muted text: Slate Gray (`#5e5d5f`)
- Border: Jasper Navy (`#00063d`) — same as text; border IS engraved
- Link: Jasper Flame (`#fa4028`) on light, white on dark
- Card fill (default): Sky Pastel (`#ceebff`)
- Card fill (warm): Coral Pastel (`#ffe8e2`)
- Card fill (positive): Mint Pastel (`#e6ffd9`)
- Card fill (highlight): Butter Pastel (`#fffbb7`)
- Selection: Jasper Flame (`#fa4028`)
- Focus ring: Dodger Blue (`#1378d1`)

### Example Component Prompts

> **Hero section:** "Create a hero on a white `#ffffff` background. Headline at 80px Feature variable serif weight 450, line-height 1.05, letter-spacing -0.03em, color `#00063d`. Subtitle at 18px ABC ROM weight 450, line-height 1.4, letter-spacing -0.01em, color `#00063d`. Primary CTA: Jasper Flame button `#fa4028`, white text, 5px border-radius, 16px 20px padding. Secondary CTA: outlined navy button — transparent background, 1px solid `#00063d` border, navy text, 5px radius, 11px 18px 12px padding."

> **Product card:** "Build a card with a sky-pastel `#ceebff` background, 1px solid `#00063d` border, 20px border-radius, 24px padding, and the Jasper signature ten-stop shadow `0 0 #0000, 0 0.3px #0001, 0 0.6px 0.1px #00000016, 0 1px 0.2px #00000018, 0 1.8px 0.5px #0000001a, 0 8.1px 4px #0000001d, 0 13.2px 7px #0000001e, 0 22px 12.3px #0000001f, 0 38px 22.1px #00000020, 0 72.6px 43.4px #0002`. Card title: 28px Feature weight 450, line-height 1.1, letter-spacing -0.02em, color `#00063d`. Card body: 16px ABC ROM weight 450, line-height 1.4, color `#00063d`. On hover, transition the background to `#81cbff` and the card to `scale(1.05)` over 400ms."

> **Pill badge:** "Render a pill badge with `#e6ffd9` mint background, `#103a00` deep-mint text, transparent border, 9999px border-radius, 2px 8px padding, font: 12px ABC ROM Mono weight 450, letter-spacing 0em. Optional: rotate `-7deg` for sticker effect."

> **Navigation:** "Build a top nav 72px tall, white `#ffffff` background, 1px bottom border `#00063d`. Nav links: 16px ABC ROM weight 500, letter-spacing -0.01em, color `#00063d`. Active link: color `#fa4028`. Hover: background `#f2f2f3`, no underline. The right side carries two CTAs — outlined-navy `Log In` and a flame-orange `Free Trial`."

> **Dark / brand-immersive section:** "Render a section with `#00063d` background. Headline 54px Feature weight 450, line-height 1.05, letter-spacing -0.03em, color `#ffffff`. Body 18px ABC ROM weight 450, color `#ffffff`. Cards inside use `#1b0e3c` violet-800 fills with no border (the navy section provides the border) and the same ten-stop shadow."

> **Editorial card cluster:** "Render three cards in a row at desktop (collapses to 1-col mobile): each with the same anatomy (1px navy border, 20px radius, ten-stop shadow), but rotating fill colors — first sky `#ceebff`, second coral `#ffe8e2`, third mint `#e6ffd9`. Each card body in 16px ABC ROM weight 450 navy. Optional: tilt cards `rotate(-2deg)`, `rotate(1deg)`, `rotate(-1deg)` for printed-zine effect."

### Iteration Guide

1. **Brand color is `#fa4028` flame-600 — only use it for primary CTAs, the wordmark, link emphasis, and `::selection`.** If you find yourself using flame-600 for body text or large fills, you've broken the system.
2. **Heading + body text + border are all the same color: `#00063d` navy.** Setting a card border in `#00063d` and the text inside it in `#00063d` is correct and intentional.
3. **The signature card shadow is ten stops.** Don't simplify to `box-shadow: 0 4px 12px rgba(0,0,0,0.1)` — it kills the tactile feel. Copy the full stack: `0 0 #0000, 0 .3px #0001, 0 .6px .1px #00000016, 0 1px .2px #00000018, 0 1.8px .5px #0000001a, 0 8.1px 4px #0000001d, 0 13.2px 7px #0000001e, 0 22px 12.3px #0000001f, 0 38px 22.1px #00000020, 0 72.6px 43.4px #0002`.
4. **Buttons are 5px radius. Cards are 20px. Badges are 9999px (pill). Inputs are 0px.** Don't normalize to a single radius — each component has its own.
5. **Display (h1+) uses Feature variable serif at weight 450.** Body uses ABC ROM at weight 450. Buttons + links bump to weight 500 — that's the only emphasis ramp.
6. **Tracking ramps optically with size**: -0.03em (display), -0.02em (h2/h3/h4), -0.01em (h5/body/button/link), 0em (caption/mono). Never flat-track.
7. **Card fills rotate through 6 pastels** (sky, coral, mint, butter, pink, lilac). On hover, each pastel saturates one shade up (300 → 400 → 500). Always preserve the navy border + shadow when changing the fill.
8. **There is no glassmorphism, no `backdrop-filter`, no gradient.** The apple-glass archetype refers to layered shadow stacks, not to translucent surfaces. Solid pastel + navy border + shadow is the entire formula.

---
<!-- migrated from apps/design/src/data/designs/jasper/DESIGN.md -->