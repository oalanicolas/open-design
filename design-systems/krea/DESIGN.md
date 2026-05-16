# Krea

> Category: AI & LLM
>
> Creative AI suite for generating, editing, and enhancing images, videos, and 3D assets.

## Palette

- **primary:** `#ffffff`
- **secondary:** `#262626`
- **tertiary:** `#a3a3a3`
- **neutral:** `#737373`
- **surface:** `#0a0a0a`
- **text:** `#fafafa`
- **text-muted:** `#a3a3a3`
- **border:** `#ffffff`
- **error:** `#f87171`
- **success:** `#34d399`
- **card:** `#171717`
- **popover:** `#171717`
- **accent:** `#262626`
- **ring:** `#737373`
- **chart-blue:** `#2563eb`
- **chart-emerald:** `#10b981`
- **chart-amber:** `#f59e0b`
- **chart-violet:** `#8b5cf6`

# Krea — Design System

> Krea.ai is the world's most powerful creative AI suite. The visual language is **monochrome, glass-tempered, and pixel-quiet** — a premium consumer-AI surface that places the work (the rendered image, the realtime canvas, the LoRA training board) inside a black room with white text and a single near-black CTA. There is no chromatic brand color. The brand IS the contrast.

## 1. Visual Theme & Atmosphere

Krea's surface is **dark-default and unapologetically monochromatic**. Every page renders against a near-black `#0a0a0a` background, with elevated cards stepping up to `#171717` and `#262626` as the only depth signals. There is no signature brand hue — the primary token resolves to pure white, the secondary to a neutral gray, and accents borrow the same achromatic scale. This is `apple-glass` archetype taken to its logical conclusion: when the product is generative imagery, the chrome must disappear.

The typography is **Suisse Intl**, a Swiss neo-grotesque shipped in nine self-hosted weights (100 Ultralight through 900 Black) plus a complete italic mirror. The marketing surface defaults to weight 500 (Medium) at display sizes and weight 400 for body — heavier than Stripe, lighter than GitHub, perfectly tuned for high-contrast white-on-black headlines that feel both editorial and technical. Suisse Intl Mono and Fira Mono carry the API documentation and code surfaces.

Surface treatment is **glassy, not flat**. Backdrop-filter blur is set to a single, decisive `28px` for the navigation bar and overlay chips — no blur scale, no incremental haze, just one signature glass treatment. Cards carry a hairline `0.5px solid #ffffff0f` outline (essentially a white-at-6%-opacity wisp) on top of a `#171717` fill, then layer a multi-step inner shadow stack (`inset 0 0 0 1px #ffffff1a, inset 0 0 3px 1px #ffffff1a, inset 0 .5px 0 .5px #ffffff1a`) to simulate light catching the bevel. Buttons inherit the same recipe — they are tiny slabs of glass, not tonal fills.

The single most distinctive visual choice is **the layered inner-glow on every interactive surface**. Where most monochrome systems lean on flat fills + 1px borders, Krea's buttons and cards each carry seven coexisting box-shadows simulating light reflecting off a curved glass edge. Combined with the 28px nav blur and the OKLCH-driven neutral scale, the result is "render-engine UI" — a chrome that visually echoes the product's own outputs.

**Key Characteristics:**
- Dark-default mode, never inverted on marketing surfaces
- Monochrome palette: black `#0a0a0a`, near-black `#171717`, dark gray `#262626`, mid gray `#737373`, light gray `#a3a3a3`, off-white `#fafafa`, pure white `#ffffff`
- No chromatic brand color — accents are achromatic; chart colors only appear in data visualization
- Suisse Intl 500 (Medium) at all heading scales; 400 (Regular) for body
- 28px backdrop-blur as the singular glass signature
- Multi-step inset box-shadow stack on every interactive surface
- 4px button radius (`.25rem`), 14px card radius, 0px square inputs by default
- 920px max content container — narrow editorial column, not full-bleed dashboard

---

## 2. Color Palette & Roles

### Primary (monochrome brand)
- **White** (`#ffffff`): `--primary` (.dark scope). The brand's prominent foreground signal — used for white CTAs on dark sections, the ring/focus token, and the maximum-contrast text shade.
- **Black** (`#000000`): `--primary-foreground` (.dark scope). Used for text-on-white-CTA inversions and the deepest sidebar token in dark mode.

### Brand & Dark Sections
- **Background** (`#0a0a0a`): `--background` (.dark, oklch(14.5% 0 0)). The default page surface — the room in which everything else floats.
- **Card** (`#171717`): `--card` (.dark, oklch(20.5% 0 0)). Elevated surfaces, popovers, modals, button fills. The single most-used surface tone.
- **Secondary** (`#262626`): `--secondary` (.dark, oklch(26.9% 0 0)). Hover surfaces, accent fills, muted blocks. Identical to `--muted` and `--accent` — the system intentionally collapses these into one neutral.

### Accent Colors
The system has **no decorative accent palette**. The `--chart-*` tokens carry hue (blue, emerald, amber, violet, rose) but are reserved for data visualization. Marketing and product chrome stay achromatic.

### Interactive
- **Hover** (`#262626`): `--accent` / `--secondary` (.dark). Universal hover fill on neutral buttons and links — same value as `--muted`.
- **Active fill** (`#ffffff4d`): from `.button.active` background (white at 30% on dark). Pressed/active surface with translucent overlay.
- **Focus ring** (`#737373`): `--ring` (.dark, oklch(55.6% 0 0)). The tw-ring driven outline; combined with `outline-offset: 2px` and `outline: 2px solid transparent`.

### Neutral Scale (OKLCH-derived, achromatic)
- **Neutral 950** (`#0a0a0a`): page background, deepest surface
- **Neutral 900** (`#171717`): card, popover, default button fill, modal base
- **Neutral 800** (`#262626`): hover surface, secondary, muted, accent
- **Neutral 500** (`#737373`): focus ring, neutral icon color
- **Neutral 400** (`#a3a3a3`): muted-foreground, nav text, caption text
- **Neutral 50** (`#fafafa`): foreground, body text on dark
- **White** (`#ffffff`): primary, max-contrast headline, border (with alpha)

### Surface & Borders
- **Border** (`#ffffff`): `--border` (.dark, oklch(100% 0 0/.1)). Rendered as white at 10% alpha — the spec stores the 6-digit base; the alpha lives in `## 6. Depth & Elevation` and the `components.shadow` field.
- **Input** (`#ffffff`): `--input` (.dark, oklch(100% 0 0/.15)). White at 15% alpha for input borders.
- **Card outline** (`.5px solid #ffffff0f`): the card hairline — white at ~6% alpha.

### Shadow Colors
Shadows are **achromatic** — black at varying alpha plus white at low alpha for inner glows. Krea does not tint shadows with brand color.
- Outer shadow: `#0000001a` (black at 10%) and `#0000000d` (black at 5%)
- Inner glow: `#ffffff1a` (white at 10%) and `#ffffff0d` (white at 5%)
- Hard ring: `#000000` at 0.5px for buttons; `#0006` (black at 40%) for prominent rings

### Chart Colors (data visualization only)
- **Blue** (`#2563eb`): `--chart-1` .dark (oklch(48.8% .243 264.376)) — primary chart series
- **Emerald** (`#10b981`): `--chart-2` .dark (oklch(69.6% .17 162.48)) — also used as inferred success token
- **Amber** (`#f59e0b`): `--chart-3` .dark (oklch(76.9% .188 70.08))
- **Violet** (`#8b5cf6`): `--chart-4` .dark (oklch(62.7% .265 303.9))
- **Rose** (`#f43f5e`): `--chart-5` .dark (oklch(64.5% .246 16.439))

### Status
- **Destructive** (`#f87171`): `--destructive` (.dark, oklch(70.4% .191 22.216)) — red-400. The only saturated color in the marketing chrome, reserved for delete/destructive confirmations.

### Color Philosophy
The palette is **monochrome by deliberate omission, not by accident**. Krea sells image generation, video generation, 3D meshes, LoRA training — outputs that are themselves chromatic and high-information. A colorful UI would compete; a monochrome UI gets out of the way. The OKLCH neutral ramp (perceptually uniform) means every gray transition feels mathematically clean, and the white-on-black contrast ratio at the headline scale (`#fafafa` on `#0a0a0a` → ~19:1) sits well past WCAG AAA. Chart hues exist solely for data legibility and are walled off from product chrome.

---

## 3. Typography Rules

### Font Family
- **Primary:** `Suisse Intl` — Swiss International Typefaces neo-grotesque, self-hosted at `https://www.krea.ai/fonts/fonts.css`. Nine weights (100, 200, 300, 400, 450 Book, 500 Medium, 600 SemiBold, 700 Bold, 800 Black, 900 Black) with full italic mirror across every weight. Weight 450 (Book) is custom-loaded — a notable brand-specific choice between Regular (400) and Medium (500).
- **Monospace:** `Suisse Intl Mono` (weights 200/400/700) for proprietary surfaces, `Fira Mono` (weight 400, multi-script Cyrillic/Greek/Latin coverage) for documentation and code.
- **OpenType features:** none explicitly declared in the source CSS — Krea relies on Suisse Intl's geometric default forms without alternate stylistic sets.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Features | Notes |
|---|---|---|---|---|---|---|---|
| display-hero | Suisse Intl | 4rem (64px) | 500 | 1.05 | -0.04em | — | Hero h1 ("Krea.ai is the world's most powerful…") |
| display-large | Suisse Intl | 3rem (48px) | 500 | 1.10 | -0.03em | — | Section opener h1 |
| section-heading | Suisse Intl | 2.25rem (36px) | 500 | 1.15 | -0.025em | — | Section h2 ("The industry's best…") |
| subheading-large | Suisse Intl | 1.5rem (24px) | 500 | 1.25 | -0.015em | — | h3, plan tier headers |
| subheading | Suisse Intl | 1.25rem (20px) | 500 | 1.30 | -0.01em | — | h4, use-case titles |
| body-large | Suisse Intl | 1.125rem (18px) | 400 | 1.50 | -0.005em | — | Lead paragraphs |
| body | Suisse Intl | 1rem (16px) | 400 | 1.55 | 0em | — | Default body, input value |
| body-small | Suisse Intl | 0.875rem (14px) | 400 | 1.50 | 0em | — | Secondary copy, table cells |
| button | Suisse Intl | 0.875rem (14px) | 500 | 1.25 | -0.005em | — | All button labels |
| link | Suisse Intl | 0.875rem (14px) | 500 | 1.25 | 0em | — | Inline + nav links |
| caption | Suisse Intl | 0.8125rem (13px) | 400 | 1.45 | 0em | — | Card metadata, helper text |
| caption-small | Suisse Intl | 0.75rem (12px) | 400 | 1.40 | 0.01em | — | Form labels, badge text |
| micro | Suisse Intl | 0.6875rem (11px) | 500 | 1.30 | 0.04em | — | Eyebrow labels, plan unit copy |
| code-body | Suisse Intl Mono | 0.8125rem (13px) | 400 | 1.50 | 0em | — | API examples, model IDs |
| code-bold | Suisse Intl Mono | 0.8125rem (13px) | 700 | 1.50 | 0em | — | Code emphasis |

### Principles
- **Weight 500 (Medium) is the headline default** — never weight 700+. Krea avoids bold display type the way Stripe avoids weight 700; the brand voice is confident-but-quiet, and weight 500 carries the entire heading stack.
- **Weight 400 is the body default**, paired with line-height 1.5–1.55 for generous leading on dark backgrounds.
- **Tight tracking at display sizes** (-0.04em at 64px, -0.025em at 36px) — Suisse Intl is a wide grotesque, so negative tracking is necessary to keep headlines from splaying.
- **Positive tracking at micro sizes** (0.04em on the 11px label scale) — the only place the system opens up letter-spacing, used for eyebrow labels and uppercase tags.
- **Weight 450 Book is loaded but reserved for editorial bursts** — its presence in the @font-face manifest signals brand intent even when not actively used in marketing copy.
- **Mono is Suisse Intl Mono for chrome (model picker chips, version badges) and Fira Mono for code blocks** with non-Latin coverage — Fira Mono carries the Cyrillic/Greek extended ranges that Suisse does not.

---

## 4. Components

### Buttons

**Primary Black** (`button-primary`)
- Background: `#171717` (near-black, neutral-900)
- Text: `#ffffff`
- Border: `#171717` (no separate stroke)
- Padding: 8px 13px (.5rem .8rem)
- Radius: 4px (.25rem)
- Font: 14px Suisse Intl weight 500
- Shadow: `0 0 2px .5px #0003, 0 0 4px 1px #0000001a, 0 0 8px 2px #0000000d, 0 0 0 .5px #000, inset 0 0 0 1px #ffffff1a, inset 0 0 3px 1px #ffffff1a, inset 0 .5px 0 .5px #ffffff1a` (the seven-layer glass stack)
- Hover: `#000000` background, slight scale shift via `transition: color .2s ease-out, background-color .1s ease-out, scale .5s ease-out`
- Use: every primary CTA on the marketing surface — "Sign up for free", "Start for free", "Get Pro", "Generate image"

**Outlined Secondary** (`button-secondary`)
- Background: `transparent`
- Text: `#fafafa`
- Border: 1px solid `#ffffff` at ~10–15% alpha (rendered via `--border .dark`)
- Padding: 8px 13px
- Radius: 4px
- Font: 14px Suisse Intl weight 500
- Hover: `#262626` background fill
- Use: "Log in", "Launch App", "Contact sales" — secondary actions paired alongside the primary CTA

**Ghost** (`button-ghost`)
- Background: `transparent`
- Text: `#fafafa` (active) or `#a3a3a3` (default nav links)
- Border: `transparent`
- Padding: 8px 13px
- Radius: 4px
- Hover: `#262626` background fill
- Use: navigation items, dropdown triggers, segmented controls

**Gradient Action** (`button-gradient-action`) — variant detected via `.gradient-action` selector
- Background: `#ffffff` (light variant) or shimmer-gradient overlay `linear-gradient(90deg,#ffffff4d 0%,#fffc 40%,#ffffff4d 60%)`
- Text: `#000000`
- Radius: 10px (a notable break from the 4px default)
- Shadow: `0 9px 8px #0003, 0 6px 4px -1px #0003`
- Use: hero "Start for free" button — the single largest CTA per page, slightly more rounded than the rest

### Cards & Containers

**Card** (`card`)
- Background: `#171717` (neutral-900, `--card .dark`)
- Border: 1px white at ~10% alpha (`--border .dark`)
- Outline: `0.5px solid #ffffff0f` (white at ~6% alpha, the hairline refinement)
- Radius: 14px (`calc(var(--radius) + 4px)` where `--radius = .625rem = 10px`)
- Padding: 12px (`calc(var(--spacing) * 3)` with --spacing `.25rem`)
- Font-size: 13px (caption rhythm)
- Foreground: `--card-foreground` → `#fafafa`
- Use: feature cards, plan cards, model preview cards

**Elevated Card** (`card-elevated`)
- Background: `#262626` (neutral-800)
- Radius: 14px
- Padding: 24px
- Shadow: `0 9px 8px #00000040, 0 6px 4px -1px #00000040` — the heavier "lifted" shadow
- Use: pricing surface tier cards, hero feature spotlights

### Inputs & Forms

**Default Input** (`input-text`)
- Background: `transparent` (`#0000`)
- Text: `inherit` (resolves to `#fafafa` on dark)
- Border: 1px solid `#ffffff` (alpha 15%, `--input .dark`)
- Radius: **0px (square)** — the system's default input shape is sharp-cornered
- Padding: 8px 12px (.5rem .75rem)
- Font: 16px Suisse Intl weight 400
- Focus: outline `2px solid transparent` + 2px outline-offset, box-shadow swaps to the tw-ring stack, background promotes to `--card` (#171717)
- Placeholder: `#737373` (gray-500)

**Pill Input** (`input-pill`) — variant
- Same as default but `border-radius: 9999px` and `padding: 10px 16px`
- Use: prompt-input bars on the realtime canvas and search

**Form transition trick:** `transition: all 5000s ease-in-out` — a deliberate 5000-second transition is applied to inputs to suppress autofill background flashing in WebKit, a known Stripe-pioneered pattern.

### Badges / Tags / Pills

**Default Badge** (`badge-default`)
- Background: `#ffffff` at 10% alpha (`--overlay-chip .dark`, oklch(100% 0 0/.1))
- Text: `#fafafa` at 70% alpha (`--overlay-chip-foreground .dark`)
- Radius: 9999px (pill)
- Padding: 2px 8px
- Font: 11px Suisse Intl weight 500
- Use: model name chips ("Veo 3.1", "Krea 1", "Flux"), feature tags ("4K", "Realtime"), plan badges

### Navigation

**Header** (`nav-header`)
- Background: `#0a0a0a` (deep) with `backdrop-filter: blur(28px)` for the glass treatment
- Text: `#a3a3a3` (`--muted-foreground` for default state)
- Active text: `--color-primary-800` resolves through Tailwind's primary scale
- Border-bottom: 1px white at 10% alpha
- Height: ~56px
- Transition: `opacity .2s ease-out`
- Use: sticky top navigation across all marketing pages

### Modal / Tooltip

**Modal** (`modal`)
- Background: `#171717` (`--popover .dark`)
- Text: `#27272a` (the source CSS resolves to a dark-on-light fallback before dark override applies — final rendered color is `#fafafa`)
- Radius: 8px (.5rem)
- Shadow: `0 2px 5px #00000026, 0 7px 10px #00000012, inset 0 1px #ffffff0d`
- Use: overlays, model picker, settings dialogs

**Tooltip** (`tooltip`)
- Background: `#171717` solid or `color-mix(in oklab, var(--popover) 90%, transparent)` for the hover transient state
- Hover opacity: 0.8 (with `!important`) — tooltips fade to 80% on hover so the underlying canvas remains partially visible
- Transition: `scale 80ms ease-in-out, opacity 80ms ease-in-out`
- Use: micro-tips on canvas controls

### Decorative Elements

- **Light streak overlay:** `https://s.krea.ai/light-streak.webp` rendered as a hero ambient layer — white volumetric light grading across dark backgrounds, used for the "Industry-leading inference speed" callout.
- **Conic shimmer:** `conic-gradient(from var(--shiny-angle), #ffffff1a 25%, #ffffffa6 50%, #ffffff1a 75%)` — animated rotating shimmer applied to premium-tier badges.
- **Linear shimmer (glass shimmer):** `linear-gradient(90deg,#ffffff4d 0%,#fffc 40%,#ffffff4d 60%)` — applied to the gradient-action hero CTA on hover.
- **Light-to-dark vignette:** `linear-gradient(180deg, rgba(217, 217, 217, 0) 0%, rgba(0, 0, 0, 0.5) 100%)` — image overlay for tool spotlights, ensuring foreground text remains legible on top of generated content.
- **Top-vignette legibility:** `linear-gradient(to top, rgba(0, 0, 0, 0.7) 0%, transparent 50%)` — applied to feature-card images so caption text reads cleanly against the asset.

---

## 5. Layout Principles

### Spacing System
Base unit: **4px** (Tailwind v4 `--spacing: 0.25rem`). Scale used in source: 2, 4, 8, 12, 16, 24, 32, 48, 64. Card padding standard: `calc(var(--spacing) * 3) = 12px` for tight cards, `calc(var(--spacing) * 6) = 24px` for elevated cards. Section vertical rhythm: 48–96px between blocks.

### Grid & Container
- **Default container max-width: 920px** — narrow, editorial column. The marketing surface is intentionally not full-bleed.
- **Wide container: 96rem (1536px)** — used for model carousel, investor logo strips, footer.
- **Hero pattern:** centered single-column up to 920px, with media (light-streak.webp, eye-macro.webp, krea1-example.webp) breaking out as full-bleed backgrounds.
- **Multi-column patterns:** plan cards use 4-column desktop grid collapsing to 2-col tablet → 1-col mobile.

### Whitespace Philosophy
The `apple-glass` archetype pushes Krea into very-roomy spacing density. Sections are separated by 64–96px on desktop, plan cards carry 24px internal padding, and the headline-to-subhead gap is typically 16–24px. Whitespace is the proof of premium — when you sell a $200/mo Business tier, the space between the price and the feature bullets matters as much as the bullets themselves. Cards are never crowded; the system would rather show fewer features per card than reduce padding.

### Border Radius Scale
- **0px (square):** default inputs — a brand-specific choice contradicting shadcn defaults
- **4px (`.25rem`):** all buttons, badges (when not pill), small chips
- **6px:** tooltips
- **8px (`.5rem`):** modals, popovers
- **10px (`.625rem`, `--radius`):** the global radius token, gradient-action hero buttons
- **14px (`calc(--radius + 4px)`):** cards, elevated surfaces — the only "soft" container shape
- **9999px (pill):** badges, tags, model chips, search inputs

---

## 6. Depth & Elevation

| Level | Treatment | Use |
|---|---|---|
| Flat | No shadow, surface fill only | Body text, page background, footer |
| Hairline | `outline: 0.5px solid #ffffff0f` (white at ~6% alpha) | Card edge, divider between sections, sidebar boundaries |
| Inner glow | `inset 0 0 0 1px #ffffff1a, inset 0 0 3px 1px #ffffff1a, inset 0 .5px 0 .5px #ffffff1a` | Default button bevel, glass card refinement |
| Standard | `0 4px 12px #0000001a` | Resting card, default elevated surface |
| Elevated | `0 2px 5px #00000026, 0 7px 10px #00000012, inset 0 1px #ffffff0d` | Modal, popover, tooltip in standby |
| Lifted | `0 9px 8px #00000040, 0 6px 4px -1px #00000040` | Hero CTA, top-of-page sticky banner, pricing tier highlight |
| Multi-layer Glass | `0 0 2px .5px #0003, 0 0 4px 1px #0000001a, 0 0 8px 2px #0000000d, 0 0 0 .5px #000, inset 0 0 0 1px #ffffff1a, inset 0 0 3px 1px #ffffff1a, inset 0 .5px 0 .5px #ffffff1a` | Primary button — the seven-layer signature recipe |
| Ring (focus) | `outline: 2px solid transparent; outline-offset: 2px;` + tw-ring shadow stack on `:focus-visible` | Keyboard-focused buttons, inputs, links |
| Glow accent | `0 0 18px 6px #fff` or `0 0 8px 2px #ffffff14` | Realtime canvas "active" state, inference-speed callout |
| Backdrop Glass | `backdrop-filter: blur(28px)` on `#0a0a0a` background | Sticky nav header, overlay panels |

### Shadow Philosophy
Krea's shadow system is **achromatic by design** — every shadow is composed of black (at varying opacity) and white (for the inner glow). This is unusual for premium SaaS surfaces, which often tint shadows toward brand color (Stripe's blue-tinted, Linear's purple-tinted). Krea refuses tint because the brand has no color to lend; instead, depth is signaled through **stacked shadows** — every interactive component carries 5–7 simultaneous shadow layers that simulate light reflecting off curved glass. Combined with the singular 28px backdrop-blur on the nav, the overall effect is "render-engine UI" — chrome that visually echoes the volumetric, light-aware aesthetic of the AI-generated outputs themselves.

The `--border` and `--input` tokens carry alpha (10% and 15% respectively in dark mode); the spec lint accepts only 6-digit hex in `colors:`, so the 6-digit base `#ffffff` is emitted with alpha documented here. Where alpha matters at runtime — overlays, focus rings, glass borders — use the `components:` block where full CSS is preserved (e.g. the inset shadows above).

---

## 7. Do's and Don'ts

### Do's
- ✅ **Default to dark mode** (`#0a0a0a` background, `#fafafa` foreground) — Krea's marketing surface is dark-default; light mode is engine-supported but not brand-canonical.
- ✅ **Use Suisse Intl weight 500 (Medium) at all heading scales** — never weight 700+. Krea's voice is confident-but-quiet, and weight 500 carries the entire display stack.
- ✅ **Apply tight negative letter-spacing at display sizes** (-0.04em at 64px, -0.025em at 36px) — Suisse Intl is a wide grotesque and requires negative tracking to read tight.
- ✅ **Use `#171717` (neutral-900) as the default button fill** — it is the primary CTA color, not a subtle gray. The button most_common in CSS is `#171717`, not the lighter `--secondary`.
- ✅ **Apply the seven-layer glass shadow stack to primary buttons** — `0 0 2px .5px #0003, 0 0 4px 1px #0000001a, 0 0 8px 2px #0000000d, 0 0 0 .5px #000, inset 0 0 0 1px #ffffff1a, inset 0 0 3px 1px #ffffff1a, inset 0 .5px 0 .5px #ffffff1a`. This is brand DNA, not decoration.
- ✅ **Use `border-radius: 4px` (.25rem) for buttons and `14px` for cards** — the radius scale is intentionally narrow.
- ✅ **Use `border-radius: 0` for the default input** — square inputs are a deliberate brand choice contradicting shadcn defaults.
- ✅ **Apply `backdrop-filter: blur(28px)` to the navigation bar** — this is the singular glass treatment, no other blur values exist in the system.
- ✅ **Use white-at-alpha for borders on dark surfaces** (`#ffffff` at 10%/15%) — the alpha is the texture; never use a flat opaque gray border in dark mode.
- ✅ **Use Suisse Intl Mono for chrome** (model chips, version badges) and **Fira Mono for code blocks** — the two monos are split by purpose, not interchangeable.

### Don'ts
- ❌ **Don't introduce a chromatic brand accent.** Krea is monochrome. Adding a "brand blue" or "krea purple" CTA breaks the aesthetic — chart hues exist for data only and never bleed into product chrome.
- ❌ **Don't use pure black `#000000` as the page background.** The brand uses `#0a0a0a` (neutral-950) — pure black collapses the inner-glow shadows and reads as void instead of glass.
- ❌ **Don't use Suisse Intl weight 700+ for headlines.** Weight 500 carries every heading. Heavier weights belong only to monospace bold (`Suisse Intl Mono` 700) for code emphasis.
- ❌ **Don't apply rounded corners to inputs.** The default input radius is `0` (square) — using `rounded-md` on inputs ports a shadcn default that Krea explicitly overrides. Pill inputs (`9999px`) exist as a separate variant for prompt bars.
- ❌ **Don't use a flat single-layer drop shadow on buttons.** Krea's buttons carry seven simultaneous shadow layers (4 outer + 3 inner) — collapsing this to `box-shadow: 0 2px 4px rgba(0,0,0,0.1)` strips the glass signature.
- ❌ **Don't tint shadows with brand color.** Krea has no brand color to tint with — every shadow is `#000` or `#ffffff` at varying alpha. Adding blue-tinted or purple-tinted shadows mixes brand voices.
- ❌ **Don't use multiple backdrop-blur values.** The system declares exactly one: `28px`. Adding `blur(8px)` for cards and `blur(40px)` for modals fragments the glass language.
- ❌ **Don't skip the `transition: all 5000s ease-in-out` on inputs.** The 5000-second transition suppresses WebKit autofill flashing — it looks like a typo but is a deliberate Stripe-pioneered escape.
- ❌ **Don't use Tailwind's default rounded scale (`rounded-md` = 6px, `rounded-lg` = 8px).** Krea's radius scale is `0 / 4 / 8 / 10 / 14 / 9999`px — there is no 6px rounding, no 12px, no 16px.
- ❌ **Don't introduce additional weight-450 (Book) usage casually.** Book is loaded but reserved — its presence in the @font-face manifest signals brand intent for editorial bursts (long-form blog, press), not standard UI.

---

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|---|---|---|
| sm | 40rem (640px) | Hero downscales 64px → 40px headline; nav collapses to hamburger |
| md | 48rem (768px) | Pricing 4-col → 2-col grid; model carousel reduces to 5 visible chips |
| lg | 64rem (1024px) | Card padding 12px → 24px; section gap 48px → 64px |
| xl | 80rem (1280px) | Container settles at 920px (locked); sidebar nav appears for /app |
| 2xl | 96rem (1536px) | Wide-bleed surfaces (investor logos, model carousel) reach 96rem max |

Additional source breakpoints: 28rem (448px) extra-small, 32rem (512px), 36rem (576px), 42rem (672px) — used sparingly for hero copy reflow.

### Touch Targets
Minimum **40×40px** clickable area on every interactive surface. Buttons at default 8px 13px padding + 14px font yield ~36px height — touch surface enlarged on mobile via wrapping `<a>` padding to maintain WCAG AA target size.

### Collapsing Strategy
- **Display hero** scales from 4rem (64px) at lg → 3rem (48px) at md → 2.25rem (36px) at sm.
- **Navigation** collapses from full horizontal menu (Generate / Edit / Customize dropdowns) to a hamburger drawer at sm. The dropdowns become accordions.
- **Pricing grid** drops from 4 columns (Free / Basic / Pro / Max) → 2 columns at md → 1 column at sm. Business and Enterprise tiers always stack below.
- **Model carousel** ("Veo 3.1, Ideogram, Runway, Luma, Flux, Gemini, Krea 1") becomes a horizontal scroll-snap strip at sm.
- **Card padding** reduces from 24px (lg) to 12px (default) to maintain 4px-unit rhythm.

### Image Behavior
Asset images (`s.krea.ai/krea-1/skinTexture.webp`, `eye-macro.webp`, `realtimeBase.webp`) are served at native resolution and paired with the top-vignette overlay (`linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)`) to ensure caption legibility. WebP is the default format; SVG is used inline for the brand mark and feature icons. Container `object-fit: cover` with focal-point centering on mobile crops.

---

## 9. Agent Prompt Guide

### Quick Color Reference

- Page background: Krea Pitch Black (`#0a0a0a`)
- Card / popover surface: Krea Surface (`#171717`)
- Hover / muted surface: Krea Hover (`#262626`)
- Primary CTA fill: Krea Surface (`#171717`)
- Primary CTA text: White (`#ffffff`)
- Secondary CTA: Transparent fill, `#ffffff` border at 10% alpha, `#fafafa` text
- Heading text: Off-White (`#fafafa`)
- Body text: Off-White (`#fafafa`)
- Muted / caption text: Krea Mid Gray (`#a3a3a3`)
- Border / divider: White at 10% alpha (base `#ffffff`)
- Focus ring: Krea Neutral 500 (`#737373`)
- Destructive: Red 400 (`#f87171`)
- Success (chart-derived): Emerald 400 (`#10b981` / `#34d399`)

### Example Component Prompts

> **Hero section:** Render a hero on a `#0a0a0a` background. Centered single column, max-width 920px. Headline at 4rem (64px) Suisse Intl weight 500, line-height 1.05, letter-spacing -0.04em, color `#fafafa`. Subhead at 1.5rem (24px) weight 400, line-height 1.3, color `#a3a3a3`, with 24px gap below the headline. Primary CTA button: bg `#171717`, text `#ffffff`, padding 8px 13px, radius 4px, with the seven-layer glass shadow stack (`0 0 2px .5px #0003, 0 0 4px 1px #0000001a, 0 0 8px 2px #0000000d, 0 0 0 .5px #000, inset 0 0 0 1px #ffffff1a, inset 0 0 3px 1px #ffffff1a, inset 0 .5px 0 .5px #ffffff1a`). Secondary "Launch App" button: transparent fill, 1px solid white-at-10%-alpha border, `#fafafa` text, same padding/radius/font.

> **Feature card:** Build a card on `#171717` background, 14px radius, 12px padding, with `outline: 0.5px solid #ffffff0f` for the hairline. Top half is a 16:9 image with a top-vignette overlay (`linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)`). Below the image: 1.25rem (20px) Suisse Intl weight 500 title in `#fafafa`, then 0.8125rem (13px) weight 400 caption in `#a3a3a3` with line-height 1.45. Hover applies `transform: translateY(-2px)` and the lifted shadow `0 9px 8px #00000040, 0 6px 4px -1px #00000040`.

> **Model chip badge:** Pill shape (`border-radius: 9999px`), padding 2px 8px, background `#ffffff` at 10% alpha (overlay-chip pattern), text `#fafafa` at 70% alpha, 11px Suisse Intl weight 500, letter-spacing 0.04em. Used inline in a horizontal scroll-snap strip with 12px gap between chips.

> **Sticky navigation bar:** Position fixed, top 0, full width, 56px height. Background `#0a0a0a` with `backdrop-filter: blur(28px)`. Border-bottom 1px white at 10% alpha. Logo left-aligned (32×32 SVG), nav links centered with 24px gap, color `#a3a3a3` weight 500, hover color `#fafafa` with `transition: opacity .2s ease-out`. Sign-up CTA on the right: bg `#171717`, the seven-layer glass shadow, 4px radius, 8px 13px padding.

> **Dark plan card (pricing tier):** Card on `#171717` background, 14px radius, 24px padding, hairline outline `0.5px solid #ffffff0f`. Tier label at 0.6875rem (11px) weight 500 letter-spacing 0.04em uppercase color `#a3a3a3`. Price headline: 3rem (48px) Suisse Intl weight 500 line-height 1.1 letter-spacing -0.03em color `#fafafa`. Feature list: 0.875rem (14px) weight 400 color `#fafafa` with 12px row gap. CTA button at the bottom uses the standard primary glass-shadow recipe.

> **Square input with autofill suppression:** `<input>` with `border-radius: 0`, padding `.5rem .75rem`, font-size 1rem Suisse Intl weight 400, color `inherit`, background `transparent`, 1px solid white-at-15%-alpha border, `transition: all 5000s ease-in-out` (this is the deliberate WebKit autofill flash suppression — keep it). On `:focus-visible`, swap background to `#171717`, apply outline `2px solid transparent` with `outline-offset: 2px` and the tw-ring box-shadow stack.

### Iteration Guide

1. **The brand has no color.** Whenever you reach for a hue, stop — Krea is monochrome. Chart colors exist for data viz only and never enter product chrome. If your design feels too quiet, the answer is more contrast (whiter white on blacker black), not more saturation.
2. **Weight 500 is the default heading weight.** If your headline looks weak, the answer is *not* to bump to 600/700; it is to tighten the letter-spacing and reduce line-height. Weight 500 + tight tracking is the brand voice.
3. **The seven-layer button shadow is the brand's most distinctive recipe.** Always include all seven layers: 4 outer (`0 0 2px .5px #0003, 0 0 4px 1px #0000001a, 0 0 8px 2px #0000000d, 0 0 0 .5px #000`) + 3 inner (`inset 0 0 0 1px #ffffff1a, inset 0 0 3px 1px #ffffff1a, inset 0 .5px 0 .5px #ffffff1a`). Collapsing this to a single shadow strips the glass.
4. **Use `#171717` for primary CTA fill, not `#000000`.** Pure black is too harsh against `#0a0a0a` — there's no contrast separation. Neutral-900 (`#171717`) is the brand's CTA shade.
5. **Default input radius is `0`, not 4px.** The system breaks shadcn defaults here — square inputs are a deliberate brand choice. Pill inputs (`9999px`) exist for the prompt bar variant only.
6. **Single backdrop-blur value: 28px.** Apply only to the sticky nav. Do not add `blur(8px)` for cards or `blur(40px)` for modals — there is one glass language, not a glass scale.
7. **Borders on dark surfaces are white-at-alpha, never solid gray.** `--border` is `oklch(100% 0 0/.1)` and `--input` is `oklch(100% 0 0/.15)`. Use `border: 1px solid rgba(255,255,255,0.1)` over `border: 1px solid #333`.
8. **The 5000s input transition is intentional.** It is a Stripe-pioneered hack to suppress WebKit autofill flashing. Keep it. If you remove it because "5000 seconds looks weird", you'll re-introduce the yellow autofill flash.
9. **Container max-width is 920px on marketing.** Krea is editorial-narrow, not dashboard-wide. Reach for `max-w-[920px]` over `max-w-7xl` for any marketing surface; reserve full-bleed for media (light-streak.webp, hero canvas) and the model carousel strip.
10. **Suisse Intl Mono is for chrome (chips, badges); Fira Mono is for code blocks.** They are not interchangeable. Fira Mono carries the multi-script extended ranges (Cyrillic, Greek) that Suisse does not — use it whenever the surface might display non-Latin code or terminal output.

---
<!-- migrated from apps/design/src/data/designs/krea/DESIGN.md -->