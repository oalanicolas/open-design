# Magazine Luiza

> Category: E-commerce
>
> Ecommerce Marketplace · Source Homepage. As melhores ofertas em móveis, eletrônicos, eletrodomésticos, informática e muito mais, você encontra no site do Magalu! Confira!

## Palette

- **primary:** `#0086ff`
- **secondary:** `#0075e2`
- **tertiary:** `#2fa0fd`
- **neutral:** `#1e2428`
- **surface:** `#ffffff`
- **text:** `#1e2428`
- **text-muted:** `#697277`
- **border:** `#e3e8ea`
- **error:** `#d30d31`
- **success:** `#08a022`
- **blue:** `#0086ff`
- **cobalt:** `#0075e2`
- **cyan:** `#08a8e7`
- **gold:** `#f9c52e`
- **yellow:** `#fed34e`
- **lime:** `#21d427`
- **mint:** `#278b51`
- **orange:** `#ec7712`

## 1. Visual Theme & Atmosphere
Magazine Luiza is an e-commerce system with a bright, practical, retail-first voice. The brand identity is anchored in a vivid Magalu blue, but the interface itself is mostly built from clean whites, cool greys, and restrained action blues. That split is intentional: the brand color carries recognition, while the interaction color carries utility.

Typography is compact, legible, and low-drama. `Magalu UI` is used everywhere, with light headline weights for a modern retail feel and medium weights reserved for controls. Tabular features are important because the system constantly presents prices, counts, and promotional labels. Tracking stays tight at display sizes and neutral in body copy so the page reads fast rather than decorative.

Surfaces are mostly flat, with subtle elevation only where it helps commerce scanning. Card boundaries are soft, borders are pale, and shadows are minimal. The most distinctive visual choice is the separation between brand identity blue and interaction blue: the page feels unmistakably Magalu without letting the brand color overwhelm the shopping surface.

**Key Characteristics:**
- Brand identity is vivid blue, not a neon accent layer.
- Interaction blue is slightly deeper than the brand blue.
- Headings stay light and spacious rather than bold and heavy.
- `Magalu UI` is the single visual voice across content and controls.
- Tabular numerals support retail density and pricing scanability.
- Surfaces are white-first with pale blue-grey dividers.
- Shadows are minimal; borders do most of the separation work.
- Buttons are rounded but not pill-shaped.
- The interface favors clarity over editorial drama.

## 2. Color Palette & Roles
### Primary
- **Magalu Blue** (`#0086ff`): `--color-brand-default`. Brand identity color from logo and theme tokens. Use for anchor moments, brand marks, and occasional emphasis.
- **Action Blue** (`#0075e2`): `--color-interaction-default`. Primary CTA fill, link behavior, and focus-adjacent action color.
- **Sky Blue** (`#2fa0fd`): `--color-brand-lighter`. Supportive brand highlight and hover-adjacent tint.

### Brand & Dark
- **Deep Navy Ink** (`#1e2428`): `--color-grey-900`. Dense text, nav text, and dark UI anchors.
- **Charcoal** (`#343b3f`): `--color-grey-800`. Secondary dark copy and strong text hierarchy.
- **Slate** (`#51585c`): `--color-grey-700`. Muted headings and supportive labels in dense layouts.

### Accent Colors
- **Offer Purple** (`#670cb7`): `--color-oferta-400`. Promotional accent for offer constructs.
- **Gold** (`#f9c52e`): `--color-gold-300`. Reward, loyalty, and attention accents.
- **Lime** (`#21d427`): `--color-lime-300`. Positive reinforcement and availability signals.
- **Mint** (`#278b51`): `--color-mint-300`. Success-adjacent decorative support.
- **Tangerine** (`#ec7712`): `--color-tangerine-400`. Warm promotional accent and highlight ingredient.
- **Pink** (`#eb2593`): `--color-pink-400`. Seasonal and editorial accent only.

### Interactive
- **Hover Blue** (`#006acc`): `--color-interaction-darker`. Hover state for primary actions.
- **Hover Sky** (`#2fa0fd`): `--color-interaction-lighter`. Lighter interactive tint for soft hover surfaces.
- **Error Red** (`#d30d31`): `--color-danger-default`. Error, destructive actions, and alert states.
- **Success Green** (`#08a022`): `--color-success-default`. Confirmations and completed actions.
- **Info Cyan** (`#08a8e7`): `--color-info-default`. Informational callouts and status messages.

### Neutral Scale
- **Surface Text** (`#1e2428`): `--color-on-surface-1`. Primary body and heading text.
- **Secondary Text** (`#697277`): `--color-on-surface-4`. Muted descriptions and helper copy.
- **Tertiary Text** (`#949ea2`): `--color-on-surface-5`. Less prominent metadata.
- **Faint Text** (`#b8c1c4`): `--color-on-surface-6`. Disabled or low-emphasis labels.
- **Hairline Text** (`#d3dadd`): `--color-on-surface-7`. Non-illustrative low-contrast text only.

### Surface & Borders
- **White** (`#ffffff`): `--color-surface-high`. Main page background and elevated containers.
- **Lowest Surface** (`#ffffff`): `--color-surface-container-lowest`. Default card and panel base.
- **Low Surface** (`#f0f3f4`): `--color-surface-low`. Page-adjacent neutral fill.
- **Border Light** (`#e3e8ea`): `--color-surface-container-low`. Default divider and control border.
- **Border Mid** (`#d3dadd`): `--color-surface-container-mid`. Stronger separators and dense table rules.

### Shadow Colors
- **Soft Shadow** (`rgba(0,0,0,0.05)`): used in card elevation utilities.
- **Hover Shadow** (`rgba(0,0,0,0.1)`): used on hoverable surface utilities.

### Color Philosophy
The palette separates identity from utility. Blue is the brand signature, but the shopping experience depends on a cleaner action blue, pale surface whites, and disciplined grey text. That keeps the interface legible at scale while still feeling recognizably Magalu.

## 3. Typography Rules
### Font Family
`Magalu UI` is the primary and canonical family. `tom-icons` is the icon font companion and should be treated as a symbol set, not body copy. OpenType tabular numerals are important for prices, quantity badges, and purchase summaries.

### Hierarchy
| Role | Font | Size | Weight | Line Height | Letter Spacing | Features | Notes |
|---|---|---:|---:|---:|---:|---|---|
| display-hero | Magalu UI | 48px | 300 | 1.15 | -0.96px | tnum | Hero headlines and campaign headers |
| display-large | Magalu UI | 40px | 300 | 1.2 | -0.8px | tnum | Large section intros |
| section-heading | Magalu UI | 32px | 300 | 1.2 | -0.64px | tnum | Major section titles |
| subheading-large | Magalu UI | 28px | 300 | 1.25 | -0.32px | tnum | Product or category emphasis |
| subheading | Magalu UI | 22px | 400 | 1.3 | -0.22px | tnum | Supporting headline size |
| body-large | Magalu UI | 19px | 400 | 1.5 | 0px | tnum | Comfortable reading blocks |
| body | Magalu UI | 16px | 400 | 1.5 | 0px | tnum | Default content text |
| body-small | Magalu UI | 14px | 400 | 1.45 | 0px | tnum | Helper and dense copy |
| button | Magalu UI | 16px | 500 | 1.25 | 0px | tnum | Primary action labels |
| button-small | Magalu UI | 14px | 500 | 1.2 | 0px | tnum | Compact controls |
| link | Magalu UI | 14px | 500 | 1.25 | 0px | tnum | Navigation and inline actions |
| caption | Magalu UI | 13px | 400 | 1.35 | 0px | tnum | Meta copy |
| caption-small | Magalu UI | 12px | 400 | 1.3 | 0px | tnum | Fine-print support |
| caption-tabular | Magalu UI | 12px | 500 | 1.3 | 0px | tnum | Price rows and numeric labels |
| micro | Magalu UI | 11px | 400 | 1.2 | 0px | tnum | Ultra-compact UI notes |
| nano | Magalu UI | 10px | 400 | 1.15 | 0px | tnum | Minimal annotations only |
| code-body | tom-icons | 13px | 400 | 1.2 | 0px | tnum | Symbol glyph usage, not code prose |
| h1 | Magalu UI | 48px | 300 | 1.15 | -0.96px | tnum | Legacy alias for display-hero |
| h2 | Magalu UI | 40px | 300 | 1.2 | -0.8px | tnum | Legacy alias for display-large |
| h3 | Magalu UI | 32px | 300 | 1.2 | -0.64px | tnum | Legacy alias for section-heading |
| h4 | Magalu UI | 22px | 400 | 1.3 | -0.22px | tnum | Legacy alias for subheading |
| body-lg | Magalu UI | 19px | 400 | 1.5 | 0px | tnum | Legacy alias for body-large |
| body-md | Magalu UI | 16px | 400 | 1.5 | 0px | tnum | Legacy alias for body |
| body-sm | Magalu UI | 14px | 400 | 1.45 | 0px | tnum | Legacy alias for body-small |
| label | Magalu UI | 14px | 500 | 1.3 | 0px | tnum | Legacy alias for UI labels |
| mono | tom-icons | 12px | 400 | 1.2 | 0px | tnum | Legacy alias for icon glyphs |

### Principles
- Use `Magalu UI` for every visible text element; avoid font swapping inside a page.
- Keep headlines light. Weight 300 is the brand voice for large commerce banners.
- Keep button labels at weight 500 so the action reads quickly without shouting.
- Preserve tabular numerals anywhere a price, discount, or count can shift.
- Tight negative tracking belongs only on display text; body copy stays neutral.
- `tom-icons` is for glyphs only; do not style it like a text family.

## 4. Components
### Buttons

**Primary Action** (`button-primary`)
- Background: `#0075e2`
- Text: `#ffffff`
- Border: `#0075e2`
- Padding: `12px 16px`
- Radius: `12px`
- Font: `16px Magalu UI weight 500`
- Hover: `#006acc` background
- Use: Main CTA such as `Entrar` or purchase flow entry points.

**Primary Hover** (`button-primary-hover`)
- Background: `#006acc`
- Text: `#ffffff`
- Border: `#006acc`
- Padding: `12px 16px`
- Radius: `12px`
- Font: `16px Magalu UI weight 500`
- Use: Explicit hover state for primary actions.

**Secondary Action** (`button-secondary`)
- Background: `transparent`
- Text: `#0075e2`
- Border: `#e3e8ea`
- Padding: `8px 16px`
- Radius: `8px`
- Font: `14px Magalu UI weight 500`
- Hover: `#edf8ff` background
- Use: Supporting actions, filters, and light emphasis controls.

**Ghost Action** (`button-ghost`)
- Background: `transparent`
- Text: `#697277`
- Border: `transparent`
- Padding: `0px`
- Radius: `0px`
- Font: `14px Magalu UI weight 400`
- Use: Inline navigation and low-emphasis utility actions.

### Cards & Containers

**Surface Card** (`card`)
- Background: `#ffffff`
- Border: `#e3e8ea`
- Radius: `12px`
- Shadow: `0px 1px 2px rgba(0,0,0,0.05)`
- Padding: `16px`
- Use: Product blocks, promo modules, and boxed content.

### Inputs & Forms

**Text Input** (`input-text`)
- Background: `#ffffff`
- Text: `#1e2428`
- Border: `#b8c1c4`
- Radius: `8px`
- Padding: `8px 12px`
- Focus border: `#0075e2`
- Use: Search, login fields, and simple forms.

### Badges / Tags / Pills

**Default Badge** (`badge-default`)
- Background: `#f0f3f4`
- Text: `#1e2428`
- Border: `#e3e8ea`
- Radius: `4px`
- Padding: `0px 6px`
- Font: `11px Magalu UI weight 400`
- Use: Counts, labels, and small status tokens.

### Navigation

**Header Bar** (`nav-header`)
- Background: `#ffffff`
- Text: `#1e2428`
- Border bottom: `#e3e8ea`
- Backdrop filter: `none`
- Height: `56px`
- Use: Top navigation and global brand placement.

### Decorative Elements
Dashed borders appear in utility states, not as a defining motif. Gradient usage is minimal; the language is mostly flat surfaces, pale dividers, and occasional saturated promotional color. The one decorative constant worth preserving is the restrained use of blue as a system signal rather than a background wash.

## 5. Layout Principles
### Spacing System
Base unit is `4px`. The usable scale reads cleanly at `4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96px`. Small controls cluster tightly; hero and promo areas use wider breathing room.

### Grid & Container
The layout is built for dense retail scanning rather than editorial framing. Header rows stay short, content bands are wide, and cards usually sit in multi-column product grids or row-based promo strips. The hero favors a single strong message with a compact CTA rather than a tall marketing stack.

### Whitespace Philosophy
Whitespace is functional, not ornamental. It separates price, title, and action in a way that keeps the shopping flow fast. The page should feel lightweight even when it contains many offers, because the system relies on visual cadence instead of heavy framing.

Whitespace also protects the brand from feeling noisy. Blue is already a high-signal color, so the spacing system needs to cool the page down and leave room for selection, comparison, and conversion cues.

### Border Radius Scale
- `0px`: hard edges for utility and structural rules.
- `4px`: badges and small tokens.
- `8px`: inputs and compact controls.
- `12px`: buttons, cards, and primary panels.
- `9999px`: only for fully pill-shaped utility moments, not the main brand language.

## 6. Depth & Elevation
| Level | Treatment | Use |
|---|---|---|
| Flat | `none`, pure surface separation | Default page areas, dense commerce grids |
| Ambient | `0px 1px 2px rgba(0,0,0,0.05)` | Cards and lightweight surface lift |
| Standard | `0px 2px 4px rgba(0,0,0,0.1)` | Hovered or interactive content blocks |
| Elevated | Border + shadow combination | Popovers, modals, and emphasized promos |
| Deep | Rare and controlled | Full overlays and critical focus areas |
| Ring | `2px solid #0075e2` | Keyboard focus and strong accessibility state |

### Shadow Philosophy
Depth stays restrained. Most hierarchy is delivered through whitespace, border color, and tonal surface shifts rather than dramatic shadow stacks. When shadow appears, it should feel soft and practical, never glossy or cinematic.

## 7. Do's and Don'ts
### Do's
- Do keep hero headlines at `Magalu UI` weight `300` and let blue come from the brand layer, not the entire background.
- Do use `#0075e2` for action states and `#0086ff` for identity moments.
- Do keep buttons at 8px-12px rounding, with `12px` reserved for primary CTAs and major cards.
- Do preserve tabular numerals in price-heavy areas, especially promos and cart summaries.
- Do keep borders in the `#e3e8ea` to `#d3dadd` range so cards stay airy.
- Do use `tom-icons` only for icon glyphs and symbolic indicators.

### Don'ts
- Don't turn every blue element into brand identity blue; `#0075e2` is action, while `#0086ff` is the Magalu mark.
- Don't raise headline weights to 600 or 700; the page voice is lighter and more retail-friendly.
- Don't replace `Magalu UI` with generic system fonts; the type system is part of the brand signature.
- Don't add heavy shadows or layered depth; this system reads through borders and spacing.
- Don't force pills everywhere; the brand uses rounded rectangles more than full capsules.
- Don't introduce dark glass or blurred navigation; the observed navigation is solid and high-clarity.

## 8. Responsive Behavior
### Breakpoints
| Name | Width | Key Changes |
|---|---:|---|
| Base | `<640px` | Single-column stacking, full-width CTA, tighter hero copy |
| Small | `640px` | Cards begin to align in two-up patterns |
| Medium | `768px` | Nav and promo bands gain more horizontal room |
| Large | `1024px` | Multi-column commerce grids become stable |
| XL | `1280px+` | Wider containers and denser cross-sell layouts |

### Touch Targets
Primary controls should stay at least `44px` tall in mobile contexts even when the desktop tokens are visually smaller. Keep icon-only actions padded enough for thumb use.

### Collapsing Strategy
Desktop navigation condenses into a simpler top bar on mobile. Product grids collapse from multiple columns to one or two columns. Button labels stay short, and hero copy should trim before it wraps excessively.

### Image Behavior
Product imagery should stay square or near-square when possible. Images shrink before text does, and promo banners should maintain center-safe compositions so cropped mobile cards do not lose the offer message.

## 9. Agent Prompt Guide
### Quick Color Reference
- Primary CTA: Magalu Blue (`#0086ff`)
- CTA Hover: Action Blue Dark (`#006acc`)
- Secondary Action: Action Blue (`#0075e2`)
- Background: White (`#ffffff`)
- Heading text: Deep Navy Ink (`#1e2428`)
- Body text: Slate (`#697277`)
- Border: Border Light (`#e3e8ea`)
- Success: Green (`#08a022`)
- Error: Red (`#d30d31`)

### Example Component Prompts
- Create a Magalu hero on a white background with a 48px `Magalu UI` headline at weight 300, line-height 1.15, letter-spacing -0.96px, color `#1e2428`, plus a 16px body line in `#697277`, and a primary CTA button in `#0075e2` with white text, 12px radius, and 12px 16px padding.
- Build a product card with a white background, 1px border `#e3e8ea`, 12px radius, 16px padding, a 16px `Magalu UI` title in `#1e2428`, a 14px muted description in `#697277`, and a price row using tabular numerals.
- Design a badge for retail metadata using `#f0f3f4` background, `#1e2428` text, `#e3e8ea` border, 4px radius, 11px `Magalu UI`, and tight horizontal padding of 6px.
- Compose a navigation header on white with 56px height, `#1e2428` text, a bottom border in `#e3e8ea`, and compact brand placement on the left with an action button on the right.
- Generate a secondary button that feels like a light utility control: transparent background, `#0075e2` text, `#e3e8ea` border, 8px radius, 8px 16px padding, and hover fill `#edf8ff`.
- Create a dark promotional strip using `#1e2428` as the base, white text, and a small blue accent `#0086ff` only for the brand touchpoint, not the full background.

### Iteration Guide
1. Keep the brand identity blue (`#0086ff`) visible in the logo region and at least one key touchpoint, but let action blue (`#0075e2`) handle the CTA majority.
2. Keep display weights at 300. If a headline starts feeling heavy, it is drifting away from the Magalu voice.
3. Use `Magalu UI` everywhere. If a mockup needs more personality, adjust spacing and weight before changing type.
4. Keep cards and inputs in the 8px-12px radius range. The system should look rounded, not pill-heavy.
5. Preserve tabular numerals in anything price-like. A changing digit rhythm will make the interface feel off.
6. Keep borders pale and shadows soft. The design should read through clarity, not through elevation drama.
7. Treat `tom-icons` as the icon layer only. Do not use it to simulate paragraph typography or labels.
8. When you need stronger emphasis, use color and placement before adding more weight or shadow.

---
<!-- migrated from apps/design/src/data/designs/magazineluiza/DESIGN.md -->