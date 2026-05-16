# Itaú

> Category: Fintech
>
> Brazilian retail banking. Bold #FF6200 orange identity, Itaú Sans family, conservative trust-driven UI patterns.

## Palette

- **primary:** `#ff6200`
- **secondary:** `#000066`
- **tertiary:** `#e55800`
- **neutral:** `#3b3b3b`
- **surface:** `#ffffff`
- **text:** `#000000`
- **text-muted:** `#4c4c4c`
- **border:** `#adb8b3`
- **error:** `#cc0000`
- **success:** `#0b5b38`
- **information:** `#001fbd`
- **alert:** `#ffcc00`
- **feedback-neutral:** `#4c4c4c`
- **brand-secondary:** `#000066`
- **link:** `#000066`
- **link-hover:** `#000d3c`
- **text-highlight:** `#ff6200`
- **surface-soft:** `#f1f2f4`

# Itaú — DESIGN.md

> Visual design language extracted from `https://www.itau.com.br/` — the public site of Banco Itaú, Brazil's largest private retail bank. Tokens come from the `IDS Varejo` (Itaú Design System, retail theme) imported via `tokens_idl/varejo.css`. The system is engineered for high-density financial UI: account dashboards, simulators, product offers, and onboarding journeys. The visual identity is unmistakable: orange anchors the brand mark, navy carries every action and link, and a strict 7-step neutral scale runs from white surface through soft grays to deep charcoal type.

## 1. Visual Theme & Atmosphere

The Itaú surface is **trust-first retail banking**: warm orange used sparingly as brand presence, navy used universally for action, and a quiet grayscale background that puts numbers and product copy in the foreground. Nothing competes with the offer. The hero band is the only place orange takes over a full surface; everywhere else, orange appears as a 16-pixel logotype lockup, an inline keyword highlight, or a 12-pixel-radius primary button — never as a wash. Navy `#000066` does the heavy daily lifting: every link, every secondary CTA, every "saiba mais" carries it. The split is intentional. Orange = brand. Navy = behavior.

Typography is a custom two-family system. **Itau Display** carries every heading at weight 700, with a tight 1.25-1.56 line-height ratio that keeps long-form Portuguese product names ("Conta Corrente Universitária", "Crédito Imobiliário") on a single visual line at hero scale. **Itau Text** carries body, captions, links, buttons, labels, overlines — the full UI surface — at weights 400 (regular) and 700 (bold), with a third 900 (xbold) reserved for emphasized links. There is no italic. There is no oblique. There is no variable axis. The pair is deliberately rigid: a reader scanning a product offer sees only "this is a heading" or "this is a body" — no design indirection.

Surface treatment is **flat-with-soft-shadows**. The IDS shadow vocabulary is restrained: a 0.125rem inset border on inputs, an 8-pixel ambient lift on cards (`0 0 2px rgba(86,80,76,0.16), 0 2px 8px rgba(86,80,76,0.16)`), and a sharper -4px-spread shadow on overlays (`0 2px 8px -4px #575757`). The shadow palette is warm-gray (rgba 86,80,76) — never blue-tinted, never pure black, intentionally calibrated to feel like daylight on paper rather than a screen lift. Surfaces step in three: pure white `#FFFFFF` (page), soft `#F1F2F4` (sections), medium `#E3E5E8` (footer / inactive states).

The single most distinctive choice is the **12-pixel button radius (`--ids_size_cornerRadius_button: 0.75rem`)** combined with the **16-pixel card radius (`--ids_size_cornerRadius_card_01: 1rem`)**. The 1.33× ratio between button and card is fixed and intentional: buttons feel slightly tighter than the surface they rest on, which reads as "tappable inside a calmer container." Radii never go pill, never go square, never escape this 4-8-12-16-24 scale.

**Key Characteristics:**
- Orange `#FF6200` is brand presence (logo, hero, in-text highlight) — used sparingly, never as a button background outside primary CTA
- Navy `#000066` is universal action color (links, secondary CTA, link-base text) — used heavily
- Two-family type system: Itau Display 700 for headings, Itau Text 400/700/900 for everything else
- 7-step radius scale (0, 4, 8, 12, 16, 24, 50%) with 12px as the canonical button radius
- 14-step spacing scale (4-56px in 4px increments) — base unit is 4px, not 8px
- Warm-gray shadow vocabulary `rgba(86, 80, 76, 0.16)` — never blue-tinted, never pure black
- Light-only theme (no `[data-theme="dark"]` declared in the public homepage)
- Strict semantic feedback palette: information `#001FBD`, success `#0B5B38`, error `#CC0000`, alert `#FFCC00`
- 8 dedicated chart colors that do NOT overlap with action / feedback palette
- Heavy reliance on `--ids_color_action_*_soft|medium|strong` opacity ramp (10/50/80%) instead of separate hex steps

## 2. Color Palette & Roles

### Primary
- **Itaú Orange** (`#FF6200`): `--ids_color_action_primary_base` / `--ids_color_bg_brand_primary` / `--ids_color_text_highlight` / `--ids_color_chart_01`. The single brand identity color. Used as logo fill, hero band background, primary CTA fill, in-text highlight, chart series #1, and focus ring on inputs (`.ids-form-field--error` aside).
- **Itaú Orange Deep** (`#E55800`): `--ids_color_action_primary_variant`. Primary CTA hover / pressed state, "neutral on primary" surface.
- **Itaú Orange Gradient**: `--ids_color_bg_brand_gradient = linear-gradient(-225deg, #FF6200 0%, #FF7824 100%)`. The signature hero ribbon.

### Brand & Dark
- **Itaú Navy** (`#000066`): `--ids_color_action_secondary_base` / `--ids_color_bg_brand_secondary` / `--ids_color_text_link_base`. The action workhorse — every link, every secondary button, every "voltar" / "ver mais".
- **Itaú Navy Deep** (`#000D3C`): `--ids_color_action_secondary_variant` / `--ids_color_text_link_variant`. Link hover / pressed.
- **Chart Navy** (`#002766`): `--ids_color_chart_02`. Slightly different from brand navy — reserved for data-viz.

### Accent Colors
- **Information Blue** (`#001FBD`): `--ids_color_feedback_information`. Notice banners, neutral system messages.
- **Chart Blue** (`#0131FF`): `--ids_color_chart_04`. Data-viz only — must NOT replace navy in actions.
- **Chart Yellow** (`#FFBA00`) / **Alert Yellow** (`#FFCC00`): `--ids_color_chart_05` / `--ids_color_feedback_alert`. Alert banners use `#FFCC00` with `#000000` text (the only place yellow appears with black text).
- **Chart Magenta** (`#BD0071`): `--ids_color_chart_07`. Data-viz only.
- **Chart Green** (`#008717`): `--ids_color_chart_08`. Data-viz only — DO NOT confuse with feedback success `#0B5B38`.

### Interactive
- **Hover (primary)**: `#E55800` — orange darkens by ~10% lightness on hover.
- **Hover (secondary)**: `#000D3C` — navy darkens to deep navy on hover.
- **Disabled bg**: `#CFD1D3` (`--ids_color_action_disabled_base`).
- **Disabled text**: `#999999` (`--ids_color_action_disabled_variant`).
- **Soft / Medium / Strong opacity ramp**: every action/text token has `_soft` (10%), `_medium` (50%), `_strong` (80%) variants emitted as `rgba()`. These power overlays, focus rings, and pressed states without introducing new hexes.

### Neutral Scale
- **Heading 01** (`#000000`): `--ids_color_text_heading_01`. H1-H3 in light surfaces.
- **Heading 02** (`#4C4C4C`): `--ids_color_text_heading_02`. Section subheadings, form titles.
- **Body 01** (`#000000`): `--ids_color_text_body_01`. Default body copy.
- **Body 02** (`#4C4C4C`): `--ids_color_text_body_02`. Helper text, secondary copy.
- **Neutral Action** (`#3B3B3B`): `--ids_color_action_neutral_base`. Ghost button text, neutral icon.
- **Neutral Variant** (`#000000`): `--ids_color_action_neutral_variant`. Hover state of neutral actions.
- **Disabled Variant** (`#999999`): muted text on disabled controls.

### Surface & Borders
- **Surface** (`#FFFFFF`): `--ids_color_bg_base`. Page background.
- **Surface Soft** (`#F1F2F4`): `--ids_color_bg_variant_01`. Section bands, hover backgrounds.
- **Surface Medium** (`#E3E5E8`): `--ids_color_bg_variant_02`. Footer, inactive surfaces.
- **Border Soft** (`#CFD1D3`): `--ids_color_border_soft`. Card borders, divider lines.
- **Border Medium** (`#ADB8B3`): `--ids_color_border_medium`. Default input border.
- **Border Strong** (`#5D636F`): `--ids_color_border_strong`. Focused / emphasized borders.

### Shadow Colors
- **Warm Gray** (`rgba(86, 80, 76, 0.16)`): the canonical shadow tint. Used in two layers: one zero-blur 2px and one 2px-offset 8px-blur. The `0.16` alpha and the `(86, 80, 76)` triplet are FIXED — never substitute pure black or blue-gray.
- **Strong Drop** (`#575757` at -4px spread): used on overlay elements (modals, sticky CTAs) — `0 2px 8px -4px #575757`.
- **Bottom Lift** (`rgba(0, 0, 0, 0.08)`): used on bottom-anchored elements that need to lift upward visually.

### Color Philosophy
The Itaú palette is split into three tiers that do not mix. **Brand presence** (orange, navy) is reserved for identity moments — logos, hero bands, primary CTAs, brand surfaces. **Action** (navy on white, orange on white) carries every interactive affordance the user can tap. **System feedback** (information blue, success forest, error red, alert yellow) is sealed off into its own semantic vocabulary — it does NOT appear in product chrome and is used only for status communication. The chart palette is a fourth tier, independent again. This four-tier separation is what allows the homepage to feel calm despite carrying 30+ product offers: only one tier "speaks" at a time.

## 3. Typography Rules

### Font Family
The system is built on three custom faces, all self-hosted from `www.itau.com.br/fonts/`:
- **Itau Display** (`@import "../fonts/itaudisplay.css"`) — heading face, used at weight 700 across all `--ids_textStyle_f01_*` and `_title_01_*`, `_section_01`, `_insight_*` tokens.
- **Itau Text** (`@import "../fonts/itautext.css"`) — body / UI face, used at weights 400 (regular), 700 (bold), 900 (xbold for emphasized links). Carries every `--ids_textStyle_f02_*`, `_body_*`, `_caption_*`, `_label_*`, `_subtitle_*`, `_overline` token.
- **Itau Icon** (`@import "../fonts/itauicon.css"`) — icon face at sizes 16/24/32/48. Always used via `--ids_textStyle_icon_{small|medium|large|xLarge}`.

There is **no italic, no oblique, no variable axis declared**. There are **no OpenType feature flags declared** in IDS varejo theme — the system intentionally ships the faces as-is.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Features | Notes |
|---|---|---|---|---|---|---|---|
| display-hero | Itau Display | 64px (4rem) | 700 | 100px (6.25rem) | 0 | none | `--ids_textStyle_f01_s64_h100_wbd` — landing hero only |
| display-large | Itau Display | 48px (3rem) | 700 | 80px (5rem) | 0 | none | `--ids_textStyle_f01_s48_h80_wbd` — page hero |
| display | Itau Display | 40px (2.5rem) | 700 | 64px (4rem) | 0 | none | `--ids_textStyle_f01_s40_h64_wbd` — section hero |
| section-heading | Itau Display | 32px (2rem) | 700 | 48px (3rem) | 0 | none | `--ids_textStyle_f01_s32_h48_wbd` — h2 |
| subheading-large | Itau Display | 24px (1.5rem) | 700 | 32px (2rem) | 0 | none | `--ids_textStyle_title_01_base` — card title, h3 |
| subheading | Itau Display | 20px (1.25rem) | 700 | 28px (1.75rem) | 0 | none | `--ids_textStyle_f01_s20_h28_wrg` — h4 |
| body-large | Itau Text | 18px (1.125rem) | 400 | 26px (1.625rem) | 0 | none | `--ids_textStyle_f02_s18_h26_wrg` — lead paragraph |
| body | Itau Text | 16px (1rem) | 400 | 24px (1.5rem) | 0 | none | `--ids_textStyle_body_01_regular` — default body |
| body-small | Itau Text | 14px (0.875rem) | 400 | 20px (1.25rem) | 0 | none | `--ids_textStyle_body_02_regular` — helper / dense |
| button | Itau Text | 16px | 700 | 24px | 0 | none | `--ids_textStyle_label_medium_bold` — main CTA label |
| button-small | Itau Text | 14px | 700 | 20px | 0 | none | `--ids_textStyle_label_small_bold` — compact CTA |
| link | Itau Text | 16px | 700 | 24px | 0 | none | `--ids_textStyle_body_link_01_bold` — inline link (xbold 900 variant exists for emphasis) |
| caption | Itau Text | 12px (0.75rem) | 400 | 18px (1.125rem) | 0 | none | `--ids_textStyle_caption_regular` — disclaimers, footnotes |
| caption-bold | Itau Text | 12px | 700 | 18px | 0 | none | `--ids_textStyle_caption_bold` — captioned emphasis |
| label | Itau Text | 16px | 400 | 24px | 0 | none | `--ids_textStyle_label_medium_regular` — form labels |
| overline | Itau Text | 16px | 400 | 24px | 0 | none | `--ids_textStyle_overline` — section eyebrow |
| icon | Itau Icon | 24px | 400 | 24px | 0 | none | `--ids_textStyle_icon_medium` (small=16, large=32, xLarge=48) |

### Principles
- **Itau Display is reserved for headings.** Never render body, button, or link text in Itau Display — the IDS uses it exclusively for `_title_*`, `_section_*`, `_insight_*`, and the f01_* size ladder. Mixing Display into UI text breaks the brand voice.
- **Weight 700 is the default for headings** — there is no weight-300 / weight-400 heading style declared in IDS varejo theme. If you need lighter visual weight, change SIZE, not WEIGHT.
- **Weight 900 (xbold) exists ONLY for emphasized links** (`--ids_textStyle_body_link_01_xbold`, `_caption_link_xbold`). Never use weight 900 for headings or body.
- **Line-height is non-negotiably tied to size** — every IDS textStyle token carries its line-height in the token name itself (`f01_s48_h80` = 48px / 80px). Do NOT decouple them.
- **Letter-spacing is always zero** — IDS varejo theme declares no `letter-spacing` tokens. Tracking is the font's native metric, never overridden.
- **Caption is the floor at 12px** — the smallest size declared in IDS is 12px / 0.75rem. There is NO 10px, 11px, or 8px tier. If your design calls for sub-12px, you are off-system.

## 4. Components

The IDS varejo theme exposes a structured component vocabulary. The atoms below are extracted from `summary.{component}.states.default` in `component-properties.json`. Atoms not declared by the source are documented as gaps below the relevant subsection.

### Buttons

**Primary Orange** (`button-primary`)
- Background: `#FF6200`
- Text: `#FFFFFF`
- Border: `#FF6200` (border = bg)
- Padding: 12px 24px
- Radius: 12px (`--ids_size_cornerRadius_button: 0.75rem`)
- Font: 16px Itau Text weight 700
- Hover: `#E55800` background
- Use: brand-primary CTA — "Abra sua conta", "Saiba mais", primary product action.

**Primary Hover** (`button-primary-hover`)
- Background: `#E55800`
- Text: `#FFFFFF`
- Border: `#E55800`
- Use: declared explicitly in `--ids_color_action_primary_variant` for `:hover`/`:focus-visible` states under `@media(hover: hover)and (pointer: fine)`.

**Secondary Navy** (`button-secondary`)
- Background: `#000066`
- Text: `#FFFFFF`
- Border: `#000066`
- Padding: 12px 24px
- Radius: 12px
- Font: 16px Itau Text weight 700
- Hover: `#000D3C` background
- Use: secondary CTA on white surfaces — "Já sou cliente", "Acessar conta".

**Secondary Hover** (`button-secondary-hover`)
- Background: `#000D3C`
- Text: `#FFFFFF`
- Border: `#000D3C`
- Use: declared via `--ids_color_action_secondary_variant`.

**Ghost / Neutral** (`button-ghost`)
- Background: `transparent`
- Text: `#000000`
- Border: `#5D636F` (`--ids_color_border_strong`)
- Padding: 12px 24px
- Radius: 12px
- Hover bg: `#F1F2F4` (`--ids_color_bg_variant_01`)
- Use: tertiary action, "voltar" / "cancelar" — never paired with primary orange in the same row.

### Cards & Containers

**Card** (`card`)
- Background: `#FFFFFF`
- Border: `#CFD1D3` (`--ids_color_border_soft`) — implicit, often replaced by shadow
- Radius: 16px (`--ids_size_cornerRadius_card_01: 1rem`)
- Shadow: `0 0 0.125rem 0 rgba(86,80,76,0.16), 0 0.125rem 0.5rem 0 rgba(86,80,76,0.16)`
- Padding: 24px
- Use: product-offer card, account-summary card, service tile.

A second card radius exists (`--ids_size_cornerRadius_card_02: 0.75rem` = 12px) for compact cards inside dense list contexts. Use only when explicitly inside a list.

### Inputs & Forms

**Text Input** (`input-text`)
- Background: `#FFFFFF`
- Text: `#3B3B3B` (`--ids_color_action_neutral_base`)
- Border: `#ADB8B3` (`--ids_color_border_medium`) — implemented as `inset 0 calc(1px * -1) var(--ids-input-border-color)` (bottom-only border via `box-shadow`)
- Radius: 12px (`--ids_size_cornerRadius_button` reused for inputs)
- Padding: 10px 16px
- Focus border: `#FF6200` (`--ids_color_action_primary_base`) — the focus ring is orange.
- Focus visible (keyboard): IDS uses native `outline:5px auto Highlight` under `@media(pointer: fine)`.

**Error Input** (`input-text-error`)
- Border: `#CC0000` (`--ids_color_feedback_error`)
- Focus border: `#CC0000`
- Use: `.ids-form-field--error .ids-input` selector in IDS.

### Badges / Tags / Pills

**Default Badge** (`badge-default`)
- Background: `#FFFFFF`
- Text: `#4C4C4C` (`--ids_color_feedback_neutral`)
- Border: `#CFD1D3`
- Radius: 4px (`--ids_size_cornerRadius_tags_01: 0.25rem`)
- Padding: 1px 8px
- Font: 12px Itau Text weight 400

**Success Badge** (`badge-success`)
- Background: `#0B5B38` / Text: `#FFFFFF` / Radius: 4px
- Use: "Aprovado", "Confirmado".

**Error Badge** (`badge-error`)
- Background: `#CC0000` / Text: `#FFFFFF` / Radius: 4px
- Use: "Recusado", "Atrasado".

A second tag radius exists (`--ids_size_cornerRadius_tags_02: 0.5rem` = 8px) for larger pill-style tags. Default to 4px unless the tag has an icon prefix.

### Navigation

**Nav Header** (`nav-header`)
- Background: `#FFFFFF`
- Text: `#000000`
- Border-bottom: `#CFD1D3`
- Height: ~64px
- Padding: 8px 0 vertical (per `nav.default.padding` most_common: `var(--ids_size_general_8x) 0`)

**Tabs** (`tab` / `tab-active`)
- Inactive bg: `#F1F2F4`, text: `#000000`
- Active bg: `#FFFFFF`, text: `#FF6200`, border-bottom: `#FF6200`
- Radius: 4px (`--ids_size_cornerRadius_table` reused for tabs in IDS)
- Padding: 8px 24px

### Decorative Elements
- **Brand gradient ribbon** (`--ids_color_bg_brand_gradient`): `linear-gradient(-225deg, #FF6200 0%, #FF7824 100%)`. Reserved for the topmost hero band — never tile, never repeat.
- **Shimmer loading** (`--ids_color_bg_shimmer_gradient`): `linear-gradient(90deg, #F1F2F4 0%, #6E6E6E 50%, #F1F2F4 100%)` for skeleton states on light surfaces.
- **Underline emphasis**: in-text orange highlight uses `--ids_color_text_highlight: #FF6200` on the word, NOT `<u>`. Never underline a non-link Itau Text run.

## 5. Layout Principles

### Spacing System
Base unit is **4px** (`--ids_spacing_1x: 0.25rem`). The full IDS spacing ladder:

```
2xs  4px   --ids_spacing_1x
xs   8px   --ids_spacing_2x
sm  12px   --ids_spacing_3x
md  16px   --ids_spacing_4x
–   20px   --ids_spacing_5x
lg  24px   --ids_spacing_6x
xl  32px   --ids_spacing_8x
–   40px   --ids_spacing_10x
xxl 48px   --ids_spacing_12x
–   56px   --ids_spacing_14x
```

There is also a parallel **size general scale** (`--ids_size_general_*`) running from 1x (1px) to 140x (140px) in mostly 4-px steps — used for component-level padding, gap, and dimension calculations. Padding inside buttons, inputs, and cards always references this scale, never raw pixel values.

### Grid & Container
The site uses a 12-column responsive grid that collapses to 4 columns on narrow viewports. Hero ribbons span 100vw; content blocks are clamped at roughly 1280px (the `1280px` value appears 2× as a max-width signal). Multi-column patterns (product cards, account summaries) typically run 3-up at desktop, 2-up at tablet, 1-up at mobile.

### Whitespace Philosophy
Itaú's homepage gives **generous vertical breathing between product offers** — section padding is typically `xl` (32px) to `xxl` (48px) top-and-bottom, while inter-card gap stays at `lg` (24px). Horizontal whitespace at the page edge collapses from `xl` desktop to `md` mobile. The effect is that each product offer reads as its own "page" inside the long-scroll, separated by clear bands rather than dividers. Negative space carries the brand more than ornament.

### Border Radius Scale
- `0px` — inferred / not used in IDS varejo
- `4px` (`--ids_size_cornerRadius_tags_01` / `_tooltip` / `_snackbar` / `_table`) — small surfaces, badges, tooltips, table cells
- `8px` (`--ids_size_cornerRadius_smallButton` / `_tags_02` / `_passwordCode`) — compact buttons, larger tags
- `12px` (`--ids_size_cornerRadius_button` / `_card_02` / `_fab`) — primary button, compact card, floating action
- `16px` (`--ids_size_cornerRadius_card_01` / `_layout_01`) — main card, layout block
- `24px` (`--ids_size_cornerRadius_layout_02`) — large layout block (modal, sheet)
- `50%` — reserved for circular icon-buttons (rendered as `9999px` in spec-clean output)

## 6. Depth & Elevation

| Level | Treatment | Use |
|---|---|---|
| Flat | `box-shadow: none` | Surfaces inside grouped sections, body content, list rows |
| Inset | `inset 0 calc(1px * -1) var(--ids-input-border-color)` | Inputs (bottom-only border via inset shadow — the IDS signature) |
| Ambient | `0 0 0.125rem 0 rgba(86,80,76,0.16), 0 0.125rem 0.5rem 0 rgba(86,80,76,0.16)` | Cards on white surface |
| Standard | `0 var(--ids_size_general_4x) var(--ids_size_general_8x) 0 rgba(0,0,0,0.08)` | Cards lifted slightly more (hover state) |
| Bottom-anchored | `0 0 var(--ids_size_general_2x) 0 rgba(86,80,76,0.16), 0 -0.125rem var(--ids_size_general_8x) 0 rgba(86,80,76,0.16)` | Sticky bottom CTA bar (shadow points UP) |
| Overlay | `0 2px 8px -4px #575757` | Modals, snackbars, dropdowns — sharper, denser |
| Ring (focus) | Native `outline: 5px auto Highlight` under `@media(pointer: fine)` | Keyboard focus on form fields |

### Shadow Philosophy
The IDS shadow vocabulary is **warm-gray, low-elevation, two-layer**. The canonical formula `rgba(86, 80, 76, 0.16)` is FIXED — that 86/80/76 triplet is documented as the brand's shadow tint and is intentionally warmer than `rgba(0,0,0,*)`. Two layers stacked at 0.125rem and 0.5rem blur create the soft "paper on table" feel. Itaú does NOT use blue-tinted, cinematic, or deep shadows — the brand voice is "warm institutional," not "premium tech." Shadows lift, they never dramatize. Sticky elements anchored at the bottom use an UPWARD shadow (negative y-offset) to read as floating above the content rather than pressing into it.

## 7. Do's and Don'ts

### Do's
- ✅ Use Itaú Orange `#FF6200` for the logo, hero band, primary CTA fill, and in-text emphasis — these are the FOUR moments orange is allowed.
- ✅ Use Navy `#000066` for every link, every secondary CTA, and every "saiba mais" — navy is the action color, period.
- ✅ Render every heading in **Itau Display weight 700** at one of the IDS-declared sizes (16, 20, 24, 32, 40, 48, 64) — never invent intermediate sizes.
- ✅ Render every body / button / link / caption / label in **Itau Text** at weights 400 / 700 / 900 — weight 900 reserved exclusively for emphasized links.
- ✅ Use **12px radius for buttons** and **16px radius for cards** — the 1.33× ratio is the system's signature.
- ✅ Use the `_soft` (10%), `_medium` (50%), `_strong` (80%) opacity ramp on action / text tokens to derive overlays — do not invent new alpha values.
- ✅ Use `rgba(86, 80, 76, 0.16)` as the canonical shadow color — warm-gray, two-layer, low elevation.
- ✅ Use `--ids_color_text_highlight: #FF6200` to highlight a keyword inline — never underline non-link text.

### Don'ts
- ❌ **Don't use orange `#FF6200` as a link color.** Orange is brand-presence; navy `#000066` is action. Inverting them breaks the four-tier color separation IDS depends on.
- ❌ **Don't use Itau Display for body, button, or link text.** Display is heading-only — the IDS exposes f01_* tokens at heading sizes only and explicitly routes UI text through Itau Text.
- ❌ **Don't use weight 300, 500, or 600 on Itau Display.** The IDS varejo theme exposes only weight 700 for Display — there is no thin/light variant on this brand.
- ❌ **Don't use `font-style: italic` anywhere.** No italic faces are imported. The IDS does not declare italic.
- ❌ **Don't use pure black `#000000` shadows.** The shadow color is `rgba(86, 80, 76, *)` — warm gray, never pure black, never blue-tinted.
- ❌ **Don't use chart colors (`#0131FF`, `#BD0071`, `#008717`) in product chrome.** They are sealed off into data-viz only; mixing them into actions breaks the four-tier palette.
- ❌ **Don't use feedback colors (`#001FBD`, `#0B5B38`, `#CC0000`, `#FFCC00`) for non-feedback purposes.** They communicate STATUS — never decoration.
- ❌ **Don't use `box-shadow` formulas with `rgba(0, 0, 0, *)` above 0.08 alpha.** The IDS uses `rgba(0,0,0,0.08)` only for the "standard" hover lift; deeper shadows must use the warm-gray `rgba(86,80,76,0.16)` formula.
- ❌ **Don't use border-radius outside the 4 / 8 / 12 / 16 / 24 / 50% scale.** The IDS exposes exactly these six steps — pill-shapes, 6px, 10px, or 20px are off-system.
- ❌ **Don't add `letter-spacing`** to Itau Display or Itau Text. The IDS declares zero letter-spacing tokens; the faces are designed to ship at native tracking.
- ❌ **Don't use the brand orange gradient (`--ids_color_bg_brand_gradient`) anywhere except the topmost hero band.** It is reserved for the homepage ribbon and is not a tileable or repeating pattern.
- ❌ **Don't render text smaller than 12px (0.75rem).** The IDS caption tier is the floor — sub-12px copy is off-system.

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|---|---|---|
| xs (mobile-small) | 0–20rem (0–320px) | Nav collapses to hamburger, hero ribbon goes single-column, card grid 1-up |
| sm (mobile) | 20rem–48rem (320–768px) | Edge padding `md` (16px), card grid 1-up, body 16px, display-hero downscales to 32px |
| md (tablet) | 48rem–64rem (768–1024px) | Card grid 2-up, edge padding `lg` (24px), display-hero 40-48px |
| lg (desktop) | 64rem–80rem (1024–1280px) | Card grid 3-up, edge padding `xl` (32px), display-hero 48-64px |
| xl (wide) | 80rem–100rem (1280–1600px) | Card grid 3-4 up, container max ~1280px content, display-hero 64px |
| xxl (ultra-wide) | ≥100rem (1600px+) | Hero ribbon spans 100vw, content stays clamped at ~1280px |

The breakpoint signal counts (139 mentions of 48rem, 131 of 80rem, 87 of 64rem) confirm `48rem / 64rem / 80rem` as the canonical three-tier breakpoint vocabulary — the rest are edge-case adjustments.

### Touch Targets
Minimum interactive target = **48×48px** (the IDS exposes `--ids_size_general_48x: 3rem` and uses it for `--ids-form-field-button-suffix-width`). Buttons render at ~48px tall via 12px vertical padding + 24px line-height. Icon-buttons use the FAB radius scale (`--ids_size_cornerRadius_fab: 0.75rem`) at 48×48 minimum.

### Collapsing Strategy
- **Typography downscale**: hero 64→48→32px through breakpoints; section-heading 32→24px; body stays 16px throughout.
- **Grid columns**: 12-col desktop → 8-col tablet → 4-col mobile (or 1-col stack for product cards).
- **Nav**: full horizontal nav at `≥80rem`, condensed at `64-80rem`, hamburger drawer below `64rem`.
- **CTA**: primary CTA grows to full-width at `<48rem`, sits inline at `≥48rem`.
- **Edge padding**: `xl` (32px) → `lg` (24px) → `md` (16px) as viewport narrows.

### Image Behavior
Product imagery and account-dashboard screenshots are designed to letterbox into the orange or navy hero band — they always sit on a brand surface, never directly on white. Card thumbnails use a 16px radius matching the card. SVG icons inherit `currentColor` so they pick up the navy / orange / black of their context.

## 9. Agent Prompt Guide

### Quick Color Reference

- Primary CTA: Itaú Orange (`#FF6200`)
- Primary CTA hover: Orange Deep (`#E55800`)
- Secondary CTA / Link: Itaú Navy (`#000066`)
- Secondary hover / Link hover: Navy Deep (`#000D3C`)
- Page background: Pure White (`#FFFFFF`)
- Section band: Soft Gray (`#F1F2F4`)
- Heading text: Pure Black (`#000000`)
- Body text: Pure Black (`#000000`) for primary, Slate (`#4C4C4C`) for muted
- Helper / disabled text: Disabled Variant (`#999999`)
- Default border: Border Medium (`#ADB8B3`)
- Soft border / divider: Border Soft (`#CFD1D3`)
- Strong border / focused: Border Strong (`#5D636F`)
- Error: Error Red (`#CC0000`)
- Success: Forest Green (`#0B5B38`)
- Information: Information Blue (`#001FBD`)
- Alert: Alert Yellow (`#FFCC00`) on Black text
- Brand band gradient: `linear-gradient(-225deg, #FF6200 0%, #FF7824 100%)`
- Canonical shadow: `rgba(86, 80, 76, 0.16)` — never substitute pure black

### Example Component Prompts

> **Hero band.** Create a full-width hero with the gradient `linear-gradient(-225deg, #FF6200 0%, #FF7824 100%)`. Headline at 48px Itau Display weight 700, line-height 80px, color `#FFFFFF`. Subtitle at 18px Itau Text weight 400, line-height 26px, color `#FFFFFF` at 80% opacity. Primary white CTA: bg `#FFFFFF`, text `#FF6200`, 12px radius, 12px 24px padding, 16px Itau Text weight 700.

> **Product card.** Render a card on white background. Card: bg `#FFFFFF`, border-radius 16px, padding 24px, box-shadow `0 0 2px 0 rgba(86,80,76,0.16), 0 2px 8px 0 rgba(86,80,76,0.16)`. Title at 24px Itau Display weight 700, line-height 32px, color `#000000`. Body at 16px Itau Text weight 400, line-height 24px, color `#4C4C4C`. CTA link at 16px Itau Text weight 700, color `#000066`, no underline by default.

> **Form field.** Render a text input. Container: 100% width, 12px radius, padding 10px 16px, bg `#FFFFFF`, color `#3B3B3B`, font 16px Itau Text weight 400. Border via inset bottom-only `box-shadow: inset 0 -1px 0 #ADB8B3`. On focus: change box-shadow to `inset 0 -2px 0 #FF6200` and outline `5px auto Highlight`. Helper text below at 12px Itau Text weight 400 color `#4C4C4C`. Error state: change box-shadow to `inset 0 -2px 0 #CC0000` and helper color to `#CC0000`.

> **Badge / status pill.** Inline pill: bg `#FFFFFF`, border `1px solid #CFD1D3`, color `#4C4C4C`, font 12px Itau Text weight 400, radius 4px, padding 1px 8px. For success state: bg `#0B5B38`, text `#FFFFFF`, weight 700. For error: bg `#CC0000`, text `#FFFFFF`, weight 700. Never use chart colors or feedback colors interchangeably.

> **Navigation header.** Sticky white nav with backdrop bg `#FFFFFF`, height 64px, border-bottom `1px solid #CFD1D3`. Logo orange `#FF6200`, 48×48 lockup. Nav links at 16px Itau Text weight 400, color `#000000`. Active link: color `#FF6200` with bottom border `2px solid #FF6200`. Right-side primary CTA at orange `#FF6200` bg, white text, 12px radius.

> **Brand-secondary section.** Render a navy band with bg `#000066`, padding 48px 32px. Headline at 40px Itau Display weight 700, line-height 64px, color `#FFFFFF`. Body at 18px Itau Text weight 400, line-height 26px, color `#FFFFFF` at 80% opacity. White outline CTA: bg `transparent`, text `#FFFFFF`, border `1px solid #FFFFFF`, 12px radius, 12px 24px padding. Hover: bg `#FFFFFF`, text `#000066`.

> **In-text orange highlight.** Render a paragraph at 18px Itau Text weight 400 color `#000000`. Inside the paragraph, wrap key brand terms ("Conta Itaú", "Crédito Imobiliário") in a `<strong>` styled with color `#FF6200` and weight 700 — do NOT underline, do NOT background-fill.

### Iteration Guide

1. **Brand color split is non-negotiable.** Orange `#FF6200` for brand presence (logo, hero, in-text emphasis, primary CTA only). Navy `#000066` for action (every link, every secondary button, every "voltar"). Inverting them is the #1 way to break Itaú visual identity.
2. **Itau Display is heading-only.** Body, button, link, caption, label — all Itau Text. If a designer asks for a "thinner heading," reduce the SIZE, never change the WEIGHT or family.
3. **Radius is a 4-step ladder.** 4 (badges/tooltips), 8 (compact buttons), 12 (primary button + compact card), 16 (main card + layout). Never use 6, 10, 14, 20, or pill — those are off-system.
4. **Spacing is base-4, not base-8.** The ladder is 4 / 8 / 12 / 16 / 24 / 32 / 48. There is no 20, 28, or 36 in the canonical scale.
5. **Shadow formula is fixed.** Always `rgba(86, 80, 76, 0.16)` two-layer (`0 0 2px` + `0 2px 8px`). Substituting pure black or blue immediately reads as "not Itaú."
6. **Feedback palette is sealed.** Information `#001FBD`, success `#0B5B38`, error `#CC0000`, alert `#FFCC00` — these communicate STATUS only. Never use them as decorative colors or action colors.
7. **Chart palette is sealed.** Chart-blue `#0131FF`, chart-magenta `#BD0071`, chart-green `#008717` — data-viz only. Never let them leak into product chrome.
8. **Letter-spacing is zero.** Every IDS textStyle ships with native tracking. If you find yourself adding `letter-spacing: -0.02em` you are off-system.
9. **The hero gradient is a singleton.** `linear-gradient(-225deg, #FF6200 0%, #FF7824 100%)` is reserved for the topmost hero ribbon. Tiling, repeating, or using it on cards / sections breaks the IDS pattern.
10. **Focus rings are orange.** Inputs, focused buttons, focused links — focus visibility is `#FF6200` (or native `outline: 5px auto Highlight` under `@media(pointer: fine)`). Never use blue or gray for focus.

---
<!-- migrated from apps/design/src/data/designs/itau/DESIGN.md -->