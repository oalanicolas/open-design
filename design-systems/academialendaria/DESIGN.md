# Academia Lendária

> Category: Education
>
> Ecossistema de educação e inovação com IA para negócios e liderança.

## Palette

- **primary:** `#c9b298`
- **secondary:** `#f3eee6`
- **tertiary:** `#8d7556`
- **neutral:** `#111115`
- **surface:** `#070709`
- **text:** `#edebe6`
- **text-muted:** `#8d7556`
- **border:** `#ffffff`
- **error:** `#fb2c36`
- **success:** `#e4d8ca`
- **gold:** `#c9b298`
- **gold-bright:** `#e4d8ca`
- **gold-deep:** `#8d7556`
- **cream:** `#f3eee6`
- **cream-ink:** `#1a1712`
- **bg-deep:** `#000000`
- **border-strong:** `#ffffff`

## Overview

Academia Lendária renders a premium, dark-glass aesthetic in the apple-glass archetype: deep black canvas, cream typography, and a single warm-gold accent that carries the entire brand signal. The voice is aspirational ("legendary"), the surfaces are quiet, and emphasis is purchased through gold glow shadows and italic Instrument Serif rather than saturated color.

## Colors

The palette runs on a tight three-axis system: **black** (`surface` = `#070709`, `bg-deep` = `#000000`, `neutral` = `#111115`) for canvas and elevation, **cream** (`text` = `#edebe6`, `cream` = `#f3eee6`, `cream-ink` = `#1a1712`) for type, and **gold** (`primary` = `#c9b298`, `gold-bright` = `#e4d8ca`, `gold-deep` = `#8d7556`) for identity, glow, and CTA.

`primary` is the gold — that is the brand identity color, the one used in the logo wordmark, the cohort badge, the button glow shadow `0 10px 40px #c9b29840`, the focus ring, and every numerical statistic. It is *sparingly* applied as solid fill; most of the brand expression is gold-tinted shadow on dark glass, not gold-painted surfaces.

`text-muted` resolves to `gold-deep` (`#8d7556`) because the source brand uses **alpha-dimmed cream** for muted body text (`--text-mid: #edebe6ad`, `--text-dim: #edebe66b`, `--text-faint: #edebe638`). Once alpha is dropped to comply with the 6-digit-hex spec, all four tones collapse to the same `#edebe6` — losing the muted intent. `gold-deep` is the only dedicated opaque token that reads as quieter than primary text. In production, prefer the alpha-cream stack for body hierarchy; the table token here is the rendering fallback.

The cream side of the palette (`secondary` = `#f3eee6`, `cream-ink` = `#1a1712`) appears only in inverted sections (the V3Proofs surface): light cream canvas, dark cream-ink text, gold-ink (`#5a4a34`) accents. Treat it as the same brand inverted, not as a second brand.

There is no native `error` or `success` token. `error` borrows the Tailwind theme layer's `--color-red-500` (`#fb2c36`); `success` is inferred from `gold-bright` since the brand expresses "good signal" via gold luminance, not green. If you need a true semantic green, add it deliberately rather than coercing one from this palette.

### Alpha colors (live in CSS, not in frontmatter)

The brand defines a tier of alpha-tinted tokens that the `@google/design.md` spec cannot represent (6-digit hex only). For implementation, restore them from CSS vars:

- `--surface: #ffffff05` (5% white scrim over `bg`)
- `--border: #ffffff12` (7% white hairline)
- `--border-strong: #ffffff24` (14% white hairline)
- `--gold-05`/`--gold-10`/`--gold-20`/`--gold-30` (gold tints for focus rings, badge shadows, button glows)
- `--text-mid`/`--text-dim`/`--text-faint` (cream alpha tiers for body hierarchy)
- `--glass-bg: #ffffff14`, `--glass-border: #ffffff14`, `--glass-blur: blur(12px)` (the glassmorphic primitive)

## Typography

Two contrasting families carry the entire system. **Instrument Serif** (display) handles every headline and italic emphasis — the legendary voice ("O futuro pertence a quem _constrói_") lives in its italic forms (`@font-face` weight 400, both styles). **Inter Tight** (sans, weights 300/400/500/600/700) carries body, navigation, labels, and UI chrome. **JetBrains Mono** (weight 500 only) is reserved for technical emphasis (numbers, codes, micro-labels).

Hierarchy:

- `h1` (3rem, 48px, Instrument Serif italic-capable) — page hero only. Tight `-0.02em` tracking on display sizes.
- `h2` (2.25rem, 36px, Instrument Serif) — section openers ("Programas", "Manifesto").
- `h3` (1.25rem, 20px, Inter Tight semibold) — card titles, subsections.
- `h4` (1.125rem, 18px, Inter Tight medium) — metadata or supporting heads.
- `body-lg` / `body-md` / `body-sm` — Inter Tight 400.
- `label` (10px, Inter Tight 500, +0.05em tracking) — eyebrows, badges, the "01 / 02 / 03" rhythm markers.
- `mono` (0.875rem, JetBrains Mono 500) — numerals in stat cards (`R$200M+`, `15K+`).

Italic Instrument Serif is the brand's emphasis tool. Use it for the load-bearing word in any line — never bold the serif, never italicize the sans for emphasis.

## Layout

The page runs on a `1280px` max-width container (`--maxw`, `--container-max-width`). Vertical section rhythm is `100px` top-and-bottom (`--section-padding: 100px 0`); the table token `spacing.xl` exposes this as the canonical large step. Smaller spacing follows Tailwind's `--spacing: 0.25rem` base — `xs/sm/md` are 4/8/16px increments.

Radius is split deliberately by component family:

- **Pills** (`9999px`) — buttons, badges, the navigation chrome. The pill is the signature shape.
- **Soft rectangles** (`20px`) — cards. Generous corner softness without going round.
- **Square** (`0px`) — inputs. Inputs are intentionally hard-edged, separating field UI from action UI.

The grid is content-driven, not strictly columned: hero, manifesto, programs (3-up cards), proofs (cream inverted band), hubs (continent grid), founder, newsletter. Each section breathes within the `100px` rhythm.

### Elevation & Depth

Depth is communicated three ways, in this order of importance:

1. **Gold glow shadows.** The button drop-shadow `0 10px 40px #c9b29840` (gold tinted, 25% alpha, 40px blur) is the brand's primary depth gesture. Cards on hover use `0 20px 60px -20px #c9b2982e`. The navigation pill rests on `0 4px 20px #c9b29826`. Glow is always gold-tinted on dark surfaces, not neutral.
2. **Inset white hairlines.** Glass surfaces carry an inset `box-shadow: inset 0 0 0 1px #ffffff26` (15% white) to articulate the edge against the dark canvas. This replaces the visible 1px border that a flat-design system would use.
3. **Backdrop blur.** The glass primitive (`--glass-blur: blur(12px)`, `.backdrop-blur-lg` → 16px) is real — used on the floating navigation pill and modal-tier surfaces. It is not decorative.

Layered shadows compound: most elevated surfaces stack one inset hairline + one gold glow. Do not separate them.

### Motion

Two easing curves coexist:

- `--ease: cubic-bezier(.22, 1, .36, 1)` — the brand's signature out-quint, used on buttons, hover lifts (`translateY(-2px)`), and card transitions (`.3s` to `.4s`).
- `--ease-in-out: cubic-bezier(.4, 0, .2, 1)` — Tailwind default, used on utility transitions (`.15s` to `.3s`).

Hover semantics: buttons rise `-2px` and intensify their gold glow (`0 16px 50px #c9b29866`). Cards rise via shadow only. Navigation items rise `-1px`. Movement is small and slow — premium, never bouncy.

## Components

### Buttons

Buttons are **pills** (`border-radius: 9999px`, from `most_common: 999px`), height-constrained with `0 26px` padding, `font-size: 14px`, `font-weight: 500`. There are two visible variants:

- **Primary (glass-on-dark)** — `background: transparent`, `box-shadow: inset 0 0 0 1px #ffffff26, 0 10px 40px #c9b29840` (white inset hairline + gold glow). Text color is light cream `#edebe6` on dark sections. On hover: `translateY(-2px)`, glow expands to `0 16px 50px #c9b29866`, text shifts to `gold-bright` (`#e4d8ca`).
- **Primary (solid-on-cream)** — same shape, dark text (`#000` / `#1a1712`) on the cream-inverted band. The `preview_tokens` resolves the primary fill to `gold` (`#c9b298`) with `cream-ink` text — that is the solid-fill rendering of the same primary intent.

The system effectively has **one button identity expressed in two surface contexts**, not two distinct variants. Emphasis is placement-driven (hero CTA vs. inline link), not color-driven. There is no destructive, danger, or success button variant; if you need one, derive it from the radius + padding primitives and reuse the gold glow shadow with a hue swap.

### Cards

Cards use a **20px radius** (`most_common`), **32px padding**, and the elevated `--bg-elev` (`#111115`) surface. Internal type follows: title in cream (`#edebe6`), supporting copy in alpha-cream (`#edebe6ad`/`#edebe66b`), numerical accents in gold (`#c9b298`). Hover engages a layered gold-tinted drop shadow `0 20px 60px -20px #c9b2982e` plus an inset gold-edge `inset 0 0 0 1px #c9b29814`, and lifts the title to `gold-bright` (`#e4d8ca`).

### Inputs

Inputs are **square** (`border-radius: 0`), with `0 16px` padding and `14px` font-size. Background is transparent (`#0000`) — they sit directly on the surface with a hairline below or around drawn via `border-color` rather than a filled chip. Focus state adds `box-shadow: 0 0 0 3px var(--gold-10)` (3px gold ring at 10% alpha). Text inherits, placeholder uses `--text-faint`. The square geometry is deliberate — it visually distinguishes data-entry from action UI (which is pill).

### Badges

Badges use either **circular** (`border-radius: 50%`, for dot indicators and bullet markers) or **pill** (`999px`, for label chips). Pill badges run `6px 14px` padding, `font-size: 10.5px`, gold text on a transparent or gold-tinted surface, with a soft gold shadow (`0 0 10px #c9b298` or `0 0 8px #8d7556`). Circular badges carry the same shadow language.

### Navigation

The header is a **floating pill** (`border-radius: 999px`, centered with `transform: translate(-50%)`), `padding: 0 8px 0 24px`, sitting on the page with a soft drop shadow `0 10px 40px #0006` plus an inset white hairline `inset 0 0 0 1px #ffffff08`. Items are `font-size: 13px`, `font-weight: 500`, color `--text-mid` (`#edebe6ad`); hover restores full cream (`#edebe6`). The CTA inside the nav uses the primary button language but compressed (`12.5–13px` font-size).

### Links

Inline links use `transition: color .2s` only — no underline, no shift in weight. Default color is `--text-mid` or `--text-dim` (alpha-cream), hover lifts to full `--text` (`#edebe6`). Padding is `6px 0` for hit-area, `font-size: 13.5px`. Discrete and quiet — links never compete with primary CTAs.

### Other surfaces

This is a **marketing surface**: it does not define tooltip, avatar, tab, modal-shell, table, accordion, breadcrumb, pagination, or form-field-error tokens. If your context requires them, derive them by reusing the primitives — pill geometry (radius 9999px), card geometry (radius 20px, padding 32px), gold-glow shadow language, alpha-cream text hierarchy. Do not invent a new shape vocabulary.

## Don'ts

- **Don't add saturated color.** The palette is gold + cream + black. Even the `error` red is a borrowed Tailwind token, not a brand color — use it only for true error semantics.
- **Don't replace gold glow with neutral shadow.** The brand's depth signal is gold-tinted glow on dark surfaces. A neutral `0 4px 8px rgba(0,0,0,0.1)` reads as a different brand.
- **Don't square the buttons or pill the inputs.** The radius split (pill action / square input / 20px card) is signature.
- **Don't bold the serif or italicize the sans.** Emphasis lives in italic Instrument Serif. Inter Tight provides weight, never style.
- **Don't lose the alpha-cream hierarchy.** Body copy reads in 4 tiers (`text` / `text-mid` / `text-dim` / `text-faint`) via opacity. Replacing them with solid grays flattens the system.
- **Don't compete with the gold.** Gold is the only accent. If you need a second highlight, modulate within gold (`bright` / `deep`) — do not introduce a complementary hue.
- **Don't speed up the motion.** Hover lifts are `0.3–0.4s` on the brand's out-quint. Faster reads as utility; slower reads as luxury — the brand sits in the slow lane.

## Agent Implementation Contract

**Primary goal.** Recreate a luxury dark editorial academy, not a generic dark dashboard. The system is black canvas, warm gold, cream typography, serif emphasis, pill CTAs, and slow motion.

**Tailwind/shadcn conversion.** Map `--background` to `#070709`, `--foreground` to `#edebe6`, `--primary` to `#c9b298`, `--primary-foreground` to `#1a1712`, `--secondary` to `#111115`, `--muted-foreground` to `#8d7556`, `--border` to a low-alpha cream or white hairline, `--ring` to `#c9b298`, and `--radius` to `0.5rem`. Override shadcn buttons to pill geometry for primary actions and keep inputs square-to-tight instead of rounded cards.

**Responsive behavior.** Preserve large empty margins on desktop, collapse to single-column editorial blocks on mobile, and keep gold CTAs visually centered. Do not compress vertical rhythm below the serif/sans contrast; the luxury feel depends on breathing room.

**Use.** Gold glows, cream text opacity tiers, Instrument Serif italics for emphasis, Inter Tight for structure, and dark cards with restrained outlines.

**Avoid.** Saturated secondary colors, fast hover transitions, neutral gray shadows, generic Inter-only typography, and high-density app layouts.

**Known gaps for agents.** Photography, hero art direction, and logo lockup behavior are not fully captured by tokens. Prefer sparse premium imagery and avoid decorative illustration if the source image language is unknown.

---
<!-- migrated from apps/design/src/data/designs/academialendaria/DESIGN.md -->